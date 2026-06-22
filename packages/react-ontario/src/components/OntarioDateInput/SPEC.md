# OntarioDateInput

## User Story

As a user filling out an Ontario government form, I want to enter a date using clearly labelled day, month, and year fields with accessible validation feedback, so that I can provide accurate date information without formatting ambiguity.

## Domain Subcomponents

- **Caption** — Group label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **DateInputFieldType** — Which fields to show: any subset of `['day', 'month', 'year']`.
- **dateValidator** — Optional synchronous validator function receiving `(day, month, year)` strings; returns an error object or null.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | `"Exact date"` | Group label; defaults to `"Exact date"` with `(optional)` flag when omitted |
| `dateOptions` | `DateInputFieldType[] \| string` | No | `['day','month','year']` | Which date fields to show |
| `value` | `string` | No | — | ISO date string; plain `YYYY-MM-DD` is normalized to `YYYY-MM-DDT00:00:00.000Z` on the host; invalid dates are rejected (fields stay empty, raw string preserved on host) |
| `required` | `boolean` | No | `false` | Marks field as required |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string` | No | — | Hint below label |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the input |
| `placeholder` | `{ day?: string; month?: string; year?: string } \| string` | No | — | Per-field placeholder text |
| `minYear` | `number` | No | — | Minimum allowed year value |
| `maxYear` | `number` | No | — | Maximum allowed year value |
| `dateValidator` | `(day: string, month: string, year: string) => DateValidatorReturnType` | No | — | Custom validation function |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `caption` | `it("renders without crashing")` |
| 2 | Passes `caption` through | `it("passes caption prop through")` |
| 3 | Passes `required` through | `it("passes required prop through")` |
| 4 | Passes `errorMessage` through | `it("passes errorMessage prop through")` |
| 5 | Passes `hintText` through | `it("passes hintText prop through")` |
| 6 | Passes `language` through | `it("passes language prop through")` |
| 7 | Passes `dateOptions` through | `it("passes dateOptions prop through")` |
| 8 | Renders `hintText` content in the DOM when provided | `it("renders hintText in the DOM")` |
| 9 | Renders controlled day value in the day input field | `it("renders controlled day value in day input")` |
| 10 | Renders controlled month value in the month input field | `it("renders controlled month value in month input")` |
| 11 | Renders controlled year value in the year input field | `it("renders controlled year value in year input")` |
| 12 | All three date fields (day, month, year) are present by default | `it("renders all three date fields by default")` |
| 13 | Renders only the fields specified by `dateOptions` | `it("renders only fields specified by dateOptions")` |
| 14 | Passes `placeholder` through | `it("passes placeholder prop through")` |
| 15 | Passes `minYear` through | `it("passes minYear prop through")` |
| 16 | Passes `maxYear` through | `it("passes maxYear prop through")` |
| 17 | When `value` is a plain `YYYY-MM-DD` string the wrapper forwards it; the host normalizes it to `YYYY-MM-DDT00:00:00.000Z` | `it("forwards plain ISO date; host normalizes to full ISO string")` |
| 18 | When `value` is an invalid date string the wrapper forwards it unchanged; the underlying component keeps raw value on host and leaves fields empty | `it("forwards invalid value unchanged; component rejects hydration")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `dateValidator` through | `it("passes dateValidator prop through")` |
| 4 | `customOnChange` is called when the day field value changes | `it("calls customOnChange when day field changes")` |
| 5 | `customOnChange` is called when the month field value changes | `it("calls customOnChange when month field changes")` |
| 6 | `customOnChange` is called when the year field value changes | `it("calls customOnChange when year field changes")` |
| 7 | `customOnBlur` is called when a date field loses focus | `it("calls customOnBlur when a field is blurred")` |
| 8 | `customOnFocus` is called when a date field receives focus | `it("calls customOnFocus when a field is focused")` |
| 9 | Blur on a partially completed required date triggers validation error | `it("blur on partially completed required date shows validation error")` |
| 10 | Component emits a native host `input` event with `detail: { value }` when all fields form a valid date | `it("emits host input event with detail.value when aggregate date is complete")` |
| 11 | Component emits a native host `change` event with `detail: { value }` when all fields form a valid date | `it("emits host change event with detail.value when aggregate date is complete")` |
| 12 | Component emits a per-field `inputOnInput` custom event with `detail: { value, fieldType }` for each individual field change | `it("emits inputOnInput custom event per field with fieldType in detail")` |
| 13 | Clearing a field emits a host `input` event with `detail: { value: '' }` and sets host `value` to `''` | `it("emits host input event with empty detail.value when a field is cleared")` |
| 14 | Clearing a field emits a host `change` event with `detail: { value: '' }` | `it("emits host change event with empty detail.value when a field is cleared")` |

