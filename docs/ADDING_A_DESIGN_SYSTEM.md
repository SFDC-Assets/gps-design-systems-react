# Adding a Design System to the Monorepo

This document describes the end-to-end process for adding a new design system React package to this monorepo. It is grounded in the experience of adding `@sfgps-ds/react-ontario` (Ontario Government Design System) alongside the existing `@sfgps-ds/react-uswds` package.

Follow this guide when you want to make a third-party component library — whether built on Stencil, Lit, or pure React — available as a first-class, Salesforce-deployable design system package.

---

## Orientation: what "adding a design system" means here

The monorepo has three layers:

| Layer | Package | Responsibility |
|---|---|---|
| Platform infrastructure | `@sfgps-ds/react-bridge` | Gateway, config, wizard, pub/sub — design-system-agnostic |
| Design system | `@sfgps-ds/react-uswds`, `@sfgps-ds/react-ontario`, … | Components, provider, security wrappers |
| Showcase / deploy target | `showcase/` UIBundle | Demonstrates all packages on Salesforce Experience Cloud |

A new design system package sits entirely in the middle layer. It never imports from `react-bridge` (that would invert the dependency) and `react-bridge` never imports from it (ESLint rule PB-1 enforces this).

---

## Phase 1 — Evaluate the upstream library

Before writing any code, answer these questions about the upstream component library:

**1. What is the component model?**
- Pure React → thin wrapper or direct re-export; no special setup needed
- Stencil web components → need `setAssetPath` called before components render; need shadow DOM awareness for testing
- Lit web components → similar to Stencil; check custom element registration timing
- CSS-only / class-based → usually just a React wrapper that applies class names

**2. What are the React version requirements?**
Check the upstream `peerDependencies`. If it requires React 19 and your monorepo currently uses React 18, you need a React upgrade before the package can be installed. Plan that as a separate step — do not do it mid-scaffold.

**3. Which props accept URLs?**
Any prop that accepts a `href`-like value needs to pass through `sanitizeHref()` in the wrapper. Audit the TypeScript prop types for `string` fields whose names contain `href`, `url`, `link`, or `src`. Mark these before writing the first wrapper.

**4. Which props accept HTML strings?**
Any prop that will render raw HTML via `dangerouslySetInnerHTML` needs `safeHtml()`. Look for props named `content`, `body`, `html`, or `description` that the library renders as innerHTML.

**5. How are static assets served?**
Fonts, icons, and images loaded by the upstream library need to be accessible at runtime. Determine:
- What the base path mechanism is (Stencil: `setAssetPath`; others: CSS custom property or import path)
- Whether assets ship in the npm package or need to be copied at build time
- What the Salesforce Static Resource strategy is (zip of assets, or is CSS self-contained)

---

## Phase 2 — Scaffold the package

Create `packages/<name>/` with this minimum file set:

```
packages/react-ontario/
  package.json          # name, version, exports, scripts, peerDependencies
  tsconfig.json         # extends root tsconfig; includes src/**
  tsup.config.ts        # entry: src/index.ts; format: esm+cjs; dts: true; externalize peers
  vitest.config.ts      # environment: jsdom; setupFiles: vitest.setup.ts
  vitest.setup.ts       # import @testing-library/jest-dom; extend vitest-axe matchers
  src/
    index.ts            # barrel export for all public symbols
    context/
      OntarioContext.tsx  # Provider + useOntario hook
    utils/
      safeHtml.ts         # copy from react-uswds (or re-export if extracted to shared)
      sanitizeHref.ts     # copy from react-uswds
    components/
      <ComponentName>/
        <ComponentName>.tsx
        index.ts
```

### `package.json` key fields

