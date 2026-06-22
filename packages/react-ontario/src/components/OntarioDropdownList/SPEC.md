# OntarioDropdownList

## User Story

As a user filling out an Ontario government form, I want to select a single value from a dropdown list with a clear label, optional hint, and accessible error messaging, so that I can make the correct choice from a predefined set of options.

## Domain Subcomponents

- **Caption** — Visible label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **DropdownOption** — Each option in the list: `value` (submitted), `label` (displayed), `disabled` (optional).
- **HintText** — Optional guidance below the label; string or `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | — | Field label |
| `name` | `string` | **Yes** | — | Form field name |
| `options` | `DropdownOption[] \| string` | **Yes** | — | Select options or JSON string |
| `value` | `string` | No | — | Currently selected value |
| `required` | `boolean` | No | `false` | Marks field required |
| `isEmptyStartOption` | `boolean \| string` | No | `false` | Show blank first option |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string \| Hint` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the element |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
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
