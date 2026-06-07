# Agent Guide: Building React UIs with `@sfgps-ds/react-uswds`

> This document is written for a generative AI coding agent. It provides everything needed to build production-quality React user interfaces — for Salesforce or any web host — using the `@sfgps-ds/react-uswds` USWDS 3.13 component library.
>
> **New in this version:** The repository now includes a full 12-Factor enablement kit — runtime config bridge (`AppConfigProvider`/`useConfig`/`useFeatureFlag`), a typed backing-services gateway (`GatewayProvider`/`useGatewayQuery`/`useGatewayMutation`/`MockGateway`), Apex data controllers, Custom Metadata integration, and Named Credential patterns. See §13 for the complete reference.

---

## 1. What this library is

`@sfgps-ds/react-uswds` is a React component library implementing the [U.S. Web Design System (USWDS) 3.13](https://designsystem.digital.gov/). It ships:

- 54 React components covering layout, navigation, forms, data display, and overlays
- Full TypeScript types for every prop and event
- WCAG 2.1 AA accessibility built in (ARIA, focus management, live regions)
- A thin DOMPurify-based HTML sanitizer for rich-text props
- Compatibility with **Lightning Web Security (LWS)** — the sandbox Salesforce uses in Experience Cloud
- A typed backing-services gateway layer (`GatewayProvider`/`useGatewayQuery`/`useGatewayMutation`/`MockGateway`), Apex data controllers, and local dev infrastructure

**What it is not:** a design system of its own. It is a React wrapper over USWDS. USWDS CSS must be loaded separately.

---

## 2. Installation

```bash
npm install @sfgps-ds/react-uswds
```

Peer dependencies: `react >= 18`, `react-dom >= 18`.

---

## 3. Required setup — Provider and CSS

Every tree that uses this library must be wrapped in `SfGpsDsUsGovProvider`. This is the only required configuration.

```tsx
import { SfGpsDsUsGovProvider } from '@sfgps-ds/react-uswds';
import '@sfgps-ds/react-uswds/dist/styles.css'; // component-level styles
// Also load uswds.min.css — see section 4 for how this differs per host

function App() {
  return (
    <SfGpsDsUsGovProvider assetsBasePath="/assets/uswds">
      {/* all components go here */}
    </SfGpsDsUsGovProvider>
  );
}
```

**`SfGpsDsUsGovProvider` props:**

| Prop | Type | Required | Description |
|---|---|---|---|
| `assetsBasePath` | `string` | ✅ | URL root for USWDS static assets (fonts, sprite SVG, icons). See §4. |
| `isPreview` | `boolean` | — | Set `true` inside Salesforce Experience Builder preview. |

The `assetsBasePath` is resolved internally as:
- `{base}/img/sprite.svg` — SVG icon sprite
- `{base}/img/us_flag_small.png` — US flag in the Banner
- `{base}/img/icon-dot-gov.svg`, `{base}/img/icon-https.svg` — Banner trust icons
- `{base}/fonts/` — USWDS web fonts

---

## 4. CSS loading by host

| Host | How to load USWDS CSS |
|---|---|
| **Vite / CRA / Next.js** | `import 'uswds/dist/css/uswds.min.css'` or serve from CDN via `<link>` in `index.html` |
| **Salesforce UIBundle** | Run `npm run copy-assets` in the UIBundle directory — copies `uswds.min.css` to `src/` and imports it in `app.tsx` |
| **CDN** | `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uswds@3/dist/css/uswds.min.css">` |

`dist/styles.css` (the library's own stylesheet) adds component-specific rules that supplement but do not replace `uswds.min.css`. Always load both.

---

## 5. Salesforce-specific integration patterns

### 5a. Salesforce React Experience Cloud

The library deploys on Salesforce as a **UIBundle** — a Vite-built React SPA. No custom bridge or IIFE bundle is required; Salesforce's native React developer experience handles the platform integration.

The library handles Lightning Web Security (LWS) transparently:

| Pattern | How it is handled |
|---|---|
| `window.matchMedia` in `Header` | Wrapped in `try/catch`; listener failure degrades gracefully |
| `Modal` focus management | Uses `queueMicrotask` instead of `setTimeout` — runs within the same JavaScript turn as the React commit |
| `Modal` focus restore | Pass the trigger via `ref.open(triggerEl)` before setting `isOpen=true`. `document.activeElement` may return the wrong element in sandboxed contexts. |
| `ComboBox` blur guard | Uses an `isSelectingRef` boolean instead of `relatedTarget.closest()` — DOM traversal in blur handlers fails silently in some sandboxes |
| `ComboBox` / `DatePicker` visibility | Both use the HTML `hidden` attribute (not a CSS class) to show/hide — avoids dependence on USWDS CSS classes not in the shipped stylesheet |
| `Modal` overlay z-index | `style={{ zIndex: 99999 }}` so it stacks above the ComboBox options list |
| `Sidenav` active-item state | Maintains internal `activeHref` state; initial active item set from the first item with `current: true` in `items` prop |
| DOMPurify initialization | Initialized lazily on first `safeHtml()` call, not at module evaluation time |
| `triggerRef` cleanup | Modal and SidePanel null `triggerRef.current` in an unmount-only `useEffect(() => () => {...}, [])` — prevents stale `.focus()` calls after teardown |

> **Modal pattern:** Always capture the trigger and pass it to the imperative handle before driving `isOpen`.
> ```tsx
> const modalRef = useRef<ModalHandle>(null);
> function handleOpenClick(e: React.MouseEvent<HTMLButtonElement>) {
>   modalRef.current?.open(e.currentTarget);  // capture trigger first
>   setIsOpen(true);
> }
> <Modal ref={modalRef} isOpen={isOpen} onClose={() => setIsOpen(false)} ... />
> ```

**Asset path in a UIBundle:**

```tsx
// The UIBundle copies USWDS assets to public/uswds-assets/
// and passes that path to the provider in app.tsx:
<SfGpsDsUsGovProvider assetsBasePath="/uswds-assets">
  ...
</SfGpsDsUsGovProvider>
```

### 5b. Salesforce API integration — Gateway pattern (preferred)

The preferred way to connect React components to Salesforce data is through the **Gateway layer** (`src/gateway/`). This keeps React components 100% free of Salesforce imports and makes them testable with `MockGateway` without any org connection.

**Architecture:** LWC parent owns `@wire` and Apex calls → passes data to React via `reactProps` dispatch callback → React uses `useGatewayQuery` / `useGatewayMutation` to fetch and mutate.

**Step 1 — Wrap your React tree with `GatewayProvider`:**

```tsx
import { GatewayProvider, useGatewayQuery, useGatewayMutation } from './gateway/GatewayProvider';
import { LwcCallbackGateway } from './gateway/LwcCallbackGateway';

function App({ dispatch }: { dispatch: (req: GatewayRequest) => Promise<GatewayResponse> }) {
  const gateway = new LwcCallbackGateway(dispatch);
  return (
    <GatewayProvider gateway={gateway}>
      <ContactList />
    </GatewayProvider>
  );
}
```

**Step 2 — Use `useGatewayQuery` in any component:**

```tsx
import { useGatewayQuery } from './gateway/GatewayProvider';

function ContactList() {
  const { data, isLoading, isError } = useGatewayQuery<Contact[]>(
    ['contacts', accountId],   // TanStack Query cache key
    'contacts',                // resource name — matches ROUTES key in LWC
    { accountId }              // params forwarded to Apex
  );

  if (isLoading) return React.createElement(Alert, { variant: 'info', heading: 'Loading...' });
  if (isError)   return React.createElement(Alert, { variant: 'error', heading: 'Could not load contacts' });

  return React.createElement(Table, {
    headers: [{ title: 'Name', field: 'name', sortable: true }],
    rows: (data ?? []).map(c => [{ value: c.name }]),
  });
}
```

**Step 3 — Use `useGatewayMutation` for creates/updates:**

```tsx
import { useGatewayMutation } from './gateway/GatewayProvider';

function CaseForm() {
  const mutation = useGatewayMutation<{ subject: string }, { id: string }>('cases');

  function handleSubmit(subject: string) {
    mutation.mutate({ subject });
  }

  if (mutation.isSuccess) return React.createElement(Alert, { variant: 'success', heading: 'Case created' });
  if (mutation.isError) {
    const err = mutation.error as GatewayError;
    return React.createElement(ErrorSummary, {
      heading: 'There is a problem',
      errors: Object.entries(err.fieldErrors ?? {}).map(([field, msgs]) =>
        ({ id: field, message: msgs[0] })
      ),
    });
  }

  return React.createElement(Button, {
    label: mutation.isPending ? 'Submitting...' : 'Submit',
    disabled: mutation.isPending,
    onClick: () => handleSubmit('Test case'),
  });
}
```

**Step 4 — Wire the dispatch handler (UIBundle or standalone):**

In a UIBundle, the dispatch handler calls Apex via the Salesforce platform SDK or a backend API endpoint:

```tsx
// In your UIBundle app.tsx or a service layer
const ROUTES = {
  contacts: { get: (params) => fetchContacts(params) },
  cases:    { post: (_, body) => createCase(body) },
};

async function dispatch(request: GatewayRequest): Promise<GatewayResponse> {
  const route = ROUTES[request.resource];
  if (!route) throw new Error(`No route for: ${request.resource}`);
  const handler = route[request.method ?? 'get'];
  const raw = await handler(request.params, request.body);
  return { data: raw };
}
```

**Testing with MockGateway (no org needed):**

```tsx
import { MockGateway } from './gateway/MockGateway';
import { CONTACT_FIXTURES } from './dev/fixtures';

const gateway = new MockGateway()
  .on('contacts.get', () => CONTACT_FIXTURES)
  .on('cases.post', (_, body) => ({ id: '500TEST001' }));
```

### 5c. AppConfig — Runtime config and feature flags

Use `AppConfigProvider` / `useConfig()` / `useFeatureFlag()` for any environment-specific values. These replace hardcoded strings and build-time `.env` injection.

**In your app root — wrap with `AppConfigProvider`:**

```tsx
import { AppConfigProvider } from './config/AppConfigProvider';

function App({ config }: { config: AppConfig }) {
  return (
    <AppConfigProvider config={config}>
      <MyFeature />
    </AppConfigProvider>
  );
}
```

**In a component — read config values:**

```tsx
function MyFeature() {
  const { userLocale, isProduction } = useConfig();
  const showNewDashboard = useFeatureFlag('newDashboard');

  return showNewDashboard
    ? React.createElement(NewDashboard, null)
    : React.createElement(LegacyDashboard, null);
}
```

The `AppConfigController.cls` reads `AppConfig__mdt` Custom Metadata records and org-level values (`UserInfo.getOrganizationId()`, `IsSandbox`). Feature flags live in records with `IsFeatureFlag__c = true`. Toggling a flag requires no code change — only a Custom Metadata record edit.

In a UIBundle, call the Apex method from your app's data-loading layer and pass the result to `AppConfigProvider`.

**Local dev — mock config with no org:**

```tsx
// dev/devConfig.ts
export const devConfig = {
  orgId: 'LOCAL_DEV', userId: 'LOCAL_USER',
  userLocale: 'en-US', isProduction: false,
  featureFlags: { newDashboard: true, betaSearch: false },
  agentforceAgentId: null,
};
```

### 5d. AgentforceWidget — frontdoor URL pattern

```tsx
// Always generate frontdoorUrl server-side. Never client-side.
// The Apex pattern (ApexFrontdoorService.cls):
//   Auth.SessionManagement.getCurrentSession() → callout:OrgDomain → frontdoorUrl
// The Node.js pattern (examples/agentforce-token-server/server.mjs):
//   client_credentials OAuth → /services/data/v62.0/ui-api/auth/frontdoor-url

<AgentforceWidget
  frontdoorUrl={frontdoorUrl}   // short-lived (~15 min), generated server-side
  agentId="0Xx000000000001AAA"  // 18-char ID from Setup → Agentforce Agents
  agentLabel="Gov Assistant"
  mode="embedded"
/>
```

LWC parent must refresh the `frontdoorUrl` before expiry (~15 min). Schedule a refresh at 12 minutes using `setTimeout` in `connectedCallback` and `clearTimeout` in `disconnectedCallback`.

**Agentforce Conversation Client (ACC SDK):**
Short version:
- The ACC SDK iframe is independent of this library's USWDS components
- Use `Header`, `Footer`, `Nav`, `Banner` to frame the page around the ACC widget
- Pass `styleTokens` derived from USWDS CSS custom properties to visually match the theme

---

## 6. Component reference

### 6a. Shell components (use on every page)

```tsx
import {
  Skipnav, Banner, SiteAlert, Header, Nav, LanguageSelector, Footer
} from '@sfgps-ds/react-uswds';

// Minimal full-page shell
<>
  <Skipnav href="#main-content" label="Skip to main content" />
  <Banner />
  <SiteAlert
    variant="emergency"
    heading="System outage"
    body="<p>Services are unavailable until 6 PM ET.</p>"
    dismissible
    onUswdsdismiss={() => console.log('dismissed')}
  />
  <Header
    agencyName="Agency Name"
    agencyUrl="/"
    nav={<Nav items={NAV_ITEMS} />}
  />
  <LanguageSelector
    languages={[
      { lang: 'en', label: 'English', href: '/?lang=en' },
      { lang: 'es', label: 'Español', href: '/?lang=es' },
    ]}
    currentLang="en"
  />
  <main id="main-content">
    {/* page content */}
  </main>
  <Footer
    variant="medium"
    showReturnToTop
    primary={<YourFooterLinks />}
  />
</>
```

**Nav props:**

| Prop | Type | Description |
|---|---|---|
| `items` | `NavItem[]` | Navigation items (see shape below) |
| `onClose` | `() => void` | Called when the mobile nav close button (`<button class="usa-nav__close">`) is clicked. Wire this to your Header's mobile-menu-open state to close the nav drawer. |

**Nav item shape:**
```ts
interface NavItem {
  label: string;
  href?: string;        // omit for parent items with submenus
  current?: boolean;
  items?: Array<{ label: string; href: string; current?: boolean }>;
}
```

### 6b. Informational page components

```tsx
import { Hero, Card, CardGroup, Accordion, ProseBlock,
         ProcessList, SummaryBox, InPageNav, Breadcrumb,
         Collection, IconList, Alert } from '@sfgps-ds/react-uswds';

// Hero
<Hero
  callout="Highlighted callout"
  heading="Main heading"
  paragraph="Supporting text."
  buttonText="Get started"
  buttonHref="/start"
/>

// Card grid
<CardGroup>
  <Card heading="Title" body="<p>Body text.</p>" href="/page" />
  <Card heading="Title" body="<p>Body text.</p>" mediaUrl="/img.jpg" mediaAlt="description" />
</CardGroup>
// Card variants: '' | 'header-first' | 'flag' | 'flag-right' | 'exdent'

// Accordion
<Accordion
  items={[
    { heading: 'Question one', content: '<p>Answer text.</p>' },
    { heading: 'Question two', content: '<p>Answer text.</p>', expanded: true },
  ]}
/>

// Process list
<ProcessList
  items={[
    { heading: 'Step 1', content: '<p>Instructions.</p>' },
    { heading: 'Step 2', content: '<p>Instructions.</p>' },
  ]}
/>

// Breadcrumb
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Section', href: '/section' },
    { label: 'Current page' },   // no href = current
  ]}
/>

// Alert variants: 'info' | 'warning' | 'error' | 'success' | 'emergency'
<Alert variant="warning" heading="Warning title">
  <p>Alert body as children.</p>
</Alert>
```

### 6c. Data display components

```tsx
import { Table, Pagination, Tag, Tooltip, Collection } from '@sfgps-ds/react-uswds';

// Sortable table
const [sortField, setSortField] = useState('name');
const [sortDir, setSortDir] = useState<'ascending' | 'descending'>('ascending');

<Table
  caption="Contacts"
  headers={[
    { title: 'Name', field: 'name', sortable: true },
    { title: 'Status', field: 'status' },
    { title: 'Date', field: 'date', sortable: true },
  ]}
  rows={[
    [{ value: 'Alice', scope: 'row' }, { value: 'Active' }, { value: '2026-01-01' }],
    [{ value: 'Bob', scope: 'row' }, { value: 'Pending' }, { value: '2026-02-01' }],
  ]}
  sortable
  sortField={sortField}
  sortDirection={sortDir}
  onSortChange={({ field, direction }) => { setSortField(field); setSortDir(direction); }}
  striped
  scrollable
/>

// Pagination — offset-based
<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={setPage}
/>

// Pagination — cursor-based (unknown total)
<Pagination unbounded currentPage={page} onPageChange={setPage} />

// Tag
<Tag variant="informational">Active</Tag>
// Tag variants: '' | 'informational' | 'new' | 'big'

// Tooltip
<Tooltip label="Explanation of this field" position="top">
  <button type="button" aria-label="More info">?</button>
</Tooltip>

// Collection (news feed / changelog)
<Collection
  items={[
    { heading: 'Update title', description: 'Body text.', href: '/item', meta: 'June 1, 2026',
      tags: [{ label: 'Blog', variant: 'informational' }] },
  ]}
/>
```

### 6d. Form components

All form components support `ref` for programmatic validation via `checkValidity()`, `reportValidity()`, and `setCustomValidity()`.

```tsx
import {
  Input, Select, ComboBox, Textarea, Checkbox, Radio,
  DatePicker, DateRangePicker, TimePicker, MemorableDate,
  FileInput, CharacterCount, PasswordToggle, InputMask,
  InputPrefixSuffix, RangeInput, ErrorSummary,
} from '@sfgps-ds/react-uswds';

// Controlled input
const [email, setEmail] = useState('');
<Input
  label="Email address"
  fieldName="email"
  type="email"
  value={email}
  onChange={setEmail}
  required
  autoComplete="email"
  helpText="We'll never share your email."
/>

// Select (static or dynamic options)
<Select
  label="State"
  fieldName="state"
  options={[{ value: '', label: '-- Select --' }, { value: 'CA', label: 'California' }]}
  value={state}
  onChange={setState}
  required
/>

// ComboBox — filterable select with ARIA listbox
// The options list uses the HTML `hidden` attribute to show/hide (not a CSS class).
// The list is closed on initial render; it opens on input click or toggle button press.
<ComboBox
  label="Agency"
  fieldName="agency"
  options={agencies}   // Array<{ value: string; label: string; disabled?: boolean }>
  value={agency}
  onChange={(value, label) => { setAgency(value); setAgencyLabel(label); }}
  placeholder="-- Select an agency --"
/>

// DatePicker
// The calendar widget uses the HTML `hidden` attribute to show/hide (not a CSS class).
// The calendar is closed on initial render; it opens when the toggle button is pressed.
<DatePicker
  label="Start date"
  fieldName="startDate"
  value={date}
  onChange={setDate}   // receives 'YYYY-MM-DD' string
  minDate="2020-01-01"
  maxDate="2030-12-31"
/>

// Textarea with character count
<CharacterCount maxLength={500} value={body} onChange={setBody}>
  <Textarea label="Request body" fieldName="body" value={body} onChange={setBody} />
</CharacterCount>

// Password field with show/hide toggle
<PasswordToggle label="Password" fieldName="password" value={pw} onChange={setPw} />

// Error summary — render at top of form on submit failure
const inputRef = useRef<InputHandle>(null);
const comboRef = useRef<ComboBoxHandle>(null);

function handleSubmit(e: FormEvent) {
  e.preventDefault();
  const errors: ErrorItem[] = [];
  if (!inputRef.current?.reportValidity()) {
    errors.push({ message: 'Email is required', fieldId: 'email' });
  }
  if (!comboRef.current?.reportValidity()) {
    errors.push({ message: 'Please select an agency', fieldId: 'agency' });
  }
  if (errors.length > 0) {
    setErrors(errors);
    errorSummaryRef.current?.focus();
    return;
  }
  // submit...
}

<ErrorSummary heading="There is a problem" errors={errors} />
```

### 6e. Multi-step wizard pattern

```tsx
import { StepIndicator } from '@sfgps-ds/react-uswds';

const STEPS = [
  { label: 'Research', status: 'complete' as const },
  { label: 'Agency', status: 'current' as const },
  { label: 'Draft', status: 'incomplete' as const },
  { label: 'Review', status: 'incomplete' as const },
];

<StepIndicator
  steps={STEPS}
  counters      // show 1, 2, 3, 4 circles
  centered
  headingLevel="h2"
/>
```

Step statuses: `'complete' | 'current' | 'incomplete'`

### 6f. Overlay components

```tsx
import { Modal, SidePanel } from '@sfgps-ds/react-uswds';

// Modal — fully accessible dialog with focus trap
const [isOpen, setIsOpen] = useState(false);
<>
  <button type="button" onClick={() => setIsOpen(true)}>Open</button>
  <Modal
    isOpen={isOpen}
    heading="Confirm action"
    description="This cannot be undone."
    onClose={() => setIsOpen(false)}
    footer={
      <ButtonGroup>
        <Button onClick={() => setIsOpen(false)}>Confirm</Button>
        <Button variant="unstyled" onClick={() => setIsOpen(false)}>Cancel</Button>
      </ButtonGroup>
    }
  >
    <p>Modal body content.</p>
  </Modal>
</>

// Forced modal — no close button, Escape and backdrop click do nothing
<Modal
  isOpen={sessionExpiring}
  forced
  heading="Session expiring"
  footer={<Button onClick={refreshSession}>Stay logged in</Button>}
/>

// SidePanel — off-canvas drawer (glossary, filters, detail)
const [panelOpen, setPanelOpen] = useState(false);
<>
  <Button onClick={() => setPanelOpen(true)}>Open glossary</Button>
  <SidePanel
    isOpen={panelOpen}
    onClose={() => setPanelOpen(false)}
    heading="Glossary"
    side="right"   // or 'left'
    footer={<Button onClick={() => setPanelOpen(false)}>Close</Button>}
  >
    <p>Glossary content here.</p>
  </SidePanel>
</>
```

**Focus management is automatic** in both `Modal` and `SidePanel`: focus moves into the overlay on open and returns to the triggering element on close.

> **Salesforce / LWS:** For `Modal`, always supply the trigger via `ref.open(triggerEl)` before setting `isOpen=true`. See §5a for the pattern.

### 6g. Navigation overlays

```tsx
import { LanguageSelector } from '@sfgps-ds/react-uswds';

<LanguageSelector
  languages={[
    { lang: 'en', label: 'English', href: '/?lang=en' },
    { lang: 'es', label: 'Español', href: '/?lang=es' },
    { lang: 'zh-TW', label: '繁體中文', href: '/?lang=zh-TW' },
    { lang: 'fr', label: 'Français', href: '/?lang=fr' },
  ]}
  currentLang="en"
/>
```

Arrow keys move focus between language links. The active language receives `aria-current="true"` and `hrefLang` is set on every link for screen reader pronunciation.

---

## 7. Common full-page patterns

### Pattern A — Informational page (vote.gov model)

```tsx
export function CivicPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <>
      <Skipnav href="#main-content" />
      <Banner />
      {!dismissed && (
        <SiteAlert
          variant="warning"
          heading="Registration deadline: November 4"
          dismissible
          onUswdsdismiss={() => setDismissed(true)}
        />
      )}
      <Header agencyName="Vote.gov" nav={<Nav items={NAV_ITEMS} />} />
      <main id="main-content">
        <Hero
          heading="Register to vote"
          paragraph="Select your state or territory to begin."
          buttonText="Get started"
          buttonHref="/register"
        />
        <Section>
          <CardGroup>
            {RIGHTS_CARDS.map(card => (
              <Card key={card.href} heading={card.heading} body={card.body} href={card.href} />
            ))}
          </CardGroup>
        </Section>
        <Section>
          <Accordion items={FAQ_ITEMS} />
        </Section>
      </main>
      <Footer variant="medium" showReturnToTop primary={<FooterLinks />} />
    </>
  );
}
```

### Pattern B — Data explorer with filtering (FEC model)

```tsx
export function DataExplorer() {
  const [agency, setAgency] = useState('');
  const [cycle, setCycle] = useState('2024');
  const [sortField, setSortField] = useState('amount');
  const [sortDir, setSortDir] = useState<'ascending' | 'descending'>('descending');
  const [page, setPage] = useState(1);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  return (
    <Section>
      <h1>Data Explorer</h1>

      {/* Filter bar */}
      <div className="grid-row grid-gap">
        <div className="tablet:grid-col-4">
          <ComboBox label="Agency" fieldName="agency"
            options={AGENCY_OPTIONS} value={agency} onChange={setAgency} />
        </div>
        <div className="tablet:grid-col-2">
          <Select label="Cycle" fieldName="cycle"
            options={CYCLE_OPTIONS} value={cycle} onChange={setCycle} />
        </div>
        <div className="tablet:grid-col-2">
          <Button onClick={applyFilters}>Apply filters</Button>
        </div>
        <div className="tablet:grid-col-4" style={{ textAlign: 'right' }}>
          <Button variant="unstyled" onClick={() => setGlossaryOpen(true)}>
            Glossary
          </Button>
        </div>
      </div>

      {/* Results */}
      <Table
        caption="Spending by agency"
        headers={HEADERS}
        rows={rows}
        sortable sortField={sortField} sortDirection={sortDir}
        onSortChange={({ field, direction }) => {
          setSortField(field); setSortDir(direction); setPage(1);
        }}
        striped scrollable
      />
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      {/* Glossary side panel */}
      <SidePanel isOpen={glossaryOpen} onClose={() => setGlossaryOpen(false)}
        heading="Glossary" side="right">
        <p>Term definitions here.</p>
      </SidePanel>
    </Section>
  );
}
```

### Pattern C — Multi-step form (FOIA model)

```tsx
const STEPS: StepInput[] = [
  { label: 'Research', status: 'complete' },
  { label: 'Agency', status: 'current' },
  { label: 'Draft', status: 'incomplete' },
  { label: 'Review', status: 'incomplete' },
];

export function RequestWizardStep2() {
  const [agency, setAgency] = useState('');
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const agencyRef = useRef<ComboBoxHandle>(null);

  function handleNext() {
    const errs: ErrorItem[] = [];
    if (!agencyRef.current?.reportValidity())
      errs.push({ message: 'Select an agency', fieldId: 'agency-input' });
    if (errs.length) { setErrors(errs); return; }
    navigate('/request/step/3');
  }

  return (
    <>
      <StepIndicator steps={STEPS} counters centered />
      <h1>Step 2: Select an agency</h1>
      <ErrorSummary errors={errors} />
      {errors.length > 0 && (
        <Alert variant="error" heading="Correct the errors below." slim />
      )}
      <ComboBox ref={agencyRef} label="Agency" fieldName="agency"
        options={AGENCY_OPTIONS} value={agency} onChange={setAgency} required />
      <ButtonGroup>
        <Button variant="outline" onClick={() => navigate('/request/step/1')}>Back</Button>
        <Button onClick={handleNext}>Next</Button>
      </ButtonGroup>
    </>
  );
}
```

### Pattern D — Auth / sign-in (login.gov model)

```tsx
export function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ErrorItem[]>([]);
  const emailRef = useRef<InputHandle>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: ErrorItem[] = [];
    if (!emailRef.current?.reportValidity())
      errs.push({ message: 'Enter your email address', fieldId: 'email-input' });
    if (!password)
      errs.push({ message: 'Enter your password', fieldId: 'password-input' });
    if (errs.length) { setErrors(errs); return; }

    try {
      await signIn(email, password);
    } catch {
      setErrors([{ message: 'Email or password is incorrect', fieldId: 'email-input' }]);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ErrorSummary errors={errors} />
      <Input ref={emailRef} label="Email address" fieldName="email"
        type="email" value={email} onChange={setEmail} required autoComplete="email" />
      <PasswordToggle label="Password" fieldName="password"
        value={password} onChange={setPassword} required />
      <ButtonGroup>
        <Button type="submit">Sign in</Button>
        <Button variant="unstyled" href="/forgot-password">Forgot password?</Button>
      </ButtonGroup>
    </form>
  );
}
```

---

## 8. Security rules

These rules are enforced by the library itself but you must not bypass them:

| Rule | Why |
|---|---|
| Never pass raw user input to `body`, `heading`, or `body` props on `Alert`, `Card`, `SiteAlert`, `ProseBlock`, `SummaryBox` | These props use `dangerouslySetInnerHTML`. Content is sanitized via DOMPurify, but the policy is admin-authored content only. |
| Never derive `href` values from URL parameters or user-supplied strings without validation | `Nav`, `Button`, `Card`, `Breadcrumb` all emit `<a href>`. An unvalidated href enables open-redirect. |
| Never expose OAuth tokens, frontdoor URLs, or client secrets in client-side code | Salesforce credentials must originate from a server-side backend endpoint. |
| Use `required`, `pattern`, and `maxLength` props on form components | These enable both visual and programmatic validation via `reportValidity()`. |

---

## 9. Accessibility rules

These are already enforced by the components. Do not override them:

| Pattern | What the component does | What you must not do |
|---|---|---|
| `Modal` / `SidePanel` focus trap | Tab/Shift+Tab cycle inside the overlay; focus returns to trigger on close | Do not render these inside a `display:none` container — `querySelector` for focusable elements will fail |
| `ErrorSummary` | Renders `role="alert"` and is programmatically focusable | Call `errorSummaryRef.current?.focus()` after setting errors on submit |
| `SiteAlert` | Uses `role="alert"` for warning/emergency, `role="status"` for info | Do not put the live-region wrapper in a conditional — it must be in the DOM before content appears |
| `Table` sortable | Manages `aria-sort` on column headers | Do not apply custom sort UI on top of `<Table>` — it will conflict |
| `LanguageSelector` | Sets `lang` and `hrefLang` on every link | Do not swap language by setting `document.documentElement.lang` alone — individual link attributes are what AT reads |

---

## 10. TypeScript quick reference

```ts
// Ref handles (programmatic validation)
import type { InputHandle, ComboBoxHandle, SelectHandle,
              CheckboxHandle, TextareaHandle, DatePickerHandle,
              DateRangePickerHandle, TimePickerHandle, MemorableDateHandle,
              FileInputHandle, RangeInputHandle, PasswordToggleHandle,
              CharacterCountHandle, InputMaskHandle, InputPrefixSuffixHandle,
              ModalHandle } from '@sfgps-ds/react-uswds';

// All ref handles expose:
interface AnyHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

// ModalHandle additionally exposes:
interface ModalHandle {
  open: (triggerEl?: HTMLElement | null) => void;
}

// Data shapes
import type { NavItem, NavSubItem, ComboOption, TableHeader, TableCell,
              StepInput, StepStatus, CollectionItem, ErrorItem,
              LanguageOption, AccordionItem, ProcessListItem,
              BreadcrumbItem, IconListItem } from '@sfgps-ds/react-uswds';
```

---

## 11. Testing

The library ships with ~946 Vitest unit tests (includes gateway and config layer). For consumer apps:

```bash
# Unit tests
npx vitest run

# E2E tests (Playwright, requires built fixtures app)
npx playwright test --project=chromium
```

The E2E suite imports from `e2e/fixtures/test-base.ts` which wraps the Playwright `page` fixture to fail any test that emits a `console.error` — this catches React `act()` warnings, missing `key` props, and runtime component errors automatically.

For new E2E pages, add a route to `e2e/fixtures/src/main.tsx` and a fixture page under `e2e/fixtures/src/pages/`. Import `{ test, expect }` from `'../fixtures/test-base'` (not from `@playwright/test`).

---

## 12. What is not in the library (known gaps)

These patterns appear on real USWDS government sites but are not yet implemented:

| Gap | Workaround today |
|---|---|
| `StatDisplay` — large numeric callout | Compose with `ProseBlock` or inline markup |
| `ToggleButtonGroup` — segmented radio-as-buttons | Use `Radio` components with USWDS button CSS applied manually |
| `Wizard` shell — step-transition state machine | Manage step state in the parent; use `StepIndicator` for progress display |
| `BackToTop` | `<a href="#" className="usa-button usa-button--unstyled">Return to top</a>` |
| `SocialLinks` footer sub-component | Compose `Icon` + `<a>` links directly in the `Footer` secondary slot |

---

## 13. 12-Factor Enablement Kit — Complete Reference

This section is the authoritative reference for the backing-services gateway and config layers. Refer to this before generating any code that reads config, fetches data, or handles errors.

### 13a. File map

| File | Purpose | Status | When to touch |
|---|---|---|---|
| `src/config/AppConfigProvider.tsx` | Zod-validated context; `useConfig()`; `useFeatureFlag()` | ❌ Not yet implemented | Reading config in any React component |
| `src/config/__mocks__/AppConfigProvider.tsx` | Fixture-backed mock; same exports as real module | ❌ Not yet implemented | All Vitest tests and local dev |
| `src/gateway/types.ts` | `Gateway`, `GatewayRequest`, `GatewayResponse`, `GatewayError` interfaces | ❌ Not yet implemented | Typing a new gateway or dispatch handler |
| `src/gateway/MockGateway.ts` | In-memory mock; `.on('resource.method', handler)` | ❌ Not yet implemented | All Vitest tests and local dev |
| `src/gateway/LwcCallbackGateway.ts` | Runtime adapter: wraps a dispatch callback into the `Gateway` interface | ❌ Not yet implemented | Production Salesforce — never in tests |
| `src/gateway/GraphQLGateway.ts` | Wraps `@salesforce/sdk-data` for Salesforce GraphQL API | ❌ Not yet implemented | When GraphQL backend is preferred over Apex |
| `src/gateway/GatewayProvider.tsx` | React context; `useGateway()`; `useGatewayQuery()`; `useGatewayMutation()` | ❌ Not yet implemented | Any component that fetches or mutates data |

### 13b. AppConfig type contract

```typescript
type AppConfig = {
  orgId:             string;          // 18-char org ID
  userId:            string;          // 18-char current user ID
  userLocale:        string;          // default: 'en-US'
  isProduction:      boolean;         // false in sandbox / scratch orgs
  featureFlags:      Record<string, boolean>;  // default: {}
  agentforceAgentId: string | null;   // default: null
};
```

`AppConfigSchema.parse({})` safe defaults: `userLocale='en-US'`, `isProduction=false`, `featureFlags={}`, `agentforceAgentId=null`. Missing `orgId` or `userId` throws in development, uses empty string in production.

### 13c. GatewayError contract

All Apex controllers return errors in this shape. React components must never parse Salesforce-specific error formats directly.

```typescript
type GatewayError = {
  code:         'FIELD_ERROR' | 'APEX_ERROR' | 'NOT_FOUND' | string;
  message:      string;
  fieldErrors?: Record<string, string[]>;  // field API name → error messages
};
```

**FIELD_ERROR example** (from `CaseController.buildFieldErrorJson`):
```json
{ "code": "FIELD_ERROR", "message": "Validation failed", "fieldErrors": { "Subject": ["Subject is required"] } }
```

**APEX_ERROR example:**
```json
{ "code": "APEX_ERROR", "message": "CALLOUT_FAILED: Network unreachable" }
```

**NOT_FOUND** (from `MockGateway` — unregistered resource):
```json
{ "code": "NOT_FOUND", "message": "No mock for contacts.get" }
```

### 13d. Mandatory proxy serialization rule

> **Every Apex result MUST be serialized before passing to React.** This is the single most common source of production failures.

```js
// In every LWC _dispatch handler and @wire handler:
const raw = await apexMethod(params);

// ✅ CORRECT — strips LWS proxy wrappers
return { data: JSON.parse(JSON.stringify(raw)) };

// ❌ WRONG — raw is a Salesforce proxy; React throws TypeError
return { data: raw };
```

Wire adapter results must go through `getFieldValue()` instead:

```js
// ✅ CORRECT — getFieldValue extracts the primitive value from the proxy
const contact = {
  name:  getFieldValue(data, NAME_FIELD)  || '',
  email: getFieldValue(data, EMAIL_FIELD) || '',
};
this._mount.reactProps = { contact };

// ❌ WRONG — data is a wire proxy; React throws TypeError on enumeration
this._mount.reactProps = { contact: data };
```

### 13e. Apex controller rules (enforced by sf code-analyzer)

All Apex controllers in this project must pass `sf code-analyzer run --rule-selector Recommended --rule-selector AppExchange` with zero violations. Key requirements:

| Rule | Requirement |
|---|---|
| `ApexCRUDViolation` | All SOQL/DML must use `WITH USER_MODE` or `Database.insert(record, AccessLevel.USER_MODE)` |
| `ApexSuggestUsingNamedCred` | No hardcoded `Authorization` headers — use Named Credential endpoints |
| `MethodNamingConventions` | Test methods must be camelCase (not snake_case) |
| `ApexUnitTestClassShouldHaveRunAs` | All test methods must use `System.runAs()` |
| `ApexDoc` | All public classes and methods need `@description`, `@param`, `@return` |
| `cacheable=true` | Read-only methods only — no DML inside a cacheable method |
| `cacheable=false` | Required for any method that performs DML or external callouts |

### 13f. Testing patterns for gateway and config

**Component using `useGatewayQuery` — Vitest:**

```tsx
import { MockGateway } from '../gateway/MockGateway';
import { GatewayProvider } from '../gateway/GatewayProvider';
import { AppConfigProvider } from '../config/__mocks__/AppConfigProvider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function makeWrapper(gw: MockGateway) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>
      <AppConfigProvider>
        <GatewayProvider gateway={gw}>{children}</GatewayProvider>
      </AppConfigProvider>
    </QueryClientProvider>
  );
}

it('renders contacts from gateway', async () => {
  const gw = new MockGateway().on('contacts.get', () => [{ id: '1', name: 'Alice' }]);
  const { result } = renderHook(
    () => useGatewayQuery<Contact[]>(['contacts'], 'contacts', {}),
    { wrapper: makeWrapper(gw) }
  );
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toEqual([{ id: '1', name: 'Alice' }]);
});
```

**Feature flag test:**

```tsx
import { AppConfigContext } from '../config/AppConfigProvider';
import { mockConfig } from '../config/__mocks__/AppConfigProvider';

it('hides new dashboard when flag is false', () => {
  const flagOffConfig = { ...mockConfig, featureFlags: { newDashboard: false } };
  render(
    <AppConfigContext.Provider value={flagOffConfig}>
      <MyFeature />
    </AppConfigContext.Provider>
  );
  expect(screen.queryByTestId('new-dashboard')).not.toBeInTheDocument();
});
```

**Simulating a field error:**

```tsx
it('shows field errors from gateway', async () => {
  const gw = new MockGateway().on('cases.post', () => {
    throw { code: 'FIELD_ERROR', message: 'Validation failed', fieldErrors: { Subject: ['Required'] } };
  });
  const { result } = renderHook(
    () => useGatewayMutation('cases'),
    { wrapper: makeWrapper(gw) }
  );
  result.current.mutate({ subject: '' });
  await waitFor(() => expect(result.current.isError).toBe(true));
  expect((result.current.error as GatewayError).fieldErrors?.Subject[0]).toBe('Required');
});
```

### 13g. Document map

| Document | Audience | What it covers |
|---|---|---|
| `REACT_DEVELOPER_GUIDE.md` | React developers new to Salesforce | Component usage, local dev, testing, Salesforce React Experience Cloud deployment |
| `QUICKSTART.md` | All developers | Step-by-step setup, component reference, deployment checklist |
| `ARCHITECTURE.md` | All developers | Component tiers, CSS, focus management, platform constraints |
