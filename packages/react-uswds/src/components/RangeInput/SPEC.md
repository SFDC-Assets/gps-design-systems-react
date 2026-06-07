# RangeInput

## User Story

As a form user, I want to select a numeric value within a defined range using a slider so that I can quickly choose a value without manual text entry.

## Domain Subcomponents

- **Slider control** — native `<input type="range">` with min/max/step constraints
- **Value display** — visual `aria-hidden` span showing the current numeric value alongside the slider
- **Aria value text** — optional `aria-valuetext` providing a unit-annotated reading for screen readers (e.g., "50 %")
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref

## Task List

### Rendering

| #   | Task                                                   | Test(s)                                                              |
| --- | ------------------------------------------------------ | -------------------------------------------------------------------- |
| 1   | Renders a slider element with minimal/no props         | `it("renders without crashing with minimal props")`                  |
| 2   | Renders the controlled value in the native range input | `it("renders controlled value in the native range input")`           |
| 3   | Renders label text linked to the slider via htmlFor/id | `it("renders label text and links it to the slider via htmlFor/id")` |
| 4   | Renders current value in a visual span (aria-hidden)   | -- covered in source; no dedicated test assertion on the span text   |

### Props / Variants

| #   | Task                                                     | Test(s)                                                  |
| --- | -------------------------------------------------------- | -------------------------------------------------------- |
| 1   | `min`, `max`, `step` props forwarded to the native input | -- No dedicated test -- (props passed through in source) |
| 2   | `textUnit` prop sets `aria-valuetext` on the slider      | `it("textUnit prop sets aria-valuetext on the slider")`  |
| 3   | `disabled` prop disables the native slider               | `it("disabled prop makes the native slider disabled")`   |

### State & Interactions

| #   | Task                                                              | Test(s)                                                                  |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | Fires `onChange` with the string value when user moves the slider | `it("fires onChange with the string value when user changes the range")` |

### Event Callbacks

| #   | Task                                              | Test(s)                                                                  |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | `onChange` receives the new value as a string     | `it("fires onChange with the string value when user changes the range")` |
| 2   | `onBlur` triggers validation and invokes callback | -- No dedicated test -- (handler exists in source)                       |

### Validation / Error Handling

| #   | Task                                                             | Test(s)                                                                                           |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | `reportValidity` returns true when value is present              | `it("reportValidity returns true when value is present")`                                         |
| 2   | `setCustomValidity` message displayed when required and empty    | `it("setCustomValidity followed by reportValidity shows custom message when required and empty")` |
| 3   | `checkValidity` returns true when value is present               | `it("checkValidity returns true when value is present")`                                          |
| 4   | Error message rendered with `role="alert"` when validation fails | `it("setCustomValidity followed by reportValidity shows custom message when required and empty")` |

### Edge Cases

| #   | Task                                                                                                                    | Test(s)                                                                                           |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1   | Range input always has a value (browser default behavior) so required validation only triggers on explicit empty string | `it("setCustomValidity followed by reportValidity shows custom message when required and empty")` |

### Accessibility

| #   | Task                                                               | Test(s)                                                                  |
| --- | ------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 1   | `aria-invalid="true"` set when in error state after reportValidity | `it("shows aria-invalid=true when in error state after reportValidity")` |
| 2   | `aria-valuetext` provides human-readable value with unit           | `it("textUnit prop sets aria-valuetext on the slider")`                  |
| 3   | Error message linked via `aria-describedby`                        | -- covered structurally in source                                        |
| 4   | No axe accessibility violations                                    | `it("has no axe accessibility violations")`                              |
