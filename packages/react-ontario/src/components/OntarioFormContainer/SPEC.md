# OntarioFormContainer

## User Story

As a developer building an Ontario government form, I want a container component that provides consistent spacing between form elements so that I do not need to manage gap utilities manually across each form layout.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `gap` | `'default' \| 'condensed'` | No | `'default'` | Spacing between form elements. `'default'` = 40 px; `'condensed'` = 16 px |

## Slots / Children

Accepts form control children (inputs, dropdowns, fieldsets, etc.) rendered inside the container. Children are passed through unchanged. Supports nested containers (e.g. a `condensed` container inside a `default` container).

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `gap` prop | `it("renders without crashing")` |
| 2 | Passes `gap` through | `it("passes gap prop through")` |
| 3 | Renders children inside the container | `it("renders children")` |
| 4 | Passes `gap="default"` to the underlying web component when specified explicitly | `it("passes gap=default to the web component")` |
| 5 | Passes `gap="condensed"` to the underlying web component | `it("passes gap=condensed to the web component")` |
| 6 | Omitting `gap` forwards no gap attribute (web component uses its own default of 'default') | `it("omitting gap forwards no gap attribute")` |
| 7 | Defaults `gap` to `"default"` when `gap` prop is omitted | `it("defaults gap to default when not provided")` |
| 8 | Renders as a `<div>` (or the expected block-level element) | `it("renders as a div element")` |
| 9 | Renders multiple children and all are present in the DOM | `it("renders multiple children unchanged")` |
| 10 | Supports nested usage: a `gap="condensed"` container nested inside a `gap="default"` container renders both containers | `it("supports nested condensed inside default container")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts and renders with `gap="default"` | `it("accepts gap default")` |
| 2 | Accepts and renders with `gap="condensed"` | `it("accepts gap condensed")` |
| 3 | `gap` prop is optional — component renders without it | `it("renders without gap prop")` |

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
- **Gap enum correction**: Upstream prop type is `'default' | 'condensed'` (not `small/medium/large`). `'default'` = 40 px, `'condensed'` = 16 px.
