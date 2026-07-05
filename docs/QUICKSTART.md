# Quickstart — Building a Government Website with GPS USWDS React on Salesforce Experience Cloud

This guide covers deploying this library to a Salesforce Experience Cloud site using the native React developer experience. No LWC bridge or IIFE bundle is required.

---

## What This Library Is

This monorepo ships two design system packages for Salesforce Experience Cloud:

- **`@sfgps-ds/react-uswds`** — 54 pre-built U.S. Web Design System (USWDS) components (buttons, forms, navigation, alerts, tables, and more). The companion `@gov-ido/gov-components` package adds 8 government-specific components (GovBanner, CookieBanner, PasswordInput, SubdomainLanguageSelector, YouTubeEmbed, IntakeFlyout, ExternalLinkModal, PrefillNotice). Both packages include full `react-i18next` internationalization support.

- **`@sfgps-ds/react-ontario`** — Ontario Government Design System (ODS) components for Canadian government sites. Wraps `@ongov/ontario-design-system-component-library-react` Stencil web components with the same UIBundle deploy model as USWDS.

Both packages look and behave like their respective official design systems out of the box. Deploy them directly to Salesforce Experience Cloud using the [Salesforce Multi-Framework developer guide](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-reactdev-overview.html).

---

## Prerequisites

| Requirement | Notes |
|---|---|
| Salesforce org with Experience Cloud | Developer Edition, scratch org, or sandbox with Digital Experiences enabled |
| sf CLI v2 | `npm install -g @salesforce/cli` |
| Node.js 18 or later | `node --version` to check |
| Git | To clone this repo |

---

## Local Development (No Org Required)

You can build and test components locally without a Salesforce org. The Vite fixture app imports directly from source and mocks all Salesforce APIs.

```sh
npm ci
npm run dev
```

Open `http://localhost:4173` in your browser. The fixture app renders every USWDS component with mock data. Hot module reload is enabled — edit any file in `packages/react-uswds/src/` and the browser updates instantly. Ontario Design System components are visible at `/ontario/*` routes.

The fixture app:
- Resolves `@sfgps-ds/react-uswds` directly from `packages/react-uswds/src/index.ts` (no build step needed)
- Resolves `@sfgps-ds/react-ontario` directly from `packages/react-ontario/src/index.ts` (no build step needed)
- Replaces `@salesforce/agentforce-conversation-client` with a test stub
- Uses `MockGateway` for all data — no Apex calls, no wire adapters

To run the full E2E suite against the fixture:
```sh
npm run e2e
```

---

## Part 1 — One-Time Setup

### Step 1 — Get a Salesforce org

> **Skip this step** if you already have a Salesforce org with Dev Hub enabled and the sf CLI authenticated.

You need a Salesforce org to deploy to. A free Developer Edition org is the easiest starting point.

1. Go to https://developer.salesforce.com/signup and create an account
2. Log in at https://login.salesforce.com → gear icon → **Setup**
3. In Quick Find, type `Dev Hub` → toggle **Enable Dev Hub** ON → Save

> **Already have a sandbox or production org?** Ask your admin to enable Dev Hub and UIBundle support.

### Step 2 — Install tools

```sh
# Node.js 18+ required
node --version

# Salesforce CLI
npm install -g @salesforce/cli
sf --version    # should print @salesforce/cli/2.x.x or higher
```

### Step 3 — Authenticate and create a scratch org

```sh
sf org login web --set-default-dev-hub --alias my-devhub
sf org list    # verify org is listed with (D) for Dev Hub

sf org create scratch \
  --definition-file config/project-scratch-def.json \
  --alias uswds-dev \
  --duration-days 30 \
  --set-default
```

The scratch org definition enables `UIBundleSettings.webAppOptIn`. Creation takes 1–3 minutes.

> **Scratch org limits:** Developer Edition orgs allow up to 5 active scratch orgs.
> Delete finished ones with: `sf org delete scratch --target-org uswds-dev --no-prompt`

### Step 4 — Clone the repo and install dependencies

```sh
git clone https://github.com/SFDC-Assets/gps-design-systems-react.git
cd gps-design-systems-react
npm install
```

### Step 5 — Build the library

```sh
npm run build    # compiles src/ → dist/ (ESM + CJS)
```

### Step 6 — Deploy to your org

```sh
sf org login web --alias my-org
sf project deploy start --source-dir packages/react-uswds --target-org my-org
```

See the [Salesforce Multi-Framework developer guide](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-reactdev-overview.html) for enabling React components on your Experience Cloud site.

### Common setup errors

