# OntarioCardCollection

## User Story

As a user browsing a listing of Ontario government content, I want multiple cards arranged in a consistent grid layout, so that I can compare items side by side and navigate to the one most relevant to me.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `cardsPerRow` | `1 \| 2 \| 3` | No | `3` | Number of cards per grid row; component renders successfully with no props and defaults to `3` |

## Slots / Children

Accepts `OntarioCard` components as children (slot-based). The wrapper passes children through to the underlying web component unchanged.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `cardsPerRow` prop | `it("renders without crashing")` |
| 2 | Passes `cardsPerRow` prop through | `it("passes cardsPerRow prop through")` |
| 3 | Renders children passed into the component | `it("renders children")` |
| 4 | Renders the correct number of child cards | `it("renders the correct number of child cards")` |
| 5 | Renders with no props (omitting `cardsPerRow`) without crashing, applying default of `3` | `it("renders with no props using default cardsPerRow of 3")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Forwards `data-testid` to the root element | `it("forwards data-testid to the root element")` |
| 2 | Forwards `aria-label` to the root element | `it("forwards aria-label to the root element")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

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
| 1 | Default (no optional props set, `cardsPerRow` defaults to `3`) | `it("axe: no violations in default state")` |
| 2 | `cardsPerRow={1}` — single-column layout | `it("axe: no violations with cardsPerRow=1")` |
| 3 | `cardsPerRow={2}` — two-column layout | `it("axe: no violations with cardsPerRow=2")` |
| 4 | `cardsPerRow={3}` — three-column layout (explicit) | `it("axe: no violations with cardsPerRow=3")` |
| 5 | With `aria-label` set on the collection wrapper | `it("axe: no violations with aria-label set")` |
| 6 | With multiple `OntarioCard` children rendered inside the collection | `it("axe: no violations with multiple child cards")` |
| 7 | With zero children (empty collection) | `it("axe: no violations with no children")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. Child sanitization is the responsibility of each individual `OntarioCard`.
- **DEFAULT-1**: `cardsPerRow` is optional. The upstream component renders correctly with no props and defaults to `3`. The Props table `Required` column has been corrected from `Yes` to `No`.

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
