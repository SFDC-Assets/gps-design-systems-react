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
| 9 | Renders a `<fieldset>` element wrapping the group | `it("renders a fieldset element")` |
| 10 | Renders a `<legend>` containing the caption text | `it("renders a legend with caption text")` |
| 11 | Renders no `<legend>` when `caption` is omitted | `it("renders without a legend when caption is omitted")` |
| 12 | Renders one checkbox input per entry in `options` | `it("renders correct number of checkbox inputs from options")` |
| 13 | Each option's `label` text is present in the DOM and linked to its input via `htmlFor`/`id` | `it("renders each option label linked to its checkbox input")` |
| 14 | Each option's `value` is set as the `value` attribute on its native input | `it("renders each option value on its native input")` |
| 15 | `name` prop is applied as the `name` attribute on every checkbox input | `it("applies name prop to all checkbox inputs")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts `options` as a JSON string and passes through | `it("accepts options as JSON string")` |
| 2 | Accepts `value` as a JSON string array and passes through | `it("accepts value as JSON string array")` |
| 3 | Passes `value` string array through | `it("passes value array through")` |
| 4 | An option with `checked: true` renders its input as checked | `it("renders a checked option as checked")` |
| 5 | An option with `checked: false` renders its input as unchecked | `it("renders an unchecked option as unchecked")` |
| 6 | An option with `disabled: true` renders its input as disabled | `it("renders a disabled option as disabled")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |
| 4 | `customOnChange` is called when a checkbox is clicked | `it("calls customOnChange when a checkbox is clicked")` |
| 5 | `customOnChange` is NOT called when a disabled option is clicked | `it("does not call customOnChange when a disabled option is clicked")` |
| 6 | `customOnBlur` is invoked when a checkbox loses focus | `it("calls customOnBlur when a checkbox loses focus")` |
| 7 | `customOnFocus` is invoked when a checkbox gains focus | `it("calls customOnFocus when a checkbox gains focus")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is present | `it("has no axe violations with error message")` |
| 4 | No axe violations when one or more options are disabled | `it("has no axe violations with a disabled option")` |
| 5 | No axe violations when multiple options are rendered | `it("has no axe violations with multiple options")` |

## Spec Conformance

- **WRAP-1**: This is a pass-through wrapper. All props are forwarded unchanged to the upstream Stencil component. Checkbox option `label` values are plain text strings (not HTML-rendered by the upstream component), so `safeHtml()` is not applied.
- **NO-SANITIZE**: `value` is a controlled form selection array passed back to the application — not rendered as HTML. No sanitization is applied.
