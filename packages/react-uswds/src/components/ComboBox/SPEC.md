# ComboBox

## User Story

As a form user, I want a typeahead combo box that filters large option lists as I type so that I can quickly find and select the correct value without scrolling through dozens of items.

## Domain Subcomponents

- **FilterEngine** — ranks options by startsWith-first, then contains-match ordering against the typed query
- **ListboxPanel** — manages the open/closed state of the options list and tracks the visually focused option via activeIndex
- **HiddenNativeSelect** — mirrors the selected value in a hidden `<select>` for native form submission
- **LiveRegion** — announces result count changes to assistive technology via aria-live="polite"
- **ValidationAPI** — exposes checkValidity/reportValidity/setCustomValidity via imperative handle (ref)

## Task List

### Rendering

| #   | Task                                                                          | Test(s)                                                                      |
| --- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Renders a combobox input with minimal props                                   | `it("renders without crashing with minimal props")`                          |
| 2   | Renders controlled value's label text in the input                            | `it("renders controlled value's label in the input")`                        |
| 3   | Renders label element linked to input via htmlFor/id                          | `it("renders label text and links it to the combobox input via htmlFor/id")` |
| 4   | Renders helpText and sets aria-describedby on the combobox                    | `it("renders helpText and sets aria-describedby on the combobox")`           |
| 5   | Renders hidden native select with all options for form submission              | -- No test -- (structural, covered by source review)                         |
| 6   | Options `<ul>` uses HTML `hidden` attribute when list is closed                | `it("options list has hidden attribute when closed")`                        |
| 7   | Options `<ul>` does not have `hidden` attribute when list is open              | `it("options list does not have hidden attribute when open")`                |

### Props / Variants

| #   | Task                                                     | Test(s)                                                 |
| --- | -------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Accepts `options` array of `{ value, label, disabled? }` | (implicitly tested by all option-rendering tests)       |
| 2   | `placeholder` defaults to "--Select--"                   | -- No explicit test -- (visible in source default)      |
| 3   | `disabled` prop disables the combobox input              | `it("disabled prop makes the combobox input disabled")` |
| 4   | `invalid` prop marks aria-invalid externally             | (covered indirectly via error state test)               |
| 5   | `required` prop controls validation behavior             | (covered by reportValidity/checkValidity tests)         |

### State & Interactions

| #   | Task                                                  | Test(s)                                                   |
| --- | ----------------------------------------------------- | --------------------------------------------------------- |
| 1   | Typing text filters the visible options list          | `it("typing filters the options list")`                   |
| 2   | Clicking an option fires onChange with (value, label) | `it("selecting an option fires onChange with the value")` |
| 3   | Focus opens the list                                  | (implicit in filter test setup)                           |
| 4   | Toggle button opens/closes the list                   | -- No explicit test -- covered in source                  |
| 5   | Clear button resets value and fires onChange("", "")  | -- No explicit test -- covered in source                  |

### Keyboard Navigation

| #   | Task                                                 | Test(s)                                                          |
| --- | ---------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | ArrowDown opens the list and highlights first option | `it("ArrowDown opens the list and highlights the first option")` |
| 2   | ArrowDown when open moves activeIndex forward        | -- No explicit test -- (handler present in source)               |
| 3   | ArrowUp when open moves activeIndex backward         | -- No explicit test -- (handler present in source)               |
| 4   | Enter selects the active option                      | -- No explicit test -- (handler present in source)               |
| 5   | Escape closes the list and restores input            | -- No explicit test -- (handler present in source)               |
| 6   | Tab closes the list                                  | -- No explicit test -- (handler present in source)               |
| 7   | Home moves to first option                           | -- No explicit test -- (handler present in source)               |
| 8   | End moves to last option                             | -- No explicit test -- (handler present in source)               |

### Event Callbacks

| #   | Task                                                    | Test(s)                                                   |
| --- | ------------------------------------------------------- | --------------------------------------------------------- |
| 1   | onChange fires with (value, label) when option selected | `it("selecting an option fires onChange with the value")` |
| 2   | onBlur fires when focus leaves the component            | -- No explicit test -- (handler present in source)        |

### Validation / Error Handling

| #   | Task                                                                 | Test(s)                                                                      |
| --- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | reportValidity returns false and shows error when required+empty     | `it("reportValidity returns false and shows error when required and empty")` |
| 2   | reportValidity returns true when required+value present              | `it("reportValidity returns true when required and value present")`          |
| 3   | setCustomValidity overrides the default error message                | `it("setCustomValidity followed by reportValidity shows custom message")`    |
| 4   | checkValidity returns false when required+empty (no DOM side effect) | `it("checkValidity returns false when required and empty")`                  |
| 5   | checkValidity returns true when required+value present               | `it("checkValidity returns true when required and value present")`           |
| 6   | aria-invalid is "true" when in error state                           | `it("shows aria-invalid=true when in error state")`                          |

### Edge Cases

| #   | Task                                                                                    | Test(s)                                                |
| --- | --------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Disabled options cannot be selected (aria-disabled, skipped in selectByIndex)           | -- No explicit test -- (source gating present)         |
| 2   | Empty options array renders empty listbox without error                                 | -- No explicit test -- (source handles gracefully)     |
| 3   | Blur while list is open to a related element within the listbox does not close the list | -- No explicit test -- (relatedTarget check in source) |

### Accessibility

| #   | Task                                                                | Test(s)                                              |
| --- | ------------------------------------------------------------------- | ---------------------------------------------------- |
| 1   | No axe violations                                                   | `it("has no axe accessibility violations")`          |
| 2   | role="combobox" on input, role="listbox" on ul, role="option" on li | (structural, verified by query methods in tests)     |
| 3   | aria-expanded reflects open state                                   | -- No explicit assertion test -- (source sets it)    |
| 4   | aria-activedescendant points to focused option ID                   | -- No explicit assertion test -- (source sets it)    |
| 5   | aria-live="polite" region announces result count                    | -- No explicit assertion test -- (source renders it) |
| 6   | aria-selected on the currently selected option                      | -- No explicit assertion test -- (source sets it)    |

## Spec Conformance

- The options `<ul>` uses the HTML `hidden` attribute (`hidden={!open}`) to hide the list when the combo box is closed. This replaces a previously used non-existent CSS class (`usa-combo-box__list--hidden`) and ensures the list is properly hidden from both visual display and the accessibility tree.

### Gaps (USWDS requirements without test coverage)

- `filterOptions` startsWith-priority ordering is not directly unit tested
- ArrowUp, Enter, Escape, Tab, Home, End keyboard behaviors lack dedicated tests
- Toggle and Clear button click interactions lack dedicated tests
- onBlur callback invocation is not tested
- Disabled option click prevention is not tested
- aria-activedescendant value correctness during keyboard nav is not tested
- aria-live region text content ("N results available" / "No results found") is not asserted