| Error | Cause | Fix |
|---|---|---|
| `You do not have access to the [ScratchOrgInfo] object` | CLI not authenticated to Dev Hub, or Dev Hub not enabled | Re-authenticate; verify Dev Hub is ON in Setup |
| `sf org create scratch` times out | Network issue or Salesforce service degradation | Check https://status.salesforce.com; wait and retry |
| `sf project deploy start` fails with `DUPLICATE_VALUE` | Metadata already exists from a previous deploy | Add `--ignore-conflicts` to the deploy command |
| `UiBundleNotFoundError` during deploy | Source directory path is wrong | Ensure path is `packages/react-uswds` |

---

## Part 2 — Your First React Component

Import and use components directly in your React files:

```tsx
import { SfGpsDsUsGovProvider, Banner, Alert, Card, CardGroup, Button } from "@sfgps-ds/react-uswds";
import "@sfgps-ds/react-uswds/dist/styles.css";

export default function MyInfoPage() {
  return (
    <SfGpsDsUsGovProvider assetsBasePath="/assets">
      <Banner type="gov" />
      <Alert variant="info" heading="Voter registration is open">
        <p>Register by <strong>November 4</strong> to vote in the upcoming election.</p>
      </Alert>
      <CardGroup>
        <Card
          header="Register to vote"
          body="<p>Find your state's registration deadline and requirements.</p>"
          footer={<Button label="Get started" variant="primary" href="/register" />}
        />
        <Card
          header="Find your polling place"
          body="<p>Enter your address to locate your nearest polling location.</p>"
          footer={<Button label="Find location" variant="primary" href="/polling" />}
        />
      </CardGroup>
    </SfGpsDsUsGovProvider>
  );
}
```

---

## Part 2b — Internationalization

Both packages ship English strings by default. To supply translations, wrap your tree with the providers and pass a `resources` object:

```tsx
import {
  SfGpsDsUsGovProvider,
  UswdsI18nProvider,
} from "@sfgps-ds/react-uswds";
import { GovI18nProvider } from "@gov-ido/gov-components";
import frUswds from "./locales/fr/react-uswds.json";
import frGov from "./locales/fr/gov-components.json";

const locale = new URLSearchParams(window.location.search).get("locale") ?? "en";

export default function Root({ children }) {
  return (
    <SfGpsDsUsGovProvider assetsBasePath="/assets" userLocale={locale}>
      <UswdsI18nProvider resources={{ fr: frUswds }}>
        <GovI18nProvider locale={locale} resources={{ fr: frGov }}>
          {children}
        </GovI18nProvider>
      </UswdsI18nProvider>
    </SfGpsDsUsGovProvider>
  );
}
```

The `userLocale` prop on `SfGpsDsUsGovProvider` is an IETF BCP-47 string (e.g. `'en-US'`, `'fr'`). Both providers strip the subtag before calling `i18n.changeLanguage`, so `'en-US'` resolves to the `'en'` bundle.

Consumer props always override translated strings — no breaking change when you add a `closeAriaLabel` prop to a component that previously required one.

See `packages/react-uswds/src/locales/en.json` and `packages/gov-components/src/locales/en.json` for the full list of translatable keys.

---

## Part 2c — Ontario Design System

`@sfgps-ds/react-ontario` wraps Ontario Government Design System (ODS) Stencil web components as standard React components. Use it for Canadian government sites deployed to Salesforce Experience Cloud.

### Install

```sh
npm install @sfgps-ds/react-ontario @ongov/ontario-design-system-component-library-react dompurify
```

> **React 19 required.** The Ontario peer dependency requires React 19. If you are using `@sfgps-ds/react-uswds` in the same project (which requires React >=18), pin React to 19 to satisfy both.

### CSS

```tsx
import "@sfgps-ds/react-ontario/dist/styles.css";
```

This single import includes `ontario-theme.min.css` (brand tokens, Raleway Modified / Open Sans fonts, `#0066CC` primary blue, `#009ADB` focus ring) plus component-level styles. No separate token file is needed.

### OntarioProvider

Every Ontario component tree must be wrapped with `<OntarioProvider>`. This calls Stencil's `setAssetPath` so fonts and icons resolve correctly.

```tsx
import { OntarioProvider } from "@sfgps-ds/react-ontario";
import "@sfgps-ds/react-ontario/dist/styles.css";

export default function Root({ children }) {
  return (
    <OntarioProvider assetsBasePath="/assets/ontario">
      {children}
    </OntarioProvider>
  );
}
```

On Salesforce Experience Cloud, pass the Static Resource URL for the Ontario assets bundle as `assetsBasePath`:

