# TimePicker

## User Story

As a form user, I want a dropdown time selector that presents times at regular intervals (15, 30, or 60 minutes) in 12-hour display format so that I can quickly select a valid time without manual entry, while the form receives a normalized HH:MM 24-hour string.

## Domain Subcomponents

- **TimeOptionsBuilder** — generates the full list of time slots based on the step interval and min/max constraints
- **NativeSelect** — renders a `<select>` element with computed time options displayed in 12-hour format (e.g., "9:00 AM")
- **ValidationAPI** — exposes checkValidity/reportValidity/setCustomValidity via imperative handle (ref)

## Task List

### Rendering

| #   | Task                                                     | Test(s)                                                              |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Renders a select (combobox role) with minimal props      | `it("renders without crashing with minimal props")`                  |
| 2   | Renders label linked to select via htmlFor/id            | `it("renders label text and links it to the select via htmlFor/id")` |
| 3   | Renders helpText and sets aria-describedby on the select | `it("renders helpText and sets aria-describedby on the select")`     |
| 4   | Renders controlled value in the native select            | `it("renders controlled value in the native select")`                |
| 5   | Includes a default "- Select -" placeholder option       | (structural in source, value="")                                     |

### Props / Variants

| #   | Task                                              | Test(s)                                                |
| --- | ------------------------------------------------- | ------------------------------------------------------ |
| 1   | `step=60` renders 24 hourly options               | `it("renders time options based on step")`             |
| 2   | `step=30` renders 48 half-hour options (default)  | (implicit from other tests using step={30})            |
| 3   | `step=15` renders 96 quarter-hour options         | -- No explicit test -- (source supports it)            |
| 4   | Invalid step values fall back to 30               | -- No explicit test -- (source clamps to VALID_STEPS)  |
| 5   | `minTime` / `maxTime` constrain available options | -- No explicit test -- (source filters by min/max)     |
| 6   | `disabled` prop disables the native select        | `it("disabled prop makes the native select disabled")` |

### State & Interactions

| #   | Task                                                     | Test(s)                                                              |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Selecting a time option fires onChange with HH:MM string | `it("fires onChange with the HH:MM string value when user selects")` |
| 2   | Selecting clears any existing error message              | -- No explicit test -- (source calls setErrorMessage(""))            |

### Event Callbacks

| #   | Task                                         | Test(s)                                                              |
| --- | -------------------------------------------- | -------------------------------------------------------------------- |
| 1   | onChange fires with the 24-hour HH:MM string | `it("fires onChange with the HH:MM string value when user selects")` |
| 2   | onBlur fires when select loses focus         | -- No explicit test -- (source calls onBlur?.())                     |

### Validation / Error Handling

| #   | Task                                                             | Test(s)                                                                      |
| --- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | reportValidity returns false and shows error when required+empty | `it("reportValidity returns false and shows error when required and empty")` |
| 2   | reportValidity returns true when required+value present          | `it("reportValidity returns true when required and value present")`          |
| 3   | setCustomValidity overrides default error text                   | `it("setCustomValidity followed by reportValidity shows custom message")`    |
| 4   | checkValidity returns false when required+empty                  | `it("checkValidity returns false when required and empty")`                  |
| 5   | checkValidity returns true when required+value present           | `it("checkValidity returns true when required and value present")`           |
| 6   | aria-invalid is "true" when in error state                       | `it("shows aria-invalid=true when in error state")`                          |

### Edge Cases

| #   | Task                                                   | Test(s)                                                       |
| --- | ------------------------------------------------------ | ------------------------------------------------------------- |
| 1   | step accepts string or number (coerced via Number())   | -- No explicit test -- (source uses Number(step))             |
| 2   | minTime/maxTime filtering excludes times outside range | -- No explicit test -- (source filters in buildTimeOptions)   |
| 3   | Empty string value shows placeholder option selected   | -- No explicit test -- (source sets value="" for placeholder) |

### Accessibility

| #   | Task                                                   | Test(s)                                                          |
| --- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| 1   | No axe violations                                      | `it("has no axe accessibility violations")`                      |
| 2   | Error message has role="alert"                         | (structural, verified by getByRole("alert") in tests)            |
| 3   | aria-describedby connects hint and error to the select | `it("renders helpText and sets aria-describedby on the select")` |

### Gaps (USWDS requirements without test coverage)

- step=15 option generation is not explicitly tested
- Invalid/unsupported step values (e.g., 45) fallback behavior is not tested
- minTime/maxTime constraint filtering is not tested
- onBlur callback invocation is not tested
- Error message clearing on valid selection is not tested
- USWDS reference implementation uses a filtered combobox (typeahead) rather than a plain `<select>`; this implementation simplifies to native select
