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
| `caption` | `Caption \| string` | **Yes** | — | Group label |
| `dateOptions` | `DateInputFieldType[] \| string` | No | `['day','month','year']` | Which date fields to show |
| `value` | `string` | No | — | Current date value |
| `required` | `boolean` | No | `false` | Marks field as required |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string` | No | — | Hint below label |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the input |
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

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `dateValidator` through | `it("passes dateValidator prop through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **NO-SANITIZE**: `value` is a controlled date string returned to the application. No sanitization applied at the wrapper layer.
