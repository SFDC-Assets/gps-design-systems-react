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

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