```json
{
  "name": "@sfgps-ds/react-ontario",
  "version": "0.1.0",
  "license": "Apache-2.0",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    },
    "./dist/styles.css": "./dist/styles.css"
  },
  "sideEffects": false,
  "files": ["dist"],
  "scripts": {
    "build": "tsup && cp node_modules/@ongov/ontario-design-system-component-library-react/styles/css/compiled/ontario-theme.min.css dist/styles.css",
    "test": "vitest run",
    "test:coverage": "vitest run --coverage"
  },
  "peerDependencies": {
    "@ongov/ontario-design-system-component-library-react": "^8.1.0",
    "dompurify": ">=3 <4",
    "react": "^19",
    "react-dom": "^19"
  }
}
```

The CSS copy step in `build` is specific to Stencil packages that ship a compiled theme. Adjust the source path to match where the upstream CSS lives.

### `tsup.config.ts`

Externalize all peer dependencies so they are not bundled:

```ts
import { defineConfig } from 'tsup';
export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  external: ['react', 'react-dom', 'dompurify', '@ongov/ontario-design-system-component-library-react'],
  sourcemap: true,
  clean: true,
});
```

### Register the workspace

After creating `package.json`, run `npm install` from the monorepo root to register the new workspace in `node_modules`. If you skip this, TypeScript and the local Vite dev server will not resolve the package.

---

## Phase 3 — Write the Provider

The Provider is the only component in the package that contains original logic. Everything else is a wrapper. Write it first — it unblocks all component work.

The Provider has two responsibilities:
1. Call the upstream library's initialization function (e.g., `setAssetPath`) when the tree mounts
2. Provide shared context values (language, assetsBasePath) to all wrappers via `useContext`

**Critical rule:** call any platform initialization function inside `useEffect`, not at module evaluation time. The LWS proxy membrane on Salesforce Experience Cloud is not stable until after the React tree mounts. Module-level calls can receive stale proxy targets or throw.

```tsx
export function OntarioProvider({ language = 'en', assetsBasePath = '', children }) {
  useEffect(() => {
    if (assetsBasePath) {
      import('@ongov/ontario-design-system-component-library-react')
        .then(({ setAssetPath }) => setAssetPath(assetsBasePath))
        .catch(() => {});  // non-fatal in headless/test environments
    }
  }, [assetsBasePath]);

  return (
    <OntarioContext.Provider value={{ language, assetsBasePath }}>
      {children}
    </OntarioContext.Provider>
  );
}
```

The dynamic `import()` inside `useEffect` (rather than a top-level import + call) is deliberate: it defers the side effect past module evaluation, which is the same reason `safeHtml.ts` initializes DOMPurify lazily.

---

## Phase 4 — Write component wrappers

Two patterns cover every case:

### Pattern A — Direct re-export (no URL or HTML props)

Use when the component accepts no `href`-like or HTML-content props:

```ts
export { OntarioTable } from '@ongov/ontario-design-system-component-library-react';
export type { } from '@ongov/ontario-design-system-component-library-react';
```

### Pattern B — Security wrapper (has URL or HTML props)

Use when the component accepts `href`-like or HTML-content props:

```tsx
import { OntarioButton as _OntarioButton } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioButtonProps = ComponentProps<typeof _OntarioButton>;

export function OntarioButton(props: OntarioButtonProps) {
  const safeProps = props.htmlHref
    ? { ...props, htmlHref: sanitizeHref(props.htmlHref) }
    : props;
  return <_OntarioButton {...safeProps} />;
}
```

### Pattern C — JSON prop sanitization with useMemo

Use when the component receives a JSON string or array prop that itself contains href or HTML values (common in Stencil components that accept data arrays):

```tsx
export function OntarioAccordion(props: OntarioAccordionProps) {
  const { language: contextLanguage } = useOntario();
  const language = props.language ?? contextLanguage;

  const accordionData = useMemo(() => {
    const raw = props.accordionData;
    if (raw === undefined) return raw;
    if (typeof raw === 'string') {
      try {
        const parsed = JSON.parse(raw);
        return JSON.stringify(sanitizeData(parsed));
      } catch {
        return raw;  // leave unparseable strings unchanged
      }
    }
    if (Array.isArray(raw)) return sanitizeData(raw);
    return raw;
  }, [props.accordionData]);  // keyed on the specific prop, not the full props object

  return <_OntarioAccordion {...props} language={language} accordionData={accordionData} />;
}
```

