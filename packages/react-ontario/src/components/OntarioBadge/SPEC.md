# OntarioBadge

## User Story

As a user scanning an Ontario government page, I want to see small colour-coded status labels on items (such as "New", "In progress", or "Closed") so that I can quickly understand the state of a record, task, or piece of content without reading its details.

## Domain Subcomponents

- **BadgeColour** — The badge's background/text colour variant (`'teal'`, `'light-teal'`, `'black'`, `'grey'`, `'red'`, `'yellow'`, `'green'`, `'white'`, `'dark-grey'`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `label` | `string` | No | — | Badge display text; keep under 15 characters. Falls back to slot text content (host.textContent) when absent. `label` prop takes priority over slot text. |
| `colour` | `BadgeColour` | No | `'teal'` | Badge colour variant. Falls back to `'teal'` if an invalid value is passed. Legacy camelCase values (`lightTeal`, `darkGrey`) are accepted but deprecated — the component maps them to kebab-case equivalents. |
| `ariaLabelText` | `string` | No | — | Accessible label override for screen readers. Mapped to `aria-label` on the inner `<span>`. |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `label` prop through | `it("passes label prop through")` |
| 3 | Passes `colour` prop through | `it("passes colour prop through")` |
| 4 | Passes `ariaLabelText` prop through | `it("passes ariaLabelText prop through")` |
| 5 | Renders `label` text visibly in the DOM | `it("renders label text in the DOM")` |
| 6 | Renders a `<span>` element as the root node | `it("renders a span element")` |
| 7 | Does not apply a colour modifier class when no `colour` prop is provided | `it("does not apply a colour modifier class by default")` |
| 8 | Applies the correct colour modifier class when `colour` prop is set | `it("applies colour modifier class matching colour prop")` |
| 9 | Merges a consumer-supplied `className` with the base badge class | `it("merges consumer className with base badge class")` |
| 10 | Spreads additional HTML attributes (e.g. `data-testid`) onto the root element | `it("passes data-testid through to the root span")` |
| 11 | Renders with slot text content (host.textContent) when `label` prop is absent | `it("renders slot text content when label prop is not provided")` |
| 12 | `label` prop takes priority over slot text content when both are present | `it("label prop overrides slot text content")` |
| 13 | Forwards `colour='teal'` as the default when no `colour` prop is supplied | `it("defaults colour prop to teal when colour is omitted")` |
| 14 | Forwards `colour='teal'` when an invalid `colour` value is passed | `it("falls back to teal colour when an invalid colour value is passed")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Applies `aria-label` from `ariaLabelText` when provided | `it("sets aria-label from ariaLabelText prop")` |
| 3 | Does not set `aria-label` when `ariaLabelText` is not provided | `it("does not set aria-label when ariaLabelText is absent")` |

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
| 2 | `colour='teal'` (explicit default) | `it("axe: no violations with colour=teal")` |
| 3 | `colour='light-teal'` | `it("axe: no violations with colour=light-teal")` |
| 4 | `colour='black'` | `it("axe: no violations with colour=black")` |
| 5 | `colour='grey'` | `it("axe: no violations with colour=grey")` |
| 6 | `colour='red'` | `it("axe: no violations with colour=red")` |
| 7 | `colour='yellow'` | `it("axe: no violations with colour=yellow")` |
| 8 | `colour='green'` | `it("axe: no violations with colour=green")` |
| 9 | `colour='white'` | `it("axe: no violations with colour=white")` |
| 10 | `colour='dark-grey'` | `it("axe: no violations with colour=dark-grey")` |
| 11 | `ariaLabelText` provided | `it("axe: no violations when ariaLabelText is set")` |
| 12 | `label` absent, slot text content supplied as children | `it("axe: no violations when label is absent and slot text is used")` |
| 13 | Legacy camelCase `colour='lightTeal'` (deprecated alias) | `it("axe: no violations with legacy camelCase colour=lightTeal")` |
| 14 | Legacy camelCase `colour='darkGrey'` (deprecated alias) | `it("axe: no violations with legacy camelCase colour=darkGrey")` |
| 15 | Invalid `colour` value (falls back to teal) | `it("axe: no violations when invalid colour value falls back to teal")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **WRAP-2**: `colour` has a built-in default (`'teal'`); it is optional and must not be listed as required.
- **WRAP-3**: When an invalid `colour` value is passed, the upstream component resets it to `'teal'` internally — our wrapper forwards the prop as-is and does not validate it.
- **WRAP-4**: `label` is optional; the upstream component falls back to `host.textContent` (slot text) when `label` is absent. Our wrapper forwards the `label` prop only; slot text behaviour is owned by the web component.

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
