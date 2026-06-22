# OntarioDropdownList

## User Story

As a user filling out an Ontario government form, I want to select a single value from a dropdown list with a clear label, optional hint, and accessible error messaging, so that I can make the correct choice from a predefined set of options.

## Domain Subcomponents

- **Caption** — Visible label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **DropdownOption** — Each option in the list: `value` (submitted), `label` (displayed), `disabled` (optional), `selected` (optional — overridden when `value` prop is also set).
- **HintText** — Optional guidance below the label; string or `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | — | Field label |
| `name` | `string` | **Yes** | — | Form field name |
| `options` | `DropdownOption[] \| string` | **Yes** | — | Select options or JSON string |
| `value` | `string` | No | — | Currently selected value; overrides any `selected` flag on individual options; if value does not match any option the component warns and falls back to the first option |
| `required` | `boolean` | No | `false` | Marks field required |
| `isEmptyStartOption` | `boolean \| string` | No | `false` | When truthy, prepends a blank first option; when a non-empty string the string is used as the option label and the option value is `""` |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string \| Hint` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the element |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler; maps to the upstream `dropdownOnChange` custom event (detail: `{ id, value }`) |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `caption` through | `it("passes caption prop through")` |
| 3 | Passes `name` through | `it("passes name prop through")` |
| 4 | Passes `options` array through | `it("passes options array through")` |
| 5 | Passes `required` through | `it("passes required prop through")` |
| 6 | Passes `errorMessage` through | `it("passes errorMessage prop through")` |
| 7 | Passes `hintText` through | `it("passes hintText prop through")` |
| 8 | Passes `isEmptyStartOption` through | `it("passes isEmptyStartOption through")` |
| 9 | Accepts `options` as a JSON string | `it("accepts options as JSON string")` |
| 10 | Renders each option as an `<option>` element with correct label and value | `it("renders options as option elements")` |
| 11 | Controlled `value` prop is reflected as the selected option | `it("renders controlled value as selected")` |
| 12 | Caption text is rendered and linked to the select via `htmlFor`/`id` | `it("links label to select via htmlFor and id")` |
| 13 | Does not render an empty `<label>` when caption is omitted or empty | `it("does not render empty label when caption omitted")` |
| 14 | Disabled individual option renders as disabled `<option>` | `it("renders disabled option as disabled")` |
| 15 | When `isEmptyStartOption` is a non-empty string, the first option label is that string and its value is `""` | `it("isEmptyStartOption string sets first option label and empty value")` |
| 16 | `value` prop overrides `selected: true` flag on an individual option | `it("value prop overrides selected flag on option")` |
| 17 | When `value` does not match any option, wrapper forwards it and the upstream component falls back to the first option with a console warning | `it("forwards non-matching value and upstream falls back to first option")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `disabled` prop (if supported) makes the underlying `<select>` disabled | `it("disabled prop disables the select element")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | `customOnChange` is called exactly once when the user selects an option | `it("customOnChange is called once on selection")` |
| 4 | `customOnChange` receives the change event | `it("customOnChange receives the change event")` |
| 5 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |
| 6 | Upstream `dropdownOnChange` custom event carries `detail: { id, value }` — wrapper's `customOnChange` prop maps to this event name | `it("customOnChange maps to dropdownOnChange custom event with id and value in detail")` |
| 7 | Native `input` host event is emitted with `detail.value` equal to the selected option value | `it("native input event is emitted with detail.value on selection")` |
| 8 | Native `change` host event is emitted with `detail.value` equal to the selected option value | `it("native change event is emitted with detail.value on selection")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is set | `it("has no axe violations in error state")` |
| 4 | `aria-describedby` is set on the select when `hintText` is provided | `it("sets aria-describedby when hintText is present")` |
| 5 | `aria-invalid="true"` is present on the select when `errorMessage` is set | `it("sets aria-invalid true when errorMessage present")` |
| 6 | `aria-invalid` is absent or `false` when no `errorMessage` | `it("does not set aria-invalid when no errorMessage")` |
| 7 | `aria-required="true"` is set on the select when `required=true` | `it("sets aria-required true when required")` |
| 8 | `aria-required` is absent when `required` is false or omitted | `it("does not set aria-required when not required")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text strings — no sanitization required.
- **NO-SANITIZE**: `value` is the user's selection passed back to the application, not rendered as HTML.
- **EVENT-MAP**: `customOnChange` maps to the upstream `dropdownOnChange` custom event (not the generic `onChange`). The event detail carries `{ id: string, value: string }`.
- **VALUE-FALLBACK**: When `value` does not match any option the upstream component silently falls back to the first valid option and emits a console warning. The wrapper does not need to guard against this but tests should not assert a specific selected index when passing an invalid value.
- **VALUE-PRIORITY**: When both `value` prop and a `selected: true` flag on a `DropdownOption` are present, the `value` prop wins.