Key decisions in this pattern:
- `useMemo` is keyed on `props.accordionData`, not `props` — the `props` object reference changes on every parent render, which would defeat memoization
- The IIFE pattern (`const x = (() => { ... })()`) that appeared in early versions of these wrappers was replaced with `useMemo` during TDD remediation; the IIFE runs on every render

### Checklist for each component

1. Check the TypeScript prop types for `string` fields that accept URLs → apply `sanitizeHref`
2. Check for props that render HTML via `dangerouslySetInnerHTML` → apply `safeHtml`
3. Check for array/object props that may contain nested URLs or HTML → apply Pattern C
4. Wrap any sanitization in `useMemo` keyed on the specific prop value
5. Thread language from `useOntario()` context so components respect the app-level locale
6. Export from `src/index.ts`

---

## Phase 5 — Build the showcase

The showcase is a Vite React SPA deployed as a UIBundle to Salesforce Experience Cloud. It serves two purposes: visual verification during development, and the live target for Playwright E2E tests.

### Add routes

In the showcase router (`App.tsx` or `routes.tsx`), add a lazy route for each new component page:

```tsx
const OntarioButtonPage = lazy(() => import('./pages/ontario/OntarioButtonPage'));
// ...
<Route path="/ontario/button" element={<OntarioButtonPage />} />
```

### Add pages

Each page follows a minimal pattern: page heading + showcase of the component's key states. Pages should exercise enough variation that Playwright can verify behavior without needing to trigger complex user interactions.

**Critical:** Do not wrap the page content in `<main>`. The Shell already renders `<main id="main-content">` via `<Outlet />`. Adding a second `<main>` causes axe `landmark-no-duplicate-main`, `landmark-main-is-top-level`, and `landmark-unique` violations on every page. Use `<div>` as the page root.

```tsx
export default function OntarioButtonPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Button</h1>
      <OntarioButton label="Primary" type="primary" />
      <OntarioButton label="Secondary" type="secondary" />
    </div>
  );
}
```

### Wrap the showcase root with the Provider

In the showcase entry (`main.tsx`), wrap the React tree with the new Provider before any components render:

```tsx
import { OntarioProvider } from '@sfgps-ds/react-ontario';
import '@sfgps-ds/react-ontario/dist/styles.css';

// Inside the router / app root:
<OntarioProvider assetsBasePath={import.meta.env.BASE_URL + 'ontario-assets'}>
  {/* routes */}
</OntarioProvider>
```

### Deploy

```bash
sf project deploy start --source-dir showcase --target-org <alias>
sf org open --target-org <alias>
```

---

## Phase 6 — Write Playwright tests

Tests live in `e2e/tests/showcase/<design-system>/`. Each component gets its own spec file. The suite runs against the local Vite dev server — no Salesforce org required.

### Configure the Playwright project

In `playwright.showcase.config.ts`, add a project entry:

```ts
{
  name: 'ontario-showcase-chromium',
  testMatch: '**/showcase/ontario/**/*.spec.ts',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4173' },
},
{
  name: 'ontario-showcase-firefox',
  testMatch: '**/showcase/ontario/**/*.spec.ts',
  use: { ...devices['Desktop Firefox'], baseURL: 'http://localhost:4173' },
},
// Optional: live Experience Cloud org (env-gated)
...(process.env.ONTARIO_LIVE_URL ? [{
  name: 'ontario-live-chromium',
  testMatch: '**/showcase/ontario/live/**/*.spec.ts',
  use: { ...devices['Desktop Chrome'], baseURL: process.env.ONTARIO_LIVE_URL },
}] : []),
```

