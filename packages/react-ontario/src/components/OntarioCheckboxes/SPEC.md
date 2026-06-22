# OntarioCheckboxes

## User Story

As a user filling out an Ontario government form, I want to select one or more options from a clearly labelled group of checkboxes with accessible error handling, so that I can provide accurate multi-select input to the service.

## Domain Subcomponents

- **Caption** — The group's visible legend; accepts a string or a `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **CheckboxOption** — Each option in the `options` array: `value`, `elementId`, `label` (rendered as text or HTML), `checked` (initial state), `disabled`.
- **HintText** — Optional guidance below the legend; accepts a string or `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | No | — | Group legend/label |
| `options` | `CheckboxOption[] \| string` | No | — | Checkbox options array or JSON string |
| `name` | `string` | No | — | Form field name (shared by all checkboxes) |
| `value` | `string[] \| string` | No | — | Currently selected values array or JSON string; overrides per-option `checked` flags when provided |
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
| `value` | `string` | Submitted form value; also used to match against the `value` prop array |
| `elementId` | `string` | Required unique id used to wire the native `<input id>` to its `<label htmlFor>`; must be unique within the group |
| `label` | `string` | Displayed label text (plain text) |
| `checked` | `boolean` | Initial checked state; ignored when the `value` prop is also provided |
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
| 16 | Each option's `elementId` is forwarded as the `id` on its native input | `it("forwards elementId as the input id attribute")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts `options` as a JSON string and passes through | `it("accepts options as JSON string")` |
| 2 | Accepts `value` as a JSON string array and passes through | `it("accepts value as JSON string array")` |
| 3 | Passes `value` string array through | `it("passes value array through")` |
| 4 | An option with `checked: true` renders its input as checked | `it("renders a checked option as checked")` |
| 5 | An option with `checked: false` renders its input as unchecked | `it("renders an unchecked option as unchecked")` |
| 6 | An option with `disabled: true` renders its input as disabled | `it("renders a disabled option as disabled")` |
| 7 | When `value` prop is provided it takes precedence over per-option `checked` flags | `it("value prop overrides per-option checked flags")` |
| 8 | When no `value` prop and no `checked` flags are set, the host `value` reflects the options' initially-checked set | `it("host value reflects checked options when value prop is absent")` |
| 9 | Values in the `value` array that do not match any option's `value` field are silently dropped and a console warning is emitted | `it("ignores value entries that do not match any option and warns")` |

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
| 8 | The wrapper maps `onCheckboxOnChange` to the upstream `checkboxOnChange` custom event; the event detail contains `{ checked, id, value }` | `it("maps onCheckboxOnChange prop to the checkboxOnChange custom event")` |
| 9 | The upstream component emits a host-level `change` event with `detail.value` equal to the current selected-values array; the wrapper does not suppress it | `it("does not suppress the host-level change event emitted by the upstream component")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is present | `it("has no axe violations with error message")` |
| 4 | No axe violations when one or more options are disabled | `it("has no axe violations with a disabled option")` |
| 5 | No axe violations when multiple options are rendered | `it("has no axe violations with multiple options")` |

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
| 4 | One option has `disabled: true` | `it("axe: no violations when an option is disabled")` |
| 5 | All options disabled | `it("axe: no violations when all options are disabled")` |
| 6 | `value` prop (controlled selection) provided | `it("axe: no violations when value prop controls selection")` |
| 7 | Multiple options rendered (3+) | `it("axe: no violations with multiple options")` |
| 8 | `caption` omitted (no legend) | `it("axe: no violations when caption is omitted")` |
| 9 | `caption` with `captionType: 'large'` | `it("axe: no violations with large captionType")` |
| 10 | `caption` with `captionType: 'heading'` | `it("axe: no violations with heading captionType")` |
| 11 | `hintText` is set | `it("axe: no violations when hintText is set")` |
| 12 | `hintExpander` is set | `it("axe: no violations when hintExpander is set")` |
| 13 | `language` is `'fr'` | `it("axe: no violations when language is fr")` |
| 14 | `required` is `true` and `errorMessage` is set simultaneously | `it("axe: no violations when required and errorMessage are both set")` |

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

- **WRAP-1**: This is a pass-through wrapper. All props are forwarded unchanged to the upstream Stencil component. Checkbox option `label` values are plain text strings (not HTML-rendered by the upstream component), so `safeHtml()` is not applied.
- **NO-SANITIZE**: `value` is a controlled form selection array passed back to the application — not rendered as HTML. No sanitization is applied.
- **VALUE-PRIORITY**: When the `value` prop is supplied it is authoritative. Per-option `checked` flags serve as the initial state only when `value` is absent. Values in the `value` array that have no matching option are silently dropped by the upstream component and a `console.warn` is emitted.
- **EVENT-MAP**: The upstream component emits two events on a checkbox change: (1) a host `change` DOM event with `detail: { value: string[] }` representing the full current selection, and (2) a custom `checkboxOnChange` event with `detail: { checked: boolean, id: string, value: string }` for the individual checkbox that changed. The React wrapper must map the `onCheckboxOnChange` prop to the `checkboxOnChange` event listener.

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
