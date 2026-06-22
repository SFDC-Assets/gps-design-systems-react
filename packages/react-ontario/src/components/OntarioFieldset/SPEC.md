# OntarioFieldset

## User Story

As a user filling out an Ontario government form, I want related form controls grouped under a clear legend so that I understand what the group of fields is asking for, as required by WCAG 1.3.1 for grouped inputs.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `legend` | `string` | **Yes** | — | Fieldset legend text (group label) |
| `legendSize` | `'default' \| 'large' \| 'heading'` | **Yes** | `'default'` | Legend visual size |

## Slots / Children

Accepts form control children (inputs, checkboxes, radios) rendered inside the fieldset. Children are passed through unchanged.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `legend` through | `it("passes legend prop through")` |
| 3 | Passes `legendSize` through | `it("passes legendSize prop through")` |
| 4 | Renders children inside the fieldset | `it("renders children")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. `legend` is plain text — no sanitization required.