### Baseline spec pattern

Every component spec starts with this four-test baseline:

```ts
test('renders <ontario-*> custom element', async ({ page }) => {
  await expect(page.locator('ontario-button').first()).toBeVisible();
});

test('page heading identifies the component', async ({ page }) => {
  await expect(page.locator('h1')).toContainText('Button');
});

test('ontario-button is hydrated by Stencil', async ({ page }) => {
  await expect(page.locator('ontario-button').first()).toHaveClass(/hydrated/);
});

test('axe: zero violations', async ({ page, checkA11y }) => {
  await checkA11y();
});
```

For components that are hidden by default (loaded but not visually rendered until a trigger fires — e.g., `BackToTop`, `LoadingIndicator`, `SearchBox`), use `toBeAttached()` instead of `toBeVisible()`.

### axe and Stencil shadow DOM

Stencil components render labels, headings, and list structure inside shadow DOM. axe-core runs in the light DOM and cannot pierce shadow boundaries, so it reports false-positive violations for label/input associations and list structure. Suppress these with `disableRules`:

```ts
// Label in shadow DOM — Stencil renders <label> in shadow, <input> in light DOM
await checkA11y({ disableRules: ['label'] });

// List structure in shadow DOM — Stencil <ul><slot/></ul> pattern
await checkA11y({ disableRules: ['list', 'listitem'] });

// Upstream ODS role issue — role="group" on <li> (ARIA spec violation in ODS itself)
await checkA11y({ disableRules: ['aria-allowed-role'] });
```

Always document why a rule is disabled with a comment. Each suppression is an upstream issue to monitor, not a permanent fixture.

### Track A — Brand token compliance

