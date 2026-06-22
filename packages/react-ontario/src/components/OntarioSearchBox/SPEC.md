# OntarioSearchBox

## User Story

As a user on an Ontario government site, I want to enter a search query into a clearly labelled search box and submit it, so that I can find relevant content or services.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | No | — | Label text for the search input. `Caption` object supports `{ captionText, captionType }`. Rendered as a visible `<label>`. |
| `required` | `boolean` | No | `false` | When `true`, the label displays a required flag; when `false`, it displays an optional flag. |
| `placeholder` | `string` | No | — | Input placeholder text |
| `value` | `string` | No | `''` | Controlled input value; defaults to empty string when omitted |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Identifier for the component instance; returned by the `getId()` method. Does NOT set the search input's `id` (that is hardcoded to `ontario-search-input-field` by the upstream component). |
| `hintText` | `string \| Hint` | No | — | Hint text displayed below the label. `Hint` object supports `{ hint, hintContentType }`. |
| `performSearch` | `(searchQuery: string) => Promise<void>` | No | — | Async callback called on form submit with the current input value |
| `customOnInput` | `(event: Event) => void` | No | — | Custom handler for native input events (fires on every keystroke) |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing | `it("renders without crashing")` |
| 2 | Passes `placeholder` through | `it("passes placeholder prop through")` |
| 3 | Passes `language` through | `it("passes language prop through")` |
| 4 | Renders the search input with role `searchbox` | `it("renders the search input with role searchbox")` |
| 5 | Renders a submit button accessible by name | `it("renders the submit button")` |
| 6 | Submit button label is in French when `language="fr"` | `it("renders submit button label in French when language is fr")` |
| 7 | `value` prop sets the initial input value | `it("uses value prop as initial input value")` |
| 8 | Passes `caption` string through | `it("passes caption string prop through")` |
| 9 | Passes `caption` object (`{ captionText, captionType }`) through | `it("passes caption object prop through")` |
| 10 | Passes `required` through | `it("passes required prop through")` |
| 11 | Passes `hintText` string through | `it("passes hintText string prop through")` |
| 12 | Passes `hintText` object (`{ hint, hintContentType }`) through | `it("passes hintText object prop through")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `value` defaults to empty string when omitted | `it("value defaults to empty string when omitted")` |
| 2 | `required` defaults to `false` when omitted | `it("required defaults to false when omitted")` |
| 3 | `language` defaults to `'en'` when omitted | `it("language defaults to en when omitted")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `performSearch` callback through | `it("passes performSearch callback through")` |
| 2 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 3 | `performSearch` is called with the current input value string on form submit | `it("calls performSearch with the current input value on form submit")` |
| 4 | `customOnChange` is called with the new value string when the input changes | `it("calls customOnChange with new value on input change")` |
| 5 | `customOnBlur` is called when the input loses focus | `it("calls customOnBlur on input blur")` |
| 6 | `customOnFocus` is called when the input gains focus | `it("calls customOnFocus on input focus")` |
| 7 | Passes `customOnInput` handler through | `it("passes customOnInput handler through")` |
| 8 | `customOnInput` is called on every keystroke (input event) | `it("calls customOnInput on input event")` |
| 9 | `searchOnSubmit` custom event is emitted with the current value string on submit | `it("emits searchOnSubmit event with current value on submit")` |
| 10 | `inputOnChange` custom event is emitted when the input value changes | `it("emits inputOnChange event on input change")` |
| 11 | `inputOnBlur` custom event is emitted when the input loses focus | `it("emits inputOnBlur event on input blur")` |
| 12 | `inputOnFocus` custom event is emitted when the input gains focus | `it("emits inputOnFocus event on input focus")` |
| 13 | `inputOnInput` custom event is emitted on every keystroke | `it("emits inputOnInput event on input")` |

### Public Methods

| # | Task | Test(s) |
|---|------|---------|
| 1 | `getId()` returns the value of `elementId` when set | `it("getId returns the elementId value when set")` |
| 2 | `getId()` returns an empty string when `elementId` is omitted | `it("getId returns empty string when elementId is omitted")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Input has a non-empty `id` when `elementId` is omitted (auto-generated) | `it("[A11Y-1] input has a non-empty id when elementId is omitted")` |
| 3 | Label `for` attribute matches input `id` (label/input association) | `it("[A11Y-1] label for attribute matches input id")` |
| 4 | No axe violations when `elementId` is omitted | `it("[A11Y-1] has no axe violations when elementId is omitted")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

### Event Guarding

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The blur handler does not call `relatedTarget.closest()` — dropdown/panel visibility is managed by an internal boolean flag, not by inspecting relatedTarget | `it("blur handler uses internal flag, not relatedTarget.closest()")` |
| 2 | Clicking an option in the open dropdown/panel does not close it prematurely before the selection registers | `it("clicking an option does not close the panel before selection fires")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `required={true}` | `it("axe: no violations when required is true")` |
| 3 | `required={false}` (optional flag visible) | `it("axe: no violations when required is false")` |
| 4 | `caption` as string | `it("axe: no violations with caption string")` |
| 5 | `caption` as object (`{ captionText, captionType }`) | `it("axe: no violations with caption object")` |
| 6 | `hintText` as string | `it("axe: no violations with hintText string")` |
| 7 | `hintText` as object (`{ hint, hintContentType }`) | `it("axe: no violations with hintText object")` |
| 8 | `language="fr"` | `it("axe: no violations when language is fr")` |
| 9 | `value` set to a non-empty string | `it("axe: no violations with a populated value")` |
| 10 | `placeholder` set | `it("axe: no violations with placeholder set")` |
| 11 | `elementId` omitted (auto-generated id path) | `it("axe: no violations when elementId is omitted")` |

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

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. `value` is user input returned to the application, not rendered as HTML.
- **NOTE**: The search input's `id` is hardcoded to `ontario-search-input-field` by the upstream component's render method. `elementId` tracks the component instance identifier only and is surfaced via the `getId()` public method. Wrapper tests for `elementId` / `getId()` should use `page.rootInstance.getId()` or a forwarded ref, not the DOM input `id`.
- **NOTE**: `customOnInput` and `customOnChange` are distinct props. `customOnInput` fires on every keystroke; `customOnChange` fires on the change event. Both must be forwarded independently.
- **NOTE**: The upstream component emits five custom events: `searchOnSubmit`, `inputOnInput`, `inputOnChange`, `inputOnBlur`, `inputOnFocus`. Wrapper event prop names must map correctly to these event names.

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
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | true | `it("blur handler uses internal flag, not relatedTarget.closest()")` | Unit |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | true | `it("ref.checkValidity() returns false when invalid")` | Unit |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | true | `it("does not update displayed value unless the value prop changes")` | Unit |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
