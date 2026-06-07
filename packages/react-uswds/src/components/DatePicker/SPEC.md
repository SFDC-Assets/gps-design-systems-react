# DatePicker

## User Story

As a form user, I want a calendar date picker that supports both manual text entry (MM/DD/YYYY) and point-and-click calendar selection so that I can choose a date in the format most convenient for me while ensuring the form receives a validated YYYY-MM-DD string.

## Domain Subcomponents

- **TextInput** — accepts freeform MM/DD/YYYY entry; parses on blur and commits valid dates
- **CalendarToggle** — button with aria-expanded that opens/closes the calendar dialog
- **DayGrid** — renders a month grid (table role="grid") with per-day buttons; supports roving tabindex
- **MonthPicker** — grid of 12 month buttons for quick month navigation
- **YearPicker** — paginated grid of 12 year buttons with previous/next chunk navigation
- **NavigationBar** — previous/next month buttons plus month-label and year-label drill-down buttons
- **LiveRegion** — announces current month/year heading to assistive technology via aria-live="polite"
- **ValidationAPI** — exposes checkValidity/reportValidity/setCustomValidity via imperative handle (ref)
- **DateConstraints** — enforces minDate/maxDate by disabling out-of-range days, months, and years

## Task List

### Rendering

| #   | Task                                                                    | Test(s)                                                                  |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | Renders text input with mm/dd/yyyy placeholder                          | `it("renders without crashing with minimal props")`                      |
| 2   | Renders label linked to the text input via htmlFor/id                   | `it("renders label text and links it to the input via htmlFor/id")`      |
| 3   | Renders helpText element                                                | `it("renders helpText")`                                                 |
| 4   | Calendar `<div>` uses HTML `hidden` attribute when calendar is closed   | `it("calendar is hidden by default")`                                    |
| 5   | Controlled value displays in MM/DD/YYYY format                          | `it("controlled value displays in the text input in MM/DD/YYYY format")` |

### Props / Variants

| #   | Task                                                       | Test(s)                                                               |
| --- | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | `disabled` prop disables both text input and toggle button | `it("disabled prop makes the text input and toggle button disabled")` |
| 2   | `required` prop drives validation behavior                 | (covered by validation tests)                                         |
| 3   | `minDate` / `maxDate` constrain selectable dates           | -- No explicit test -- (source logic present)                         |
| 4   | `invalid` prop forces error styling externally             | (covered indirectly via aria-invalid test)                            |

### State & Interactions

| #   | Task                                                       | Test(s)                                                             |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Toggle button opens the calendar                           | `it("calendar opens when the toggle button is clicked")`            |
| 2   | Toggle button closes an open calendar                      | `it("calendar closes when toggle button is clicked a second time")` |
| 3   | Clicking a day selects it, fires onChange, closes calendar | `it("selecting a date fires onChange with ISO YYYY-MM-DD string")`  |
| 4   | Opening calendar focuses on the selected date's month/year | -- No explicit test -- (source logic present)                       |
| 5   | Text input blur parses and commits valid date              | -- No explicit test -- (source handleInputBlur present)             |
| 6   | Invalid text input on blur reverts to previous valid value | -- No explicit test -- (source logic present)                       |

### Keyboard Navigation

| #   | Task                                                | Test(s)                                         |
| --- | --------------------------------------------------- | ----------------------------------------------- |
| 1   | ArrowRight moves focus +1 day                       | -- No explicit test -- (source handler present) |
| 2   | ArrowLeft moves focus -1 day                        | -- No explicit test -- (source handler present) |
| 3   | ArrowDown moves focus +7 days (one week)            | -- No explicit test -- (source handler present) |
| 4   | ArrowUp moves focus -7 days (one week)              | -- No explicit test -- (source handler present) |
| 5   | Home moves focus to first day of month              | -- No explicit test -- (source handler present) |
| 6   | End moves focus to last day of month                | -- No explicit test -- (source handler present) |
| 7   | PageUp navigates to previous month                  | -- No explicit test -- (source handler present) |
| 8   | PageDown navigates to next month                    | -- No explicit test -- (source handler present) |
| 9   | Enter/Space selects focused day and closes calendar | -- No explicit test -- (source handler present) |
| 10  | Escape closes calendar without selecting            | -- No explicit test -- (source handler present) |

### Event Callbacks

| #   | Task                                                    | Test(s)                                                            |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------ |
| 1   | onChange fires with (isoDate, displayDate) on selection | `it("selecting a date fires onChange with ISO YYYY-MM-DD string")` |
| 2   | onBlur fires when text input loses focus                | -- No explicit test -- (source invokes onBlur?.())                 |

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

| #   | Task                                                                         | Test(s)                                                                |
| --- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Days outside minDate/maxDate are disabled and unclickable                    | -- No explicit test -- (isDateDisabled logic in source)                |
| 2   | Month navigation buttons disable when entire prev/next month is out of range | -- No explicit test -- (prevMonthDisabled/nextMonthDisabled in source) |
| 3   | Year picker pages disable out-of-range years                                 | -- No explicit test -- (isYearDisabled in source)                      |
| 4   | Arrow key navigation across month boundaries updates viewMonth/viewYear      | -- No explicit test -- (source logic present)                          |
| 5   | Typing an invalid date string in text input reverts on blur                  | -- No explicit test -- (source logic present)                          |

### Accessibility

| #   | Task                                                                 | Test(s)                                     |
| --- | -------------------------------------------------------------------- | ------------------------------------------- |
| 1   | No axe violations                                                    | `it("has no axe accessibility violations")` |
| 2   | Calendar has role="dialog" with aria-modal="true"                    | (structural in source)                      |
| 3   | Grid uses role="grid" with aria-label for month heading              | (structural in source)                      |
| 4   | Each day button has human-readable aria-label (e.g. "June 15, 2026") | (structural in source)                      |
| 5   | Roving tabindex: only focused day has tabIndex=0, others -1          | (structural in source)                      |
| 6   | Toggle button has aria-expanded and aria-controls                    | (structural in source)                      |
| 7   | aria-live="polite" region announces month/year heading               | (structural in source)                      |
| 8   | aria-selected on selected gridcell                                   | (structural in source)                      |

## Spec Conformance

- The calendar `<div>` uses the HTML `hidden` attribute to hide the calendar when closed. This replaces a previously used non-existent CSS class (`usa-date-picker__calendar--hidden`) and ensures the calendar panel is properly hidden from both visual display and the accessibility tree when not in use.

### Gaps (USWDS requirements without test coverage)

- All keyboard navigation (ArrowLeft/Right/Up/Down, Home/End, PageUp/Down, Enter/Space, Escape) lacks dedicated tests
- minDate/maxDate constraint enforcement is not tested
- Month picker and Year picker sub-views are not tested
- Text input blur parse/revert behavior is not tested
- onBlur callback invocation is not tested
- Shift+PageUp/Down (year navigation) is not implemented in source -- USWDS specifies this
- Focus management after arrow nav (programmatic focus via focusDay) is not tested