```tsx
import { OntarioProvider } from "@sfgps-ds/react-ontario";
// Salesforce static resource URL — set at deploy time
const assetsBasePath = "/resource/OntarioAssets";

export default function Root({ children }) {
  return (
    <OntarioProvider assetsBasePath={assetsBasePath}>
      {children}
    </OntarioProvider>
  );
}
```

### Minimal working example

```tsx
import {
  OntarioProvider,
  OntarioHeader,
  OntarioButton,
  OntarioPageAlert,
} from "@sfgps-ds/react-ontario";
import "@sfgps-ds/react-ontario/dist/styles.css";

export default function MyOntarioPage() {
  return (
    <OntarioProvider assetsBasePath="/assets/ontario">
      <OntarioHeader
        applicationHeaderType="application"
        applicationName="My Service"
      />
      <main>
        <OntarioPageAlert
          heading="Registration is open"
          body="<p>Submit your application before <strong>July 31</strong>.</p>"
          alertType="informational"
        />
        <OntarioButton label="Get started" type="primary" />
      </main>
    </OntarioProvider>
  );
}
```

Ontario components are Stencil custom elements (e.g. `<ontario-button>`) rendered through React wrappers (e.g. `<OntarioButton>`). The wrappers handle event bridging and SSR compatibility; always import from `@sfgps-ds/react-ontario`, not from the underlying `@ongov/...` package directly.

### Accessibility

ODS components pass axe-core with a small set of rules disabled (shadow DOM label and list association rules). These are upstream ODS limitations, not bugs in this package — the components are conformant to WCAG 2.1 AA at the rendered HTML level.

---

## Part 3 — Component Reference Cheat Sheet

Every component is available via `usGovReact` after the bundle loads. This table shows the most common ones with their key props. Full prop documentation is in `AGENT_GUIDE.md`.

### Layout and Shell

```js
var { Banner, Header, Footer, Nav, Skipnav, SiteAlert } = usGovReact;

React.createElement(Banner, { type: 'gov' })      // "Official US government" trust bar

React.createElement(Header, {
  siteName:  'Agency Name',
  logo:      { src: '/img/logo.png', alt: 'Agency logo' }
})

React.createElement(Nav, {
  items: [
    { label: 'Home',     href: '/'        },
    { label: 'Services', href: '/services',
      children: [
        { label: 'Apply',  href: '/apply'  },
        { label: 'Status', href: '/status' }
      ]
    }
  ]
})

React.createElement(SiteAlert, {
  type:        'warning',
  heading:     'Site maintenance tonight 10 PM–midnight',
  dismissible: true
})
```

### Alerts

```js
var { Alert } = usGovReact;

// variant options: 'info' | 'warning' | 'error' | 'success' | 'emergency'
React.createElement(Alert, {
  variant: 'error',
  heading: 'Your session has expired',
  body:    '<p>Please <a href="/login">sign in</a> again.</p>'
})
```

The `body` prop accepts a safe HTML string. Script tags are automatically stripped.

### Cards

```js
var { Card, CardGroup } = usGovReact;

React.createElement(CardGroup, null,
  React.createElement(Card, {
    header: 'Card title',
    body:   '<p>Card body text.</p>',
    media:  { src: '/img/photo.jpg', alt: 'Descriptive alt text' },
    footer: React.createElement(Button, { label: 'Learn more', href: '/detail' })
  })
)
```

### Forms

All form components are **controlled** — you manage the value in state and pass it back in:

```js
var { Input, Select, Checkbox, Textarea, Button } = usGovReact;

// Text input
React.createElement(Input, {
  label:    'Full legal name',
  fieldName: 'fullName',
  value:    fullName,               // your state variable
  required: true,
  onChange: function(val) { setFullName(val); }  // update your state
})

// Dropdown
React.createElement(Select, {
  label:    'State',
  fieldName: 'state',
  options:  [
    { value: 'ca', label: 'California' },
    { value: 'tx', label: 'Texas'      }
  ],
  value:    selectedState,
  onChange: function(val) { setSelectedState(val); }
})

// Checkbox
React.createElement(Checkbox, {
  label:    'I agree to the terms',
  fieldName: 'agree',
  checked:  agreed,
  onChange: function(checked) { setAgreed(checked); }
})
```

### Table

```js
var { Table } = usGovReact;

React.createElement(Table, {
  caption: 'Program list',
  columns: [
    { key: 'name',   label: 'Program'  },
    { key: 'status', label: 'Status'   },
    { key: 'date',   label: 'Due Date' }
  ],
  rows:     programRows,   // array of plain objects matching column keys
  sortable: true
})
```

### Modal

