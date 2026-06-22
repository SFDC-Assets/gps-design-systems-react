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

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
