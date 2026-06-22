# OntarioCheckboxes

## User Story

As a user filling out an Ontario government form, I want to select one or more options from a clearly labelled group of checkboxes with accessible error handling, so that I can provide accurate multi-select input to the service.

## Domain Subcomponents

- **Caption** — The group's visible legend; accepts a string or a `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **CheckboxOption** — Each option in the `options` array: `value`, `label` (rendered as text or HTML), `checked` (initial state), `disabled`.
- **HintText** — Optional guidance below the legend; accepts a string or `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | No | — | Group legend/label |
| `options` | `CheckboxOption[] \| string` | No | — | Checkbox options array or JSON string |
| `name` | `string` | No | — | Form field name (shared by all checkboxes) |
| `value` | `string[] \| string` | No | — | Currently selected values array or JSON string |
| `required` | `boolean` | No | `false` | Marks group as required |
| `errorMessage` | `string` | No | — | Group-level error message |
| `hintText` | `string \| Hint` | No | — | Hint below legend |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

### `CheckboxOption` shape

| Field | Type | Notes |
|-------|------|-------|
| `value` | `string` | Submitted form value |
| `label` | `string` | Displayed label text (plain text) |
| `checked` | `boolean` | Initial checked state |
| `disabled` | `boolean` | Disables this option |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `caption` prop through | `it("passes caption prop through")` |
| 3 | Passes `name` prop through | `it("passes name prop through")` |
| 4 | Passes `required` prop through | `it("passes required prop through")` |
| 5 | Passes `errorMessage` prop through | `it("passes errorMessage prop through")` |
| 6 | Passes `options` array through | `it("passes options array through")` |
| 7 | Passes `hintText` prop through | `it("passes hintText prop through")` |
| 8 | Passes `language` prop through | `it("passes language prop through")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts `options` as a JSON string and passes through | `it("accepts options as JSON string")` |
| 2 | Accepts `value` as a JSON string array and passes through | `it("accepts value as JSON string array")` |
| 3 | Passes `value` string array through | `it("passes value array through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is present | `it("has no axe violations with error message")` |

## Spec Conformance

- **WRAP-1**: This is a pass-through wrapper. All props are forwarded unchanged to the upstream Stencil component. Checkbox option `label` values are plain text strings (not HTML-rendered by the upstream component), so `safeHtml()` is not applied.
- **NO-SANITIZE**: `value` is a controlled form selection array passed back to the application — not rendered as HTML. No sanitization is applied.
