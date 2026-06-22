# OntarioBadge

## User Story

As a user scanning an Ontario government page, I want to see small colour-coded status labels on items (such as "New", "In progress", or "Closed") so that I can quickly understand the state of a record, task, or piece of content without reading its details.

## Domain Subcomponents

- **BadgeColour** — The badge's background/text colour variant (e.g., `'grey'`, `'green'`, `'yellow'`, `'teal'`, `'dark-teal'`, `'black'`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `label` | `string` | **Yes** | — | Badge display text; keep under 15 characters |
| `colour` | `BadgeColour` | **Yes** | — | Badge colour variant |
| `ariaLabelText` | `string` | No | — | Accessible label override for screen readers |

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

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Applies `aria-label` from `ariaLabelText` when provided | `it("sets aria-label from ariaLabelText prop")` |
| 3 | Does not set `aria-label` when `ariaLabelText` is not provided | `it("does not set aria-label when ariaLabelText is absent")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
