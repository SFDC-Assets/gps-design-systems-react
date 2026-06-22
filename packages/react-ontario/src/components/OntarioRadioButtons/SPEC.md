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
| `value` | `string` | No | — | Controlled selection value; overrides per-option `checked` flags when set. Empty string explicitly deselects all options. |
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
| 8 | Renders a `<fieldset>` element wrapping the group | `it("renders a fieldset element")` |
| 9 | Renders the group label inside a `<legend>` element | `it("renders legend with caption text")` |
| 10 | Renders the correct number of radio inputs for the `options` array | `it("renders one radio input per option")` |
| 11 | Each radio input has its `value` attribute set from the option `value` | `it("sets value attribute on each radio input")` |
| 12 | All radio inputs share the same `name` attribute from the `name` prop | `it("all radio inputs share the group name attribute")` |
| 13 | Each option `label` text is rendered and linked to its input via `htmlFor`/`id` | `it("renders option label text linked to input")` |
| 14 | Option `hintText` renders as a description element adjacent to its radio | `it("renders option hintText as description element")` |
| 15 | Group-level `hintText` renders below the legend | `it("renders group hintText below legend")` |
| 16 | An option with `checked: true` renders its input as checked | `it("renders initially checked option as checked")` |
| 17 | An option with `disabled: true` renders its input as disabled | `it("renders disabled option as disabled input")` |
| 18 | `errorMessage` renders an error text element in the group | `it("renders error message element when errorMessage is set")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `language` defaults to `'en'` when not provided | `it("defaults language to en")` |
| 2 | `required` defaults to `false` when not provided | `it("defaults required to false")` |
| 3 | `options` provided as a valid JSON string is parsed and rendered correctly | `it("parses options JSON string")` |
| 4 | Passes `value` prop through to the underlying web component | `it("passes value prop through")` |
| 5 | `value` prop overrides per-option `checked: true` flags — the option matching `value` is selected and the flagged option is deselected | `it("value prop overrides checked option flags")` |
| 6 | When `value` matches a checked option in `options`, the host `value` reflects that option's value | `it("host value reflects checked option on load")` |
| 7 | When `value` is set to an empty string, all radio inputs are deselected | `it("empty string value deselects all options")` |
| 8 | When `value` does not match any option, the wrapper forwards the prop unchanged (component warns and falls back internally) | `it("forwards non-matching value prop without throwing")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | `customOnChange` is called when a radio option is selected | `it("calls customOnChange when option is selected")` |
| 3 | `customOnChange` is NOT called when a disabled option is clicked | `it("does not call customOnChange for disabled option")` |
| 4 | `customOnBlur` is called when focus leaves a radio input | `it("calls customOnBlur on blur")` |
| 5 | `customOnFocus` is called when a radio input receives focus | `it("calls customOnFocus on focus")` |
| 6 | The component emits a `radioOnChange` custom event when a radio input changes; event `detail` contains `{ checked, id, value }` | `it("emits radioOnChange custom event with detail on change")` |
| 7 | The component emits a native `change` event with `detail.value` equal to the newly selected option's value | `it("emits change event with detail.value on selection")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is set | `it("has no axe violations when errorMessage is set")` |
| 4 | Group uses `fieldset`+`legend` pattern required for accessible radio groups | `it("uses fieldset and legend for accessible grouping")` |
| 5 | Disabled option has accessible disabled state (`aria-disabled` or native `disabled`) | `it("disabled option is accessible as disabled")` |
| 6 | No axe violations when an option is disabled | `it("has no axe violations with a disabled option")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text — no sanitization required. Mirrors `OntarioCheckboxes` pattern.
- **WRAP-2**: The `value` prop is the controlled selection value for the group. When set, it takes priority over per-option `checked` flags. An empty string explicitly clears selection. The wrapper forwards this prop unchanged.
- **WRAP-3**: The component emits two change signals: a native `change` event (with `detail.value`) and a `radioOnChange` custom event (with `detail: { checked, id, value }`). Both must be wired correctly in the React wrapper's event mapping.
