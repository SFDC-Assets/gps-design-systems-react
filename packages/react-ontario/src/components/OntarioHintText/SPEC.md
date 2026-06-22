# OntarioHintText

## User Story

As a user filling out an Ontario government form, I want to see brief instructional hint text displayed near a form field so that I understand the expected format or constraints before I start typing.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `hint` | `string` | **Yes** | — | Hint text to display; rendered as text content, not HTML |
| `elementId` | `string` | No | — | Sets `id` on the element for label association |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `hint` | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes `elementId` through | `it("passes elementId prop through")` |
| 4 | Rendered element has `id` attribute equal to `elementId` when provided | `it("sets id attribute to elementId value when provided")` |
| 5 | Rendered element exposes an `id` attribute even when `elementId` is omitted (auto-generated) | `it("renders an id attribute when elementId is not provided")` |
| 6 | Does not render visible content when `hint` is an empty string | `it("renders nothing visible when hint is empty string")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `hint` prop with only whitespace renders no meaningful text | `it("renders no meaningful text when hint is whitespace only")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | `hint` containing HTML markup is forwarded as a plain string and not interpreted as HTML (no sanitization needed; upstream renders it as text content) | `it("forwards hint containing markup as plain text")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | The element `id` (from `elementId`) can be referenced by an associated input's `aria-describedby` | `it("id is referenceable by aria-describedby on an associated input")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. `hint` is plain text rendered as text content by the upstream component — no sanitization required on the React wrapper side.