```js
var { Modal, Button } = usGovReact;

// isOpen is a state variable you control
React.createElement(Modal, {
  isOpen:      isOpen,
  heading:     'Confirm submission',
  description: 'Are you sure you want to submit this request?',
  onClose:     function() { setIsOpen(false); },
  footer: React.createElement(Button, {
    label:   'Yes, submit',
    variant: 'primary',
    onClick: function() { handleSubmit(); setIsOpen(false); }
  })
})
```

### Multi-Step Wizard

```js
var { StepIndicator, Button, ButtonGroup } = usGovReact;

// currentStep is a number (1-based) in your state
React.createElement(StepIndicator, {
  steps:       ['Research', 'Agency', 'Draft', 'Review'],
  currentStep: currentStep
})

React.createElement(ButtonGroup, null,
  currentStep > 1
    ? React.createElement(Button, {
        label: 'Back', variant: 'outline',
        onClick: function() { setCurrentStep(currentStep - 1); }
      })
    : null,
  React.createElement(Button, {
    label: currentStep < 4 ? 'Next' : 'Submit',
    variant: 'primary',
    onClick: function() {
      if (currentStep < 4) setCurrentStep(currentStep + 1);
      else handleFinalSubmit();
    }
  })
)
```

---

## Part 4 — Managing State

React's `useState` lets your components remember values between re-renders:

```tsx
import { useState } from "react";
import { Input, Button } from "@sfgps-ds/react-uswds";

export default function MyForm() {
  const [name,  setName]  = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <Input
        label="Your name"
        fieldName="name"
        value={name}
        onChange={setName}
      />
      <Button label="Save" variant="primary" onClick={() => setSaved(true)} />
      {saved && <p>Saved: {name}</p>}
    </div>
  );
}
```

**State vs props:**
- **State** (`useState`) — values that change inside the component (user input, open/closed, current step)
- **Props** — values passed in from a parent component (record data, configuration)

---

## Part 5 — Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Missing `SfGpsDsUsGovProvider` wrapper | Icons and assets fail to load; `assetsBasePath` is empty string | Wrap your page root with `<SfGpsDsUsGovProvider assetsBasePath="...">` |
| Missing `OntarioProvider` wrapper | Stencil fonts/icons fail to load; `assetsBasePath` is empty | Wrap with `<OntarioProvider assetsBasePath={...}>` |
| Importing from `@sfgps-ds/react-uswds` without the CSS | Components render unstyled | Add `import "@sfgps-ds/react-uswds/dist/styles.css"` and load `uswds.min.css` |
| Importing from `@sfgps-ds/react-ontario` without the CSS | ODS components render unstyled, fonts missing | Add `import "@sfgps-ds/react-ontario/dist/styles.css"` |
| Passing raw Salesforce wire proxy objects as props | Component renders empty or throws | Serialize to plain objects before passing to USWDS components |
| Using `body` prop with raw user input | XSS risk | Use only admin-authored content in `body` props; DOMPurify strips scripts but injection risk remains with dynamic user content |
| React version below 19 with `@sfgps-ds/react-ontario` | Peer dependency error during install; runtime crashes | Pin React to 19; both USWDS (>=18) and Ontario (19) are satisfied by React 19 |

---

## Part 6 — Deployment Checklist

Before going live:

- [ ] `npm run build` succeeds with no errors
- [ ] `packages/react-uswds` metadata deployed to target org (`sf project deploy start`)
- [ ] USWDS CSS loaded on every page (via site Head Markup or your app's CSS import)
- [ ] `body` props on Alert, Card, SiteAlert, ProseBlock, SummaryBox use only admin-authored content — never raw user input
- [ ] **Ontario only:** `packages/react-ontario` metadata deployed to target org (`sf project deploy start --source-dir packages/react-ontario`)
- [ ] **Ontario only:** Ontario assets Static Resource uploaded and `OntarioProvider assetsBasePath` points to the correct `/resource/...` URL
- [ ] **Ontario only:** Ontario CSS loaded on every ODS page (`import "@sfgps-ds/react-ontario/dist/styles.css"` or equivalent Head Markup entry)
- [ ] Experience Cloud site is published (not just saved)

---

## Next Steps

- **[AGENT_GUIDE.md](./AGENT_GUIDE.md)** — full prop reference for all 54 components
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — component tier model, CSS architecture, design decisions
- **[SECURITY.md](./SECURITY.md)** — HTML sanitization policy, XSS prevention

---

*Provided by Salesforce Shannon Schupbach. Not supported by Salesforce; supplied as-is as a starting point.*
*Licensed under Apache 2.0 — see [LICENSE](./LICENSE).*
