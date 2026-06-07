# MemorableDate

## User Story

As a form user, I want three separate inputs (month select, day number, year number) for dates I know by memory (e.g., birthday, license expiration) so that I can enter the date naturally without needing a calendar picker, while the form receives structured month/day/year values.

## Domain Subcomponents

- **MonthSelect** — `<select>` with January through December options; value is "1"--"12"
- **DayInput** — numeric text input with maxLength=2 and inputMode="numeric"
- **YearInput** — numeric text input with minLength=4, maxLength=4, and inputMode="numeric"
- **Fieldset** — groups all three fields under a `<fieldset>` with `<legend>` for accessible grouping
- **ValidationAPI** — exposes checkValidity/reportValidity/setCustomValidity via imperative handle (ref)

## Task List

### Rendering

| #   | Task                                                               | Test(s)                                                 |
| --- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| 1   | Renders Month select, Day input, and Year input with minimal props | `it("renders without crashing with minimal props")`     |
| 2   | Renders legend text                                                | `it("renders legend text")`                             |
| 3   | Renders helpText                                                   | `it("renders helpText")`                                |
| 4   | Renders controlled month value in the select                       | `it("renders controlled month value in the select")`    |
| 5   | Renders controlled day value in the day input                      | `it("renders controlled day value in the day input")`   |
| 6   | Renders controlled year value in the year input                    | `it("renders controlled year value in the year input")` |

### Props / Variants

| #   | Task                                                                            | Test(s)                                       |
| --- | ------------------------------------------------------------------------------- | --------------------------------------------- |
| 1   | `legend` prop renders as fieldset legend                                        | `it("renders legend text")`                   |
| 2   | `helpText` prop renders as hint                                                 | `it("renders helpText")`                      |
| 3   | `disabled` prop disables all three fields                                       | `it("disabled prop disables all fields")`     |
| 4   | `required` prop drives validation (all three must be filled)                    | (covered by validation tests)                 |
| 5   | `fieldName` prop sets name attributes on sub-fields (e.g., `{fieldName}-month`) | -- No explicit test -- (source logic present) |

### State & Interactions

| #   | Task                                                    | Test(s)                                                             |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Changing month select fires onChange with updated month | `it("fires onChange with updated month when month select changes")` |
| 2   | Changing day input fires onChange with updated day      | `it("fires onChange with updated day when day input changes")`      |
| 3   | Changing year input fires onChange with updated year    | `it("fires onChange with updated year when year input changes")`    |
| 4   | Any field change clears existing error message          | -- No explicit test -- (source calls setErrorMessage(""))           |

### Event Callbacks

| #   | Task                                                                    | Test(s)                                                                                                                                                                                               |
| --- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | onChange fires with full MemorableDateValue object on each field change | `it("fires onChange with updated month when month select changes")`, `it("fires onChange with updated day when day input changes")`, `it("fires onChange with updated year when year input changes")` |
| 2   | onBlur fires when any field loses focus                                 | -- No explicit test -- (source calls onBlur?.())                                                                                                                                                      |

### Validation / Error Handling

| #   | Task                                                                  | Test(s)                                                                           |
| --- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1   | reportValidity returns false and shows error when required+incomplete | `it("reportValidity returns false and shows error when required and incomplete")` |
| 2   | reportValidity returns true when required+all fields filled           | `it("reportValidity returns true when required and all fields filled")`           |
| 3   | setCustomValidity overrides default error text                        | `it("setCustomValidity followed by reportValidity shows custom message")`         |
| 4   | checkValidity returns false when required+fields empty                | `it("checkValidity returns false when required and fields empty")`                |
| 5   | checkValidity returns true when required+all fields filled            | `it("checkValidity returns true when required and all fields filled")`            |
| 6   | aria-invalid is "true" on all three fields when in error state        | `it("shows aria-invalid=true on all fields when in error state")`                 |

### Edge Cases

| #   | Task                                                                        | Test(s)                                                                           |
| --- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1   | Validation requires ALL three fields (month + day + year) when required     | `it("reportValidity returns false and shows error when required and incomplete")` |
| 2   | Day input constrains to maxLength=2 (prevents 3+ digit entry)               | -- No explicit test -- (source sets maxLength={2})                                |
| 3   | Year input constrains to maxLength=4 and minLength=4                        | -- No explicit test -- (source sets attributes)                                   |
| 4   | pattern="[0-9]\*" and inputMode="numeric" ensure numeric keyboard on mobile | -- No explicit test -- (source sets attributes)                                   |

### Accessibility

| #   | Task                                                   | Test(s)                                                   |
| --- | ------------------------------------------------------ | --------------------------------------------------------- |
| 1   | No axe violations                                      | `it("has no axe accessibility violations")`               |
| 2   | Uses fieldset/legend for accessible grouping           | (structural in source, implicit in axe test)              |
| 3   | Error message has role="alert"                         | (structural, verified by getByRole("alert") in tests)     |
| 4   | aria-describedby connects hint and error to all fields | -- No explicit assertion test -- (source sets it)         |
| 5   | Legend gets error class when in error state            | -- No explicit test -- (source toggles usa-legend--error) |

### Gaps (USWDS requirements without test coverage)

- onBlur callback invocation is not tested
- Error message clearing on subsequent valid input is not tested
- Day/year input pattern validation (non-numeric entry rejection) is not tested at the component level
- No test for partial completion (e.g., only month filled) triggering error on blur
- USWDS specifies that this component should fire a composed YYYY-MM-DD string when all three fields are complete; current implementation fires individual field objects instead (design decision, not a bug)
