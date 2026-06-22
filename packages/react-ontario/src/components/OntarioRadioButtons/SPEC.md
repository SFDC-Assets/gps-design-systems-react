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

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `required` is `true` | `it("axe: no violations when required is true")` |
| 3 | `errorMessage` is set | `it("axe: no violations when errorMessage is set")` |
| 4 | One option has `disabled: true` | `it("axe: no violations with a disabled option")` |
| 5 | All options have `disabled: true` | `it("axe: no violations when all options are disabled")` |
| 6 | `value` prop set (controlled selection) | `it("axe: no violations when value prop controls selection")` |
| 7 | `hintText` is set at the group level | `it("axe: no violations when group hintText is set")` |
| 8 | Option `hintText` set on one or more options | `it("axe: no violations when option hintText is set")` |
| 9 | `hintExpander` is set | `it("axe: no violations when hintExpander is set")` |
| 10 | `caption` provided as a `Caption` object with `captionType: 'large'` | `it("axe: no violations with large caption type")` |
| 11 | `caption` provided as a `Caption` object with `captionType: 'heading'` | `it("axe: no violations with heading caption type")` |
| 12 | `language` is `'fr'` | `it("axe: no violations when language is fr")` |
| 13 | `required` true and `errorMessage` set simultaneously | `it("axe: no violations when required and errorMessage are both set")` |

### Validity Handle

The component must expose standard HTML5 validation methods via `forwardRef` so host pages and LWC bridge callers can drive validation without direct DOM access.

| # | Constraint | Test(s) |
|---|---|---|
| 1 | `checkValidity()` returns `false` when the input is in an invalid state and `true` when valid | `it("ref.checkValidity() returns false when invalid")` |
| 2 | `reportValidity()` triggers the browser's native constraint UI and returns the validity state | `it("ref.reportValidity() triggers constraint UI and returns validity")` |
| 3 | `setCustomValidity(message)` sets a custom error message visible via the validity API | `it("ref.setCustomValidity() sets a custom validity message")` |
| 4 | Calling `setCustomValidity('')` clears the custom error | `it("ref.setCustomValidity('') clears the custom error")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

### Controlled State

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component holds no internal value state — the displayed value is determined exclusively by the `value` prop | `it("does not update displayed value unless the value prop changes")` |
| 2 | Typing into the input fires `onChange` (or the mapped custom event) but does not update the DOM value if the `value` prop is not updated by the caller | `it("typing fires onChange but does not mutate displayed value without prop update")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text — no sanitization required. Mirrors `OntarioCheckboxes` pattern.
- **WRAP-2**: The `value` prop is the controlled selection value for the group. When set, it takes priority over per-option `checked` flags. An empty string explicitly clears selection. The wrapper forwards this prop unchanged.
- **WRAP-3**: The component emits two change signals: a native `change` event (with `detail.value`) and a `radioOnChange` custom event (with `detail: { checked, id, value }`). Both must be wired correctly in the React wrapper's event mapping.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | true | `it("ref.checkValidity() returns false when invalid")` | Unit |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | true | `it("does not update displayed value unless the value prop changes")` | Unit |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
