# Architecture Guide — GPS USWDS React

This document describes the design of `@sfgps-ds/react-uswds`: why each layer exists, how the pieces fit together, and the security decisions that make the library safe to deploy under Salesforce Experience Cloud.

---

## 1. System Overview

The library is a standard React npm package. It has one deployment model: install it, wrap your tree in `SfGpsDsUsGovProvider`, and render components.

```mermaid
graph TD
    App["React App\n(Vite / Next.js / Salesforce UIBundle)"]
    Provider["SfGpsDsUsGovProvider\nassetsBasePath='...'"]
    Components["USWDS Components\n(Banner, Alert, Form, Table…)"]
    App --> Provider --> Components
    Components -.->|"npm import"| NPM["@sfgps-ds/react-uswds\ndist/index.mjs  (ESM)\ndist/index.js   (CJS)\ndist/styles.css"]
```

On Salesforce, the library deploys as a **UIBundle** — a Vite-built React SPA on Salesforce React Experience Cloud. No custom bridge or IIFE bundle is needed; Salesforce's native React developer experience handles the platform integration.

---

## 2. Package Architecture

### 2.1 Dependency model

#### `@sfgps-ds/react-uswds`

```mermaid
graph LR
    App["Consumer App\nor UIBundle"]
    Lib["@sfgps-ds/react-uswds"]
    React["react ≥18\n(peer dep)"]
    ReactDOM["react-dom ≥18\n(peer dep)"]
    DOMPurify["dompurify ^3\n(runtime dep)"]

    App -->|"npm install"| Lib
    App -->|"already has"| React
    App -->|"already has"| ReactDOM
    Lib -->|"bundles"| DOMPurify
    Lib -.->|"peer — NOT bundled"| React
    Lib -.->|"peer — NOT bundled"| ReactDOM
```

**Why React is a peer dependency, not bundled:**
Bundling React inside the library would mean two separate React instances in any consuming application — one from the app, one from the library. Two React instances break hooks (they share internal state via a module-level singleton). By declaring React as a peer dependency, both the app and the library share the same React instance at runtime.

**Why DOMPurify is bundled:**
DOMPurify is a security-critical dependency. Leaving it as a peer dependency would allow consumers to accidentally omit it or pin an older vulnerable version. Bundling it ensures every deployment uses a tested, vetted version.

#### `@sfgps-ds/react-ontario`

```mermaid
graph LR
    App["Consumer App\nor UIBundle"]
    Lib["@sfgps-ds/react-ontario"]
    React["react ≥19\n(peer dep)"]
    ReactDOM["react-dom ≥19\n(peer dep)"]
    ODS["@ongov/ontario-design-system-\ncomponent-library-react\n(peer dep — Stencil web components)"]
    DOMPurify["dompurify ^3\n(peer dep)"]

    App -->|"npm install"| Lib
    App -->|"already has"| React
    App -->|"already has"| ReactDOM
    App -->|"already has"| ODS
    App -->|"already has"| DOMPurify
    Lib -.->|"peer — NOT bundled"| React
    Lib -.->|"peer — NOT bundled"| ReactDOM
    Lib -.->|"peer — NOT bundled"| ODS
    Lib -.->|"peer — NOT bundled"| DOMPurify
```

**Why ODS is a peer dependency:**
`@ongov/ontario-design-system-component-library-react` registers Stencil custom elements as browser globals via side-effect imports. Bundling it inside `react-ontario` would cause the custom element registry to be populated twice if the consumer also imports ODS directly, triggering a `CustomElementRegistry: already defined` runtime error. Declaring it as a peer ensures a single registration.

**Why DOMPurify is a peer dependency here (not bundled):**
Unlike `react-uswds`, the Ontario package does not ship its own bundle. It is a thin wrapper — the consumer's application already controls the ODS installation, and by extension already manages DOMPurify alongside it. Keeping DOMPurify as a peer avoids duplicating a large security library in the consumer's bundle.

### 2.2 Build outputs

```mermaid
graph LR
    Source["src/index.ts\n(TypeScript + TSX)"]
    tsup["tsup\n(esbuild under the hood)"]
    CJS["dist/index.js\nCommonJS\nfor Node / webpack / Jest"]
    ESM["dist/index.mjs\nES Module\nfor Vite / UIBundle"]
    DTS["dist/index.d.ts\nTypeScript definitions"]
    CSS["dist/styles.css\ncomponent overrides"]

    Source --> tsup
    tsup --> CJS
    tsup --> ESM
    tsup --> DTS
    tsup --> CSS
```

