# OntarioBackToTop

## User Story

As a user who has scrolled to the bottom of a long Ontario government page, I want a visible "Back to top" button that returns me to the top of the page, so that I can navigate the page efficiently without manually scrolling.

## Domain Subcomponents

- **Language** — Controls the button's label text in English (`'en'`) or French (`'fr'`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language; controls the accessible label on the underlying `<button>` |

> **Note (upstream confirmed):** The web component renders a `<button>` element — not an `<a>` tag. There is no `href` prop. The default English `aria-label` produced by the upstream component is `"Scroll back to the top"`.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `language` prop through | `it("passes language prop through")` |
| 3 | Renders the default English label text when no language prop is provided | `it("renders the default English label text")` |
| 4 | Renders the French label text when language is 'fr' | `it("renders the French label text when language is fr")` |
| 5 | The underlying web component renders an interactive element (the wrapper forwards props; the web component itself renders a `<button>`, not an `<a>` — do not assert shadow DOM structure) | `it("wrapper renders an ontario-back-to-top web component element")` |
| 6 | The wrapper does not pass an href prop (no href prop exists on this component) | `it("does not forward an href prop to the web component")` |
| 7 | Default render (no props) produces a web component with no explicit language attribute set | `it("omitting language produces web component with no language attribute")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults to English label when language prop is omitted | `it("defaults to English label when language is omitted")` |
| 2 | Renders English label when language='en' is explicit | `it("renders English label when language is en")` |
| 3 | Forwards language='fr' to the web component attribute | `it("forwards language fr to web component attribute")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when language is 'fr' | `it("has no axe accessibility violations in French")` |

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
| 2 | language='en' (explicit English) | `it("axe: no violations when language is en")` |
| 3 | language='fr' (French) | `it("axe: no violations when language is fr")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Single-prop pass-through wrapper. No sanitization required — no URL or HTML props.
- **UPSTREAM-CONFIRMED**: Upstream Stencil spec (`ontario-back-to-top.spec.tsx`) confirms the web component renders a `<button aria-label="Scroll back to the top">` by default with no props. Our wrapper tests verify prop forwarding only — never shadow DOM structure.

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
