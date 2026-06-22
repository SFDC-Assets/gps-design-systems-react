# OntarioBlockquote

## User Story

As a user reading an Ontario government page, I want quoted text from an external source presented in a visually distinct blockquote with an optional attribution, so that I can clearly distinguish cited content from the page's own prose.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `quote` | `string` | No* | — | The quoted text (alternative to slot content; *required if no slot children are provided) |
| `attribution` | `string` | No | — | Author or source name |
| `byline` | `string` | No | — | Additional attribution context (role, organisation, date) |
| `children` | `ReactNode` | No* | — | Slot content used as the quote text when `quote` prop is omitted |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `quote` prop | `it("renders without crashing")` |
| 2 | Passes `quote` prop through | `it("passes quote prop through")` |
| 3 | Passes `attribution` prop through | `it("passes attribution prop through")` |
| 4 | Passes `byline` prop through | `it("passes byline prop through")` |
| 5 | Renders a `<blockquote>` root element | `it("renders a blockquote root element")` |
| 6 | Does not render attribution element when `attribution` is omitted | `it("renders without attribution element when attribution is omitted")` |
| 7 | Does not render byline element when `byline` is omitted | `it("renders without byline element when byline is omitted")` |
| 8 | Passes slotted text children through when `quote` prop is omitted | `it("passes slotted text children through as quote content")` |
| 9 | Passes `attribution` and `byline` props through when quote is provided via slot | `it("passes attribution and byline when quote is slotted")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `data-testid` through to the root element | `it("passes data-testid through to the root element")` |
| 2 | Merges consumer `className` onto the root element alongside the base class | `it("merges consumer className onto the root element")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations with attribution | `it("has no axe violations with attribution")` |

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
| 1 | Default (quote prop only, no attribution, no byline) | `it("axe: no violations in default state")` |
| 2 | With attribution only | `it("axe: no violations with attribution only")` |
| 3 | With byline only | `it("axe: no violations with byline only")` |
| 4 | With both attribution and byline | `it("axe: no violations with attribution and byline")` |
| 5 | Quote provided via children (slot), no attribution | `it("axe: no violations when quote is slotted")` |
| 6 | Quote provided via children (slot), with attribution and byline | `it("axe: no violations when quote is slotted with attribution and byline")` |
| 7 | Consumer className merged onto root | `it("axe: no violations with consumer className applied")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. All props are plain text strings — no URL or HTML props, no sanitization required.
- **WRAP-2**: The upstream component accepts the quote via **either** the `quote` attribute **or** unnamed slot children. Both forwarding paths must work. When `children` are provided without a `quote` prop, the slot content becomes the quote text; `attribution` and `byline` props remain independent of which quote mechanism is used.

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