---

## 3. `react-bridge` — Platform Infrastructure Package

`@sfgps-ds/react-bridge` is a separate package from `@sfgps-ds/react-uswds`. It contains the infrastructure that connects any React design system to the Salesforce platform. It has zero imports from `react-uswds` or `gov-components`.

### 3.1 Package dependency model

```mermaid
graph LR
    UIBundle["Consumer UIBundle\nor React App"]
    Bridge["@sfgps-ds/react-bridge\nGateway · Config · Wizard · Pub/Sub"]
    USWDS["@sfgps-ds/react-uswds\nUSWDS components"]
    Gov["@gov-ido/gov-components\nGov components"]
    Ontario["@sfgps-ds/react-ontario\nOntario DS components"]
    TanStack["@tanstack/react-query"]
    Zustand["zustand"]
    RHF["react-hook-form\n@hookform/resolvers"]
    Zod["zod"]

    UIBundle -->|"uses"| Bridge
    UIBundle -->|"uses"| USWDS
    UIBundle -->|"uses"| Gov
    UIBundle -->|"uses"| Ontario
    USWDS -.->|"does NOT import"| Bridge
    Ontario -.->|"does NOT import"| Bridge
    Bridge --> TanStack
    Bridge --> Zustand
    Bridge --> RHF
    Bridge --> Zod
```

### 3.2 Gateway layer

The gateway abstraction decouples React components from the Salesforce data transport. Components call `useGatewayQuery` / `useGatewayMutation` and receive data — they cannot tell whether the backing implementation is Apex, GraphQL, or a mock.

```mermaid
graph TD
    Component["React Component\nuseGatewayQuery / useGatewayMutation"]
    Provider["GatewayProvider\ninjects Gateway instance"]
    Mock["MockGateway\n.on(resource.method, handler)\ndev / tests"]
    LwcCB["LwcCallbackGateway\ncreateLwcCallbackGateway(dispatch)\nApex @AuraEnabled in production"]
    GQL["GraphQLGateway\ncreateGraphQLGateway(routes)\n@salesforce/sdk-data in UIBundle"]

    Component -->|"reads via context"| Provider
    Provider -->|"one of"| Mock
    Provider -->|"one of"| LwcCB
    Provider -->|"one of"| GQL
```

`GatewayProvider` is provided in the app entry point. The component is written once and works in all three environments.

**Critical:** The `queryKey` array in `useGatewayQuery` controls when TanStack re-fetches. All values that affect the response (filter params, IDs, pagination cursors) must appear in the key. The `params` argument is forwarded to `gateway.get()` for the actual fetch — it does not influence cache identity by itself.

### 3.3 Config layer

`AppConfigProvider` validates the config object from the LWC host (Apex `AppConfigController`) using Zod, then surfaces it via `useConfig()` and `useFeatureFlag()`. Validation fails fast in development (throws) and degrades gracefully in production (logs a warning, applies safe defaults).

The `featureFlags` schema accepts `undefined` values (which Apex serialization can produce for keys that exist but were never explicitly set) and coerces them to `false`.

### 3.4 Wizard layer (Zustand + React Hook Form + Zod)

Multi-step forms (OmniScript replacements) use a three-layer pattern:

| Layer | Tool | Responsibility |
|---|---|---|
| Global memory | `createWizardStore<T>(initial)` (Zustand) | Accumulates the payload across all steps; survives step un-mounts and back-navigation |
| Step validation | `useWizardStep({ schema, storePayload, updatePayload, onNext })` (RHF + Zod) | Validates this step's fields only; reads `defaultValues` from the store; calls `updatePayload` then `onNext` only when Zod passes |
| Submission | Orchestrator component calls `gateway.post(resource, store.payload)` | One call; Apex / Flow handles all backend logic |

RHF uses uncontrolled inputs — the wizard does not re-render on keystrokes. Back-navigation restores the user's answers because each step reads `defaultValues` from the Zustand store on mount.

**Rule:** `createWizardStore` must be called at module scope, never inside a component. A store created inside a component is recreated on every render.

### 3.5 Pub/Sub layer (Platform Events and CDC)

