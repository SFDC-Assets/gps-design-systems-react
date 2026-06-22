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

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text strings — no sanitization required.
- **NO-SANITIZE**: `value` is the user's selection passed back to the application, not rendered as HTML.
