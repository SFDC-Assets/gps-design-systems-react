# OntarioStepIndicator

## User Story

As a user completing a multi-step Ontario government process, I want to see which step I am on and navigate back to previous steps, so that I can track my progress and correct earlier answers if needed.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `currentStep` | `number` | No | — | 1-based index of the active step; required in step mode; omitting it renders "?" placeholder and emits a console warning |
| `numberOfSteps` | `number` | No | — | Total number of steps; required in step mode; omitting it renders "?" placeholder and emits a console warning |
| `percentageComplete` | `number` | No | — | When set, switches to **percentage mode** (`"X% complete"`); overrides step mode if both are provided (warns); `0` is a valid value |
| `heading` | `string` | No | — | Label for the current step |
| `showBackButton` | `boolean` | No | `true` | Whether to render the back button |
| `backButtonUrl` | `string` | No | — | URL for the back button; renders an `<a>` element; **sanitized via `sanitizeHref()`**; takes priority over `customOnClick` when both are set |
| `backButtonLabel` | `string` | No | — | Accessible label for the back button |
| `customOnClick` | `function` | No | — | Click handler for the back button when `backButtonUrl` is absent; renders a `<button>` element; **not forwarded when `backButtonUrl` is also set** |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `currentStep` through | `it("passes currentStep prop through")` |
| 3 | Passes `numberOfSteps` through | `it("passes numberOfSteps prop through")` |
| 4 | Passes `heading` through | `it("passes heading prop through")` |
| 5 | Passes `language` through | `it("passes language prop through")` |
| 6 | Displays `currentStep` value in the heading area | `it("renders current step number in heading")` |
| 7 | Displays `numberOfSteps` value in the heading area | `it("renders total steps count in heading")` |
| 8 | Renders back button when `showBackButton` is `true` | `it("renders back button when showBackButton is true")` |
| 9 | Does not render back button when `showBackButton` is `false` | `it("does not render back button when showBackButton is false")` |
| 10 | Renders `backButtonLabel` as accessible label on back button | `it("renders backButtonLabel on back button")` |
| 11 | Passes `percentageComplete` through | `it("passes percentageComplete prop through")` |
| 12 | Passes `customOnClick` through when `backButtonUrl` is not set | `it("passes customOnClick through when backButtonUrl is absent")` |
| 13 | Does NOT forward `customOnClick` when `backButtonUrl` is also set (`backButtonUrl` wins) | `it("does not forward customOnClick when backButtonUrl is also set")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `language='fr'` switches UI strings to French | `it("switches UI strings to French when language is fr")` |
| 2 | Omitting `currentStep` in step mode renders the component without crashing (wrapper forwards undefined; upstream handles "?" display) | `it("renders without crashing when currentStep is omitted")` |
| 3 | Omitting `numberOfSteps` in step mode renders the component without crashing (wrapper forwards undefined; upstream handles "?" display) | `it("renders without crashing when numberOfSteps is omitted")` |
| 4 | `percentageComplete=0` is forwarded as `0`, not dropped as falsy | `it("forwards percentageComplete=0 as zero, not undefined")` |
| 5 | When both `percentageComplete` and step props are provided, all are forwarded; component-level mode selection is not tested here | `it("forwards both percentageComplete and step props when both are provided")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `backButtonUrl` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes backButtonUrl — blocks javascript:")` |
| 2 | Sanitizes `backButtonUrl` — blocks `data:` | `it("sanitizes backButtonUrl — blocks data:")` |
| 3 | Allows `https:` `backButtonUrl` unchanged | `it("allows https backButtonUrl unchanged")` |
| 4 | Omits `backButtonUrl` when undefined | `it("handles undefined backButtonUrl safely")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Wrapper element has `role="region"` so the step indicator is a navigable landmark | `it("wrapper has role=region as a landmark")` |
| 3 | Current step segment has `aria-current="step"` | `it("current step segment has aria-current=step")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | Step mode — `currentStep` and `numberOfSteps` provided | `it("axe: no violations in step mode")` |
| 3 | Percentage mode — only `percentageComplete` provided | `it("axe: no violations in percentage mode")` |
| 4 | `percentageComplete=0` (zero value edge case) | `it("axe: no violations when percentageComplete is 0")` |
| 5 | `heading` prop set | `it("axe: no violations with heading set")` |
| 6 | `showBackButton=true` with `backButtonUrl` set (back renders as `<a>`) | `it("axe: no violations with back button as anchor")` |
| 7 | `showBackButton=true` with `customOnClick` set and no `backButtonUrl` (back renders as `<button>`) | `it("axe: no violations with back button as button element")` |
| 8 | `showBackButton=false` (back button hidden) | `it("axe: no violations when showBackButton is false")` |
| 9 | `backButtonLabel` set | `it("axe: no violations with backButtonLabel set")` |
| 10 | `language='fr'` | `it("axe: no violations when language is fr")` |
| 11 | Both `percentageComplete` and step props provided simultaneously | `it("axe: no violations when both percentageComplete and step props are set")` |
| 12 | `currentStep` omitted (step mode with missing step — renders "?" placeholder) | `it("axe: no violations when currentStep is omitted")` |
| 13 | `numberOfSteps` omitted (step mode with missing total — renders "?" placeholder) | `it("axe: no violations when numberOfSteps is omitted")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: `backButtonUrl` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
- **MODE-1**: The component has two display modes — step mode (`currentStep` + `numberOfSteps`) and percentage mode (`percentageComplete`). When `percentageComplete` is provided alongside step props, the upstream component selects percentage mode and emits a console warning; the wrapper forwards all props and does not suppress warnings.
- **BACK-1**: Back element renders as `<a>` when `backButtonUrl` is set, as `<button>` when only `customOnClick` is set. When both are provided the upstream prefers `<a>` and warns; the wrapper must not suppress `customOnClick` forwarding but must still sanitize `backButtonUrl`.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
