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

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **WRAP-2**: `colour` has a built-in default (`'teal'`); it is optional and must not be listed as required.
- **WRAP-3**: When an invalid `colour` value is passed, the upstream component resets it to `'teal'` internally — our wrapper forwards the prop as-is and does not validate it.
- **WRAP-4**: `label` is optional; the upstream component falls back to `host.textContent` (slot text) when `label` is absent. Our wrapper forwards the `label` prop only; slot text behaviour is owned by the web component.
