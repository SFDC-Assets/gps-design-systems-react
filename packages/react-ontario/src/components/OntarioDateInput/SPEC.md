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

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **NO-SANITIZE**: `value` is a controlled date string returned to the application. No sanitization applied at the wrapper layer.
- **VALUE-NORMALIZE**: A plain `YYYY-MM-DD` value passed to the underlying web component is normalized by the component itself to `YYYY-MM-DDT00:00:00.000Z`; the wrapper forwards the prop unchanged and does not perform this normalization.
- **EVENT-DUAL**: The underlying component surfaces two levels of events: a per-field `inputOnInput` custom event (`detail: { value, fieldType }`) and an aggregate native `input`/`change` event on the host (`detail: { value }`) emitted only once per complete date change.