React cannot import `lightning/empApi` — it runs outside the LWC DOM. The bridge works through the existing `_setReactProps` channel:

```
empApi.subscribe(channel) fires
  → lwcEmpBridge._onEvent(envelope)
    → lwcReactConfigLoader._setReactProps({ __emp__: envelope })
      → sfGpsDsReactMount re-renders with new reactProps
        → usePlatformEvent reads __emp__, calls onEvent handler
          → component calls queryClient.invalidateQueries() or updates state
```

`usePlatformEvent` deduplicates by `replayId` (empApi guarantees at-least-once delivery) and ignores envelopes from other channels — a single `__emp__` prop carries all subscriptions safely.

**Rule:** Business logic must NOT live in `onEvent`. The handler should only update React state or invalidate queries. All decisions about what the event means belong in the backend Flow or Trigger that published it.

---

## 4. Ontario Design System Package

`@sfgps-ds/react-ontario` provides React wrappers around the [Ontario Government Design System](https://designsystem.ontario.ca/) Stencil web components (`@ongov/ontario-design-system-component-library-react`). The pattern differs materially from `react-uswds` — understanding why clarifies both what the package does and what it intentionally does not do.

### 4.1 Why thin wrappers?

Stencil generates the full component implementation and ships it as custom elements. The ODS library handles rendering, styling, internal state, and ARIA semantics. Our wrappers exist only to add three things that ODS cannot provide on its own:

1. **Salesforce platform compatibility** — Stencil's `setAssetPath` must be called before icons and fonts resolve. On Salesforce, static asset URLs are not known at module evaluation time; they are injected at runtime by the LWC host.
2. **Security for props that accept raw strings** — Components that accept `href` values (e.g., `OntarioButton`) receive `sanitizeHref` to neutralize `javascript:` URIs. Components that accept HTML content receive `safeHtml`/DOMPurify sanitization rendered via React's raw-HTML injection API (`__html`).
3. **Stable prop-level memoization** — Every sanitization call is wrapped in `useMemo` keyed on the individual prop that changes, not the entire props object, to avoid re-running DOMPurify on every parent re-render.

The wrappers deliberately do not re-implement layout, ARIA, or styling. Any bug in those areas belongs upstream in ODS.

### 4.2 `OntarioProvider` and `setAssetPath`

```mermaid
graph TD
    Consumer["Consumer app entry point"]
    Provider["OntarioProvider\nassetsBasePath='...'"]
    Effect["useEffect([assetsBasePath])\ncalls setAssetPath(assetsBasePath)"]
    Stencil["Stencil runtime\nresolves icon SVGs and fonts"]

    Consumer --> Provider
    Provider --> Effect
    Effect --> Stencil
```

`OntarioProvider` calls Stencil's `setAssetPath` inside a `useEffect` rather than at module evaluation time. This follows the same lazy-initialization pattern used for DOMPurify in `react-uswds`. The reason is identical: on Salesforce Experience Cloud, the LWS proxy membrane is not yet settled when JS modules are first evaluated. Calling platform APIs at module level can throw or silently receive a stale proxy target. Deferring to `useEffect` guarantees the call happens after React has mounted the component tree and the platform context is stable.

**Rule:** Never move the `setAssetPath` call outside of `useEffect`. Any refactor that shifts it to module scope will appear to work in local development (where `window` is stable at load) and fail silently on platform.

### 4.3 Stencil shadow DOM and axe testing

Stencil components render inside shadow DOM. This has one important accessibility testing implication: **axe-core cannot pierce the shadow boundary to verify label/input associations**.

For example, an `OntarioInput` component renders an `<input>` inside shadow DOM associated by `id`/`for` to a `<label>` also inside shadow DOM. From axe-core's perspective (running in the light DOM), it cannot see the relationship and will report a false-positive violation such as "Form elements must have labels."

This is an upstream ODS architectural decision, not a bug in our wrappers. The association is structurally correct inside the shadow tree — native browser accessibility APIs (which AT uses) do traverse shadow boundaries and see the correct association. The limitation applies only to programmatic axe-core sweeps.

**Consequence for test authors:** axe tests against `react-ontario` components must either:
- Suppress known shadow-DOM false-positive rules (e.g., `label`) with a documented justification, or
- Skip axe on components where the label lives exclusively inside shadow DOM.

Do not "fix" shadow-DOM axe failures by adding redundant light-DOM labels — doing so creates duplicate announcements for screen reader users.

### 4.4 `useMemo` keyed on individual props

All sanitization calls in wrapper components use `useMemo` with granular dependency arrays:

```tsx
// Correct — memo is invalidated only when the individual prop changes
const safeHref = useMemo(() => sanitizeHref(href), [href]);
const safeLabel = useMemo(() => safeHtml(label), [label]);

// Wrong — memo is invalidated on every parent render because
// `props` is a new object reference each time
const safeHref = useMemo(() => sanitizeHref(props.href), [props]);
```

The rule: each `useMemo` must list exactly the prop(s) it consumes and nothing else. This ensures DOMPurify only runs when the relevant content actually changes, not on every render.

### 4.5 Known upstream gap: `OntarioSummaryList`

The Ontario Design System does not yet export a `SummaryList` (review/check-your-answers) component from `@ongov/ontario-design-system-component-library-react`. Our `OntarioSummaryList` component is therefore implemented as a pure-React component (not a Stencil wrapper) that matches ODS visual patterns using ODS CSS custom properties.

When ODS ships a native `SummaryList` Stencil component, `OntarioSummaryList` should be refactored to wrap it using the standard thin-wrapper pattern. Until then, `OntarioSummaryList` is the one component in `react-ontario` that carries its own layout and styling logic.

---

## 5. HTML Sanitization Architecture

Components that accept rich-text props (`body` on `Alert`, `Card`, `SiteAlert`, `ProseBlock`, `SummaryBox`) render content via React's `dangerouslySetInnerHTML`. This API bypasses React's normal escaping and injects raw HTML into the DOM.

```mermaid
flowchart LR
    AdminContent["Admin-authored HTML\ne.g. CMS output"]
    UserInput["User-supplied string\ne.g. form field value"]

    safeHtml["safeHtml(dirty)\nDOMPurify sanitize"]
    DangerousRender["dangerouslySetInnerHTML\n={{ __html: clean }}"]
    DOM["Browser DOM"]

    Block["❌ Never pass\nto body prop"]

    AdminContent -->|body prop| safeHtml --> DangerousRender --> DOM
    UserInput --> Block
```

### What DOMPurify removes

| Input | Output |
|---|---|
| `<script>alert(1)</script>` | *(removed entirely)* |
| `<img src=x onerror="stealData()">` | `<img src="x">` — event handler stripped |
| `<a href="javascript:void(0)">` | `<a>` — javascript: href stripped |
| `<p onclick="...">` | `<p>` — inline event stripped |
| `<p>Safe <strong>content</strong></p>` | `<p>Safe <strong>content</strong></p>` — preserved |

### DOMPurify lazy initialization

DOMPurify must be initialized lazily — on first `safeHtml()` call, not at module evaluation time. This prevents initialization failures in environments where `window` is not fully settled at module load (e.g., SSR, certain platform sandboxes).

```js
let purifier = null;

function getPurifier() {
  if (!purifier) {
    try {
      purifier = DOMPurify(window);
    } catch {
      purifier = DOMPurify; // fallback to default instance
    }
  }
  return purifier;
}
```

If DOMPurify throws during initialization, `safeHtml` falls back to a DOM round-trip that encodes all HTML entities — visible escaped text is preferable to an XSS vector.

---

## 6. Asset Resolution Architecture

USWDS requires fonts, an SVG sprite (icons), and images. The library must resolve assets correctly in any environment without hard-coding any path.

```mermaid
graph TD
    Provider["SfGpsDsUsGovProvider\nassetsBasePath='...'"]
    Context["React Context\nSfGpsDsUsGovContext"]
    useAssets["useAssets() hook"]
    Sprite["spriteUrl\n=base+'/img/sprite.svg'"]
    Fonts["fontsBaseUrl\n=base+'/fonts'"]
    Flag["flagUrl\n=base+'/img/us_flag_small.png'"]

    Provider -->|value| Context
    Context -->|useContext| useAssets
    useAssets --> Sprite
    useAssets --> Fonts
    useAssets --> Flag

    subgraph "Standalone React / UIBundle"
        SA_Base["assetsBasePath='/uswds-assets'"]
    end

    subgraph "Salesforce React Experience Cloud"
        LWR_Base["assetsBasePath read from\nUIBundle static asset path"]
    end

    SA_Base -->|passed to| Provider
    LWR_Base -->|passed to| Provider
```

Component authors never write a URL — they call `useAssets()` and receive correctly-resolved paths regardless of environment.

---

## 7. Component Architecture

### 5.1 Tier model

```mermaid
graph TD
    subgraph "Tier 1 — Presentational (35 components)"
        T1A["Layout & Shell\nBanner · Header · Footer · Nav\nSkipnav · Hero · Section"]
        T1B["Alerts\nAlert · SiteAlert"]
        T1C["Content\nCard · Accordion · Modal · Table\nCollection · ProcessList · SummaryBox\nProseBlock · StepIndicator · Tag\nIcon · IconList · MediaBlock · ErrorSummary · Tooltip · Identifier · Breadcrumb · Sidenav · InPageNav · Pagination"]
    end

    subgraph "Tier 2 — Controlled Form Inputs (17 components)"
        T2["Input · Textarea · Select · ComboBox\nCheckbox · Radio · PasswordToggle\nDatePicker · DateRangePicker · TimePicker\nMemorableDate · CharacterCount\nInputMask · InputPrefixSuffix · RangeInput\nFileInput · Search"]
    end

    subgraph "Tier 3 — Overlay Navigation (2 components)"
        T3["LanguageSelector · SidePanel"]
    end
```

### 5.2 Controlled input contract

All Tier 2 form components follow the controlled input pattern. They never maintain internal value state — the parent owns the value and passes it back in on every render.

```mermaid
sequenceDiagram
    participant Parent as Parent Component
    participant Input as Input Component
    participant DOM as Browser DOM

    Parent->>Input: value="current" onChange=handler
    Input->>DOM: render <input value="current">
    DOM->>Input: user types 'x' → onChange event
    Input->>Parent: onChange("currentx")
    Parent->>Parent: setState("currentx")
    Parent->>Input: value="currentx" (re-render)
    Input->>DOM: render <input value="currentx">
```

### 5.3 Form validation via imperative handle

Form components expose a `ref` handle so the parent can trigger HTML5 validation programmatically.

```mermaid
graph LR
    ReactParent["React parent component\n(holds ref)"]
    InputRef["inputRef.current\n.reportValidity()\n.setCustomValidity(msg)"]
    DOMInput["Native <input>"]

    ReactParent -->|"ref.current.reportValidity()"| InputRef
    InputRef -->|"delegates to"| DOMInput
```

---

## 8. CSS Architecture

### 6.1 Separate CSS file

The library ships CSS as a separate `dist/styles.css` file (component-level overrides) that must be loaded explicitly alongside `uswds.min.css` (full USWDS design tokens).

```bash
# In a Vite app or UIBundle entry file:
import '@sfgps-ds/react-uswds/dist/styles.css';
import './uswds.min.css';  # or load via CDN / public directory
```

### 6.2 Shadow DOM note

When rendering inside a Salesforce Lightning component with shadow DOM, USWDS global styles may not penetrate the shadow boundary for some CSS properties. Load USWDS CSS at the page level where possible.

---

## 9. Focus Management Patterns

### 7.1 Modal and SidePanel

Focus moves into overlays on open and returns to the triggering element on close. This is automatic.

The pattern uses `queueMicrotask` (not `setTimeout`) for post-render focus moves — microtasks run within the same JavaScript turn as the React commit, before any platform scheduler boundaries are crossed.

**Failure mode — no trigger captured:** If `isOpen` is set to `true` declaratively without calling `ref.open(triggerEl)` first, the fallback fires `document.activeElement`. If that element is in a different DOM context, focus may not restore correctly on close. Always capture the trigger:

```tsx
const modalRef = useRef<ModalHandle>(null);
function handleOpenClick(e: React.MouseEvent<HTMLButtonElement>) {
  modalRef.current?.open(e.currentTarget);
  setIsOpen(true);
}
```

### 7.2 ComboBox blur guard

Uses an `isSelectingRef` boolean (not `relatedTarget.closest()`) to determine whether to close the dropdown on blur. `mousedown` on an option sets the flag before `blur` fires; the blur handler reads the flag and keeps the dropdown open.

---

## 10. Platform Constraint Register

This section documents structural constraints that cannot be resolved by this library alone.

### 8.0 Modal: no `aria-hidden` on background content when open

**Constraint:** When a modal opens, WCAG 1.3.1 and ARIA best practice call for setting `aria-hidden="true"` on all non-modal sibling DOM so screen readers cannot escape the dialog. This library does not apply `aria-hidden` to siblings.

**Root cause:** Applying `aria-hidden` to siblings requires enumerating `document.body.children` and mutating each element. In certain Salesforce platform contexts, `body.appendChild` and sibling DOM mutation are restricted. The in-tree rendering model (no portal) also limits reliable sibling identification.

**Impact:** Screen reader users with virtual cursor mode can navigate outside the open modal. The modal's focus trap prevents keyboard Tab escaping, so keyboard-only users are unaffected.

**Mitigation:** The `Modal` component uses `role="dialog"` and `aria-modal="true"` (ARIA 1.1+), which instructs supporting screen readers to treat the dialog as a modal context. Most modern AT (JAWS 2022+, NVDA 2022+, VoiceOver macOS 13+) honor `aria-modal="true"` as an equivalent signal. Older AT may not.

**Note:** Trussworks applies `aria-hidden` to siblings via portal rendering as an alternative approach.

### 8.1 Modal overlay z-index and stacking contexts

`Modal.tsx` renders with `style={{ zIndex: 99999 }}`. If any sibling component (e.g., a platform header) establishes a stacking context above the host element's z-index, the modal overlay may paint beneath it. Set `z-index` on the host element to a value above any page-level overlays.

### 8.2 SVG `<use>` sprite on custom-domain orgs

Experience Cloud orgs with custom domains serve pages from one origin while Static Resources are served from the org's CDN origin. Browsers block cross-origin SVG `<use>` references with no fallback rendering.

**Consequence:** On custom-domain orgs, every `<use href="{spriteUrl}#name">` reference renders as an invisible empty region. Functional controls (Modal close button, FileInput icon) become invisible to sighted users.

**Mitigation options:**
1. **(Preferred)** Inline critical SVGs directly in components, eliminating the cross-origin dependency.
2. Proxy the CDN path through the custom domain with appropriate CORS headers.
3. Salesforce CDN custom domain configuration (requires additional product license).

**Detection:** Silent — no JavaScript error. Symptom is invisible icon regions in production on custom-domain orgs only. Does not appear in preview or local development.

### 8.3 `Skipnav` requires page-level `<main id="main-content" tabindex="-1">`

The skip-link anchor target must exist in the page DOM. Platform themes may not provide it by default. Add `<main id="main-content" tabIndex={-1}>` to your page layout.

### 8.4 Frontdoor URL expiry is terminal

The Salesforce frontdoor URL token expires after 15 minutes. If a refresh fails, the scheduler stops and does not reschedule — retrying against an expired session would consume Apex execution limits. After a failed refresh, `AgentforceWidget` loses its session connection; the user must reload the page to reconnect.

**Mitigation:** Surface a user-visible indicator when the frontdoor URL refresh fails via the `onError` callback.

---

## 11. Internationalization Architecture

Both packages ship a `react-i18next` integration so every hardcoded UI string can be translated without forking component code.

### 9.1 Instance isolation

Each package creates its own `i18next` instance — they never share one:

```ts
// packages/react-uswds/src/i18n/index.ts
import i18next from 'i18next';
export const NAMESPACE = 'react-uswds';
export const i18n = i18next.createInstance().use(initReactI18next).init({ … });

// packages/gov-components/src/i18n/index.ts
export const NAMESPACE = 'gov-components';
export const i18n = i18next.createInstance().use(initReactI18next).init({ … });
```

No cross-package namespace collision is possible.

### 9.2 The `useI18n()` hook

```ts
// packages/react-uswds/src/hooks/useI18n.ts
export function useI18n() {
  return useTranslation(NAMESPACE, { i18n });
}
```

Components call `const { t } = useI18n()` — they never import i18next directly.

### 9.3 Prop-override pattern

Every translated string follows the same convention: the consumer prop always wins:

```tsx
// prop ?? t('key') — consumer prop takes priority
const label = closeAriaLabel ?? t('alert.closeAriaLabel');
```

This means no existing API is broken by the i18n addition — components behave identically when no translation is configured.

### 9.4 Locale wiring

```mermaid
graph LR
    Gov["SfGpsDsUsGovProvider\nuserLocale='en-US'"]
    UswdsProvider["UswdsI18nProvider\nreads userLocale → 'en'"]
    GovProvider["GovI18nProvider\nlocale prop → 'en'"]
    I18n1["react-uswds i18next\ninstance"]
    I18n2["gov-components i18next\ninstance"]

    Gov --> UswdsProvider
    UswdsProvider -->|"i18n.changeLanguage('en')"| I18n1
    Gov --> GovProvider
    GovProvider -->|"i18n.changeLanguage('en')"| I18n2
```

`UswdsI18nProvider` reads `userLocale` from `SfGpsDsUsGovContext` directly (same package). `GovI18nProvider` accepts a `locale` prop — threaded from `main.tsx` via a `?locale=` URL parameter in development.

Subtag stripping: `'en-US'.split('-')[0]` → `'en'` before calling `changeLanguage`.

### 9.5 Adding translations

Supply a `resources` prop to `UswdsI18nProvider` at the consumer's entry point:

```tsx
import fr from './locales/fr.json';   // your French overrides

<UswdsI18nProvider resources={{ fr: frBundle }}>
  <App />
</UswdsI18nProvider>
```

The provider merges the bundle with `i18n.addResourceBundle('fr', NAMESPACE, bundle, true, true)`. Keys not present in the consumer bundle fall back to English from the package's built-in `en.json`.

### 9.6 i18n test pattern

Each updated component has a sibling `__tests__/<Name>.i18n.test.tsx`:

```ts
import { i18n, NAMESPACE } from '../../../i18n';

const FR = { alert: { closeAriaLabel: 'Fermer cette alerte' } };

beforeAll(() => {
  i18n.addResourceBundle('fr', NAMESPACE, FR, true, true);
  return i18n.changeLanguage('fr');
});
afterAll(() => i18n.changeLanguage('en'));

it('close button aria-label uses translated string', () => {
  render(<Alert type="info" allowClose>Message</Alert>);
  expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Fermer cette alerte');
});
```

---

## 12. Testing Architecture

```mermaid
graph TD
    subgraph "Layer 1 — Unit Tests (Vitest + jsdom)"
        UT["65+ test files\n\nCovers: props, variants, ARIA,\nkeyboard events, DOMPurify,\naxe accessibility violations\n\nRuns in: Node.js (jsdom)"]
    end

    subgraph "Layer 2 — Vite E2E (Playwright + real browser)"
        E2E["30 spec files\nCovers: real browser interactions,\nfocus management, animation,\nkeyboard navigation,\nWCAG 2.1 AA axe sweep,\nmobile viewports\n\nBrowsers: Chromium · Firefox · Pixel 5 · iPhone 12"]
    end

    UT -->|"passes"| E2E
```

**Why two layers:**

Layer 1 (jsdom) is fast and runs on every commit. It cannot test real browser layout, computed styles, or animation.

Layer 2 (Vite + Playwright) tests real browser behavior without Salesforce infrastructure overhead. It catches focus management, animation, keyboard navigation, and cross-browser issues.

---

## 13. Key Design Decisions Summary

| Decision | Alternative considered | Reason chosen |
|---|---|---|
| React as peer dep, not bundled | Bundle React | Prevents dual React instance; hooks share one React module cache |
| DOMPurify bundled, not peer dep | Peer dep | Security-critical; consumers must not accidentally omit or downgrade |
| ESM output | CJS-only | Modern bundlers and Salesforce UIBundle are ESM-native |
| Controlled inputs | Uncontrolled / ref-based | Parent owns authoritative state; no hidden drift |
| `queueMicrotask` for focus | `setTimeout` | Runs before platform scheduler boundary; proxy context is stable |
| `triggerRef` imperative handle | `document.activeElement` | Explicit ref is always correct; `activeElement` may return wrong element in sandboxed contexts |
| Boolean `isSelectingRef` blur guard | `relatedTarget.closest()` | DOM traversal in blur handlers fails silently in some platform sandboxes |
| DOMPurify lazy init | Module-level init | Avoids initialization failures when `window` is not settled at module eval time |
| `useId()` for component IDs | `Math.random()` + `useState` | `useId` is SSR-stable, Concurrent-Mode-safe, and zero-collision |
| CSS via separate file | CSS-in-JS / style injection | Separate file works in all bundler/platform configurations |
