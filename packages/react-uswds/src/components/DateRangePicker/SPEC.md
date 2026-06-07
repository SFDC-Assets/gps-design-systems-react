# DateRangePicker

## User Story

As a form user, I want to select a start date and end date using two linked date pickers so that I can define a valid date range with the end date constrained to be on or after the start date.

## Domain Subcomponents

- **StartDatePicker** — a DatePicker whose maxDate is dynamically constrained by the selected end date
- **EndDatePicker** — a DatePicker whose minDate is dynamically constrained by the selected start date
- **RangeValidation** — ensures both start and end are filled when required; surfaces grouped error
- **ValidationAPI** — exposes checkValidity/reportValidity/setCustomValidity via imperative handle (ref)

## Task List

### Rendering

| #   | Task                                                     | Test(s)                                             |
| --- | -------------------------------------------------------- | --------------------------------------------------- |
| 1   | Renders two date picker inputs (mm/dd/yyyy placeholders) | `it("renders without crashing with minimal props")` |
| 2   | Renders start and end label text                         | `it("renders start and end labels")`                |
| 3   | Renders helpText                                         | `it("renders helpText")`                            |

### Props / Variants

| #   | Task                                                             | Test(s)                                             |
| --- | ---------------------------------------------------------------- | --------------------------------------------------- |
| 1   | `startLabel` / `endLabel` customize the sub-picker labels        | `it("renders start and end labels")`                |
| 2   | `disabled` prop disables both pickers                            | `it("disabled prop disables both pickers")`         |
| 3   | `required` prop drives validation (both dates must be present)   | (covered by validation tests)                       |
| 4   | `minDate` / `maxDate` constrain the outer bounds of both pickers | -- No explicit test -- (source passes them through) |
| 5   | `invalid` prop forces error styling externally                   | -- No explicit test -- (source propagates hasError) |

### State & Interactions

| #   | Task                                                                                  | Test(s)                                                                         |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | --- | --------- |
| 1   | Selecting a start date fires onChange with { start, end } and "start" field indicator | `it("fires onChange with start field when start date is changed via calendar")` |
| 2   | Selecting an end date fires onChange with { start, end } and "end" field indicator    | -- No explicit test -- (symmetric to start)                                     |
| 3   | End picker minDate is constrained to the current start value                          | -- No explicit test -- (source passes `valueProp.start                          |     | minDate`) |
| 4   | Start picker maxDate is constrained to the current end value                          | -- No explicit test -- (source passes `valueProp.end                            |     | maxDate`) |

### Event Callbacks

| #   | Task                                                           | Test(s)                                                                         |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | onChange fires with DateRangeValue object and field identifier | `it("fires onChange with start field when start date is changed via calendar")` |
| 2   | onBlur fires when either picker loses focus                    | -- No explicit test -- (source calls onBlur?.())                                |

### Validation / Error Handling

| #   | Task                                                                  | Test(s)                                                                                 |
| --- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | reportValidity returns false and shows error when required+both empty | `it("reportValidity returns false and shows error when required and both dates empty")` |
| 2   | reportValidity returns true when required+both present                | `it("reportValidity returns true when required and both dates present")`                |
| 3   | setCustomValidity overrides the default error message                 | `it("setCustomValidity followed by reportValidity shows custom message")`               |
| 4   | checkValidity returns false when required+dates empty                 | `it("checkValidity returns false when required and dates empty")`                       |
| 5   | checkValidity returns true when required+both dates present           | `it("checkValidity returns true when required and both dates present")`                 |

### Edge Cases

| #   | Task                                                                            | Test(s)                                                                                 |
| --- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | Validation requires BOTH start and end when required (not just one)             | `it("reportValidity returns false and shows error when required and both dates empty")` |
| 2   | Setting start date after end date is handled by constraint propagation          | -- No explicit test -- (source constrains dynamically)                                  |
| 3   | Clearing start date relaxes end picker's minDate back to the outer minDate prop | -- No explicit test -- (source falls back to prop)                                      |

### Accessibility

| #   | Task                                                   | Test(s)                                               |
| --- | ------------------------------------------------------ | ----------------------------------------------------- |
| 1   | No axe violations                                      | `it("has no axe accessibility violations")`           |
| 2   | Grouped error message has role="alert"                 | (structural, verified by getByRole("alert") in tests) |
| 3   | Each sub-picker inherits full DatePicker accessibility | (delegated to DatePicker component)                   |

### Gaps (USWDS requirements without test coverage)

- End date selection (onChange with "end" field) is not tested independently
- Dynamic constraint propagation (end minDate = start value, start maxDate = end value) is not verified by assertion
- onBlur callback invocation is not tested
- Partial validity (only one date filled when required) could be tested more granularly
- No test for error message clearing when a valid date is subsequently selected