### Validation

| # | Task | Test(s) |
|---|------|---------|
| 1 | `dateValidator` returning an error causes error message to be displayed | `it("dateValidator error causes error message to display")` |
| 2 | `dateValidator` returning null clears any displayed error | `it("dateValidator returning null clears error message")` |
| 3 | Providing `errorMessage` directly displays that message in the DOM | `it("errorMessage prop is rendered in the DOM")` |
| 4 | Error alert role is present in the DOM when a validation error exists | `it("error alert role is present when validation error exists")` |
| 5 | No error alert role present when there is no validation error | `it("no error alert role when no validation error")` |

### Security

_No sanitization required at the wrapper layer (see Spec Conformance)._

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | Sets `aria-required="true"` on each date field input when `required` is true | `it("sets aria-required=true on all fields when required")` |
| 4 | Does not set `aria-required` on date field inputs when `required` is false | `it("does not set aria-required when required is false")` |
| 5 | Sets `aria-invalid="true"` on all date field inputs when in error state | `it("sets aria-invalid=true on all fields in error state")` |
| 6 | Does not set `aria-invalid` on date field inputs when there is no error | `it("does not set aria-invalid when no error")` |
| 7 | Each date field input has an accessible label (day, month, year) | `it("each date field has an accessible label")` |
| 8 | No axe violations when `errorMessage` is present | `it("has no axe violations when errorMessage is set")` |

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
| 2 | `required` is `true` | `it("axe: no violations when required")` |
| 3 | `errorMessage` is set | `it("axe: no violations when errorMessage is set")` |
| 4 | `hintText` is set | `it("axe: no violations when hintText is set")` |
| 5 | `dateOptions` is `['day']` (day-only) | `it("axe: no violations with day-only dateOptions")` |
| 6 | `dateOptions` is `['month', 'year']` (month and year only) | `it("axe: no violations with month-year dateOptions")` |
| 7 | `dateOptions` is `['year']` (year-only) | `it("axe: no violations with year-only dateOptions")` |
| 8 | `language` is `'fr'` | `it("axe: no violations in French language mode")` |
| 9 | `value` is a valid ISO date string | `it("axe: no violations when value is a valid ISO date")` |
| 10 | `value` is an invalid date string (error state) | `it("axe: no violations when value is an invalid date")` |
| 11 | `caption` is a `Caption` object with `captionType: 'large'` | `it("axe: no violations with Caption object captionType large")` |
| 12 | `caption` is a `Caption` object with `captionType: 'heading'` | `it("axe: no violations with Caption object captionType heading")` |
| 13 | `required` is `true` and `errorMessage` is set (required + error combined) | `it("axe: no violations when required and errorMessage both set")` |
| 14 | `placeholder` is provided per-field | `it("axe: no violations when per-field placeholder is set")` |
| 15 | `minYear` and `maxYear` are both set | `it("axe: no violations when minYear and maxYear are set")` |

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

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **NO-SANITIZE**: `value` is a controlled date string returned to the application. No sanitization applied at the wrapper layer.
- **VALUE-NORMALIZE**: A plain `YYYY-MM-DD` value passed to the underlying web component is normalized by the component itself to `YYYY-MM-DDT00:00:00.000Z`; the wrapper forwards the prop unchanged and does not perform this normalization.
- **EVENT-DUAL**: The underlying component surfaces two levels of events: a per-field `inputOnInput` custom event (`detail: { value, fieldType }`) and an aggregate native `input`/`change` event on the host (`detail: { value }`) emitted only once per complete date change.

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
