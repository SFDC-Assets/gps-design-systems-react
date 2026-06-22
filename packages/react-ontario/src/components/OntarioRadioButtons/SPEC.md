# OntarioRadioButtons

## User Story

As a user filling out an Ontario government form, I want to select exactly one option from a set of labelled radio buttons with a group label, hint, and error feedback, so that I can make a single, unambiguous choice.

## Domain Subcomponents

- **Caption** — Group label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **RadioOption** — Each radio item: `value` (submitted), `label` (displayed), `elementId`, `hintText` (optional inline hint), `checked` (initial state), `disabled`.
- **HintExpander** — Optional collapsible hint panel at the group level.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | — | Group label |
| `name` | `string` | **Yes** | — | Form field name (shared across all radio inputs) |
| `options` | `RadioOption[] \| string` | **Yes** | — | Radio options or JSON string |
| `required` | `boolean` | No | `false` | Marks the group as required |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string` | No | — | Hint below group label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint for the group |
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
| 7 | Accepts `options` as a JSON string | `it("accepts options as JSON string")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text — no sanitization required. Mirrors `OntarioCheckboxes` pattern.
