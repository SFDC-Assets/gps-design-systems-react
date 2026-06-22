# OntarioHintText

## User Story

As a user filling out an Ontario government form, I want to see brief instructional hint text displayed near a form field so that I understand the expected format or constraints before I start typing.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `hint` | `string` | **Yes** | — | Hint text to display |
| `elementId` | `string` | No | — | Sets `id` on the element for label association |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `hint` | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes `elementId` through | `it("passes elementId prop through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. `hint` is plain text — no sanitization required.