Create a single `brand-tokens.spec.ts` that validates computed CSS against ODS brand values. Verify:
- Body font family (`Raleway Modified` or `Open Sans`)
- Heading font family (`Raleway Modified`)
- Base font size (16px)
- Body background (#ffffff / rgb(255,255,255))
- Link color (#0066CC / rgb(0,102,204))
- Focus ring color (contains `009adb`)

Use `document.fonts.ready` before `document.fonts.check()` — font loading is asynchronous and checking before the promise resolves returns false even for loaded fonts.

### Track B — Live Experience Cloud integration

Create a `live/` subdirectory for specs that require a deployed org. Gate them with an environment variable:

```ts
const baseURL = test.info().project.use.baseURL ?? '';
const isLive = !baseURL.includes('127.0.0.1') && !baseURL.includes('localhost');
test.skip(!isLive, 'Only meaningful on a deployed Experience Cloud org');
```

Live specs verify: `SFDC_ENV` injection, `OntarioProvider` receiving `assetsBasePath` from the platform, and absence of LWS proxy errors.

### Track C — Behavioral coverage

Beyond the baseline four tests, add behavioral tests for each component's meaningful interactions:
- Components with expandable state (Accordion, HintExpander): verify toggle
- Components with navigation (StepIndicator, TaskList): verify structural counts
- Components with shadow DOM content (Table, Header, Footer): read via `shadowRoot.textContent`
- Interaction tests for form components (Checkboxes, RadioButtons): use `click({ force: true })` to bypass label intercept on checkboxes; for radio, click the label and verify hydration rather than asserting `toBeChecked()` (Stencil manages selection state internally)

---

## Phase 7 — Fix test failures

Running the suite for the first time will surface issues. The common categories and their fixes:

### Double `<main>` violations

**Symptom:** axe `landmark-no-duplicate-main`, `landmark-main-is-top-level`, `landmark-unique` on every page.

**Cause:** Showcase pages wrap content in `<main id="main-content">` but the Shell already renders one.

**Fix:** Replace `<main id="main-content" ...>` with `<div ...>` in all page components. Use a bulk sed command to do this in one step rather than editing 33 files by hand:

```bash
find showcase -name "*.tsx" -path "*/pages/ontario/*" \
  -exec sed -i '' 's|<main id="main-content"[^>]*>|<div style={{ padding: '\''24px'\'' }}>|g; s|</main>|</div>|g' {} +
```

### Components with prop API mismatches

**Symptom:** Empty headings, missing content, or axe `empty-heading` violations.

**Cause:** The showcase page used a prop name that doesn't exist on the component. Check the upstream TypeScript types.

**Example:** `OntarioTaskList` does not have a `taskGroups` prop; the correct API is `label` + `<OntarioTask>` children. `OntarioTask` requires `task-id` (kebab-case for Stencil attributes) and `heading-level` to avoid heading order violations.

**Fix:** Read the component's TypeScript prop types directly from `node_modules/@ongov/ontario-design-system-component-library-react/dist/types/` before writing the showcase page.

### Hidden-by-default components

**Symptom:** `expect(locator).toBeVisible()` times out for components like `BackToTop`, `LoadingIndicator`, `SearchBox`.

**Cause:** These components render with `visibility: hidden` or zero bounding box in their default/idle state.

**Fix:** Use `toBeAttached()` instead of `toBeVisible()`. Add a comment explaining why:

```ts
// ontario-search-box renders hidden when outside ontario-header context.
await expect(page.locator('ontario-search-box').first()).toBeAttached();
```

### Components that require boolean props to render

**Symptom:** A prop that accepts a URL is set, but the associated element doesn't appear.

**Example:** `OntarioStepIndicator` requires both `backButtonUrl` and `showBackButton={true}`. Setting only the URL is insufficient; Stencil checks the boolean first.

**Fix:** Read the component's Stencil source or README to identify companion boolean guards.

### axe timing: `page-has-heading-one`

**Symptom:** axe fires `page-has-heading-one` on some runs but not others.

**Cause:** React.lazy routes — `<main id="main-content">` appears in the DOM before the lazy-loaded route chunk renders its `<h1>`. axe scans before the `h1` exists.

**Fix:** In the test fixture, wait for `main#main-content h1` before scanning, with a fallback to `main#main-content` for components that are genuinely headingless:

```ts
await page.waitForSelector('main#main-content h1', { timeout: 8000 })
  .catch(() => page.waitForSelector('main#main-content', { timeout: 2000 }).catch(() => {}));
```

---

## Phase 8 — TDD remediation of code review findings

After the component suite is passing, run a code review focused on React correctness and Salesforce LWS architecture. Address findings in test-first order: write a test that fails on the broken behavior, apply the fix, confirm the test passes.

### Critical: `useEffect` missing dependency arrays

**Symptom:** `useEffect` hooks that attach `window` event listeners have no dependency array. Every render re-registers the listeners, accumulating handlers.

**How to detect:** Write a test that triggers unrelated re-renders while the component is in its active state, then verifies the callback is called exactly once:

```ts
test('Escape calls onOpenChange exactly once after unrelated re-renders', async () => {
  // Place the re-render trigger INSIDE the component so it doesn't
  // accidentally trigger the click-outside handler
  function Wrapper() {
    const [count, setCount] = useState(0);
    return (
      <Popover trigger={<button>Open</button>} onOpenChange={onOpenChange}>
        <button onClick={() => setCount(n => n + 1)}>Re-render</button>
      </Popover>
    );
  }
  // Open → re-render three times → press Escape → assert called once
});
```

**Fix:** Add `[dep]` arrays to all `useEffect` hooks that register event listeners.

### Major: expensive computations without `useMemo`

**Symptom:** Locale-aware computations (e.g., creating 12 `Intl.DateTimeFormat` instances to build a month name array) run on every render, including every keystroke.

**How to detect:** Replace `globalThis.Intl.DateTimeFormat` with a spy class that counts constructor calls. Mount the component, wait for the initial render to populate the memo, then trigger a re-render with an unrelated prop change and assert the constructor count is 0:

```ts
class SpyDTF extends OriginalDTF {
  constructor(...args) {
    constructorCallCount++;
    super(...args);
  }
}
globalThis.Intl = { ...Intl, DateTimeFormat: SpyDTF };
// mount, clear count, re-render, assert count === 0
```

**Fix:** Wrap expensive derivations in `useMemo` with the locale or governing state value as the dependency:

```ts
const localeMonthNames = useMemo(
  () => Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(userLocale, { month: 'long' }).format(new Date(2000, i, 1))
  ),
  [userLocale]
);
```

### Medium: per-render filtering without `useMemo`

`filterOptions`, calendar grid generation (`buildWeeks`), and year/month cell arrays all belong in `useMemo`. For JSON sanitization in wrappers, the dep array must be the specific prop value, not the full `props` object:

```ts
// Wrong — props reference changes every render
const sanitized = useMemo(() => sanitize(props.menuItems), [props]);

// Correct — keyed on the actual value
const sanitized = useMemo(() => sanitize(props.menuItems), [props.menuItems]);
```

---

## Phase 9 — Update documentation

Update these files when the package is ready:

| File | What to add |
|---|---|
| `README.md` | Row in "What this is" table; quick-start snippet; dependency table entry; update test count |
| `AGENTS.md` | Package in repo structure tree; test command; PB-1 import ban; "Do" list entry; known issues |
| `docs/QUICKSTART.md` | New section with install, CSS, Provider, and working example |
| `docs/ARCHITECTURE.md` | Dependency model graph; package model graph; new section on the DS architecture |
| `packages/<name>/AGENTS.md` | New file: package summary, commands, component list, add-component checklist, security constraints, known issues |

---

## Checklist summary

Use this as a launch gate before declaring the package complete.

### Package scaffold
- [ ] `package.json` with correct `exports`, `peerDependencies`, build and test scripts
- [ ] `tsup.config.ts` externalizes all peer dependencies
- [ ] `vitest.config.ts` with jsdom environment and axe matchers
- [ ] Workspace registered (`npm install` at monorepo root)

### Provider
- [ ] `OntarioProvider` calls initialization inside `useEffect([dep])`, not at module eval
- [ ] Context exposes `language` and `assetsBasePath`
- [ ] `useOntario()` hook exported

### Components
- [ ] All 33+ components scaffolded
- [ ] `sanitizeHref` applied to all href-accepting props
- [ ] `safeHtml` applied to all HTML-content props
- [ ] All sanitization wrapped in `useMemo` keyed on the specific prop
- [ ] All `useEffect` hooks have correct dependency arrays
- [ ] All barrel exports in `src/index.ts`

### Showcase
- [ ] Lazy routes added for all components
- [ ] All pages use `<div>` root, not `<main>`
- [ ] Provider wraps showcase root
- [ ] CSS imported in showcase entry

### Playwright
- [ ] Playwright project configured for new showcase routes
- [ ] Baseline spec (renders, heading, hydrated, axe) for all components
- [ ] Brand token spec validates design tokens
- [ ] Live EC integration specs (env-gated)
- [ ] Behavioral/interaction tests for stateful components
- [ ] All tests green (axe suppressions documented with reason)

### Code quality
- [ ] No `useEffect` without dependency arrays
- [ ] No expensive computations outside `useMemo`
- [ ] No `JSON.parse(JSON.stringify(` in react-bridge (use `stripProxy()`)
- [ ] Unit tests pass with no new failures

### Documentation
- [ ] `README.md` updated
- [ ] `AGENTS.md` updated
- [ ] `docs/QUICKSTART.md` updated
- [ ] `docs/ARCHITECTURE.md` updated
- [ ] `packages/<name>/AGENTS.md` created

---

*For the Ontario implementation specifically, see `packages/react-ontario/AGENTS.md` and the Playwright specs under `e2e/tests/showcase/ontario/`.*
