# OntarioFormContainer

## User Story

As a developer building an Ontario government form, I want a container component that provides consistent spacing between form elements so that I do not need to manage gap utilities manually across each form layout.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `gap` | `'small' \| 'medium' \| 'large'` | **Yes** | `'medium'` | Spacing between form elements |

## Slots / Children

Accepts form control children (inputs, dropdowns, fieldsets, etc.) rendered inside the container. Children are passed through unchanged.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `gap` prop | `it("renders without crashing")` |
| 2 | Passes `gap` through | `it("passes gap prop through")` |
| 3 | Renders children inside the container | `it("renders children")` |
| 4 | Applies a CSS modifier class corresponding to `gap="small"` | `it("applies gap-small class when gap is small")` |
| 5 | Applies a CSS modifier class corresponding to `gap="medium"` | `it("applies gap-medium class when gap is medium")` |
| 6 | Applies a CSS modifier class corresponding to `gap="large"` | `it("applies gap-large class when gap is large")` |
| 7 | Defaults `gap` to `"medium"` and applies the medium modifier class when `gap` prop is omitted | `it("defaults gap to medium when not provided")` |
| 8 | Renders as a `<div>` (or the expected block-level element) | `it("renders as a div element")` |
| 9 | Renders multiple children and all are present in the DOM | `it("renders multiple children unchanged")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts and renders with `gap="small"` | `it("accepts gap small")` |
| 2 | Accepts and renders with `gap="medium"` | `it("accepts gap medium")` |
| 3 | Accepts and renders with `gap="large"` | `it("accepts gap large")` |

### Security

_(No sanitization required — WRAP-1 pass-through wrapper with no HTML or URL props.)_

### Events

_(No event handlers — OntarioFormContainer is a layout-only wrapper with no interactive behavior.)_

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when rendered with form control children | `it("has no axe violations with children")` |
| 3 | Does not introduce an unexpected ARIA role on the container element | `it("container has no implicit aria role that would confuse assistive technology")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
