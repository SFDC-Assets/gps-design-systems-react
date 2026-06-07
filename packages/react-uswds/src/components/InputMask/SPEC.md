# InputMask

## User Story

As a form user, I want to see a formatting hint (mask) for structured data like SSN or phone numbers so that I know the expected input format before I begin typing.

## Domain Subcomponents

- **Mask placeholder** — the `mask` prop is rendered as the native `placeholder` attribute, showing the expected format pattern
- **HTML5 constraint attributes** — `pattern`, `maxLength`, `minLength`, `inputMode`, and `autoComplete` are forwarded for native validation and mobile keyboard optimization
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref

## Task List

### Rendering

| #   | Task                                                  | Test(s)                                                             |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Renders a textbox element with minimal/no props       | `it("renders without crashing with minimal props")`                 |
| 2   | Renders controlled value in the native input          | `it("renders controlled value in the native input")`                |
| 3   | Renders label text linked to the input via htmlFor/id | `it("renders label text and links it to the input via htmlFor/id")` |
| 4   | Mask prop appears as placeholder on the input         | `it("mask prop appears as placeholder on the input")`               |

### Props / Variants

| #   | Task                                                            | Test(s)                                               |
| --- | --------------------------------------------------------------- | ----------------------------------------------------- |
| 1   | `mask` prop sets the placeholder text                           | `it("mask prop appears as placeholder on the input")` |
| 2   | `disabled` prop disables the native input                       | `it("disabled prop makes the native input disabled")` |
| 3   | `readOnly` prop makes the input read-only                       | -- No dedicated test -- (prop forwarded in source)    |
| 4   | `pattern` prop forwarded for native pattern validation          | -- No dedicated test -- (prop forwarded in source)    |
| 5   | `inputMode` prop forwarded for mobile keyboard hints            | -- No dedicated test -- (prop forwarded in source)    |
| 6   | `maxLength` / `minLength` props forwarded as numeric attributes | -- No dedicated test -- (props forwarded in source)   |
| 7   | `autoComplete` prop forwarded for browser autofill              | -- No dedicated test -- (prop forwarded in source)    |

### State & Interactions

| #   | Task                                                   | Test(s)                                                      |
| --- | ------------------------------------------------------ | ------------------------------------------------------------ |
| 1   | Fires `onChange` with the string value when user types | `it("fires onChange with the string value when user types")` |

### Event Callbacks

| #   | Task                                                          | Test(s)                                                      |
| --- | ------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | `onChange` receives the raw string value (no auto-formatting) | `it("fires onChange with the string value when user types")` |
| 2   | `onBlur` triggers validation and invokes callback             | -- No dedicated test -- (handler exists in source)           |

### Validation / Error Handling

| #   | Task                                                                   | Test(s)                                                                      |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `reportValidity` returns false and shows error when required and empty | `it("reportValidity returns false and shows error when required and empty")` |
| 2   | `reportValidity` returns true when required and value present          | `it("reportValidity returns true when required and value present")`          |
| 3   | `setCustomValidity` message displayed on next `reportValidity` call    | `it("setCustomValidity followed by reportValidity shows custom message")`    |
| 4   | `checkValidity` returns false when required and empty                  | `it("checkValidity returns false when required and empty")`                  |
| 5   | `checkValidity` returns true when required and value present           | `it("checkValidity returns true when required and value present")`           |

### Edge Cases

| #   | Task                                                                                                | Test(s)                                                      |
| --- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | No automatic formatting is applied as user types (controlled component — parent handles formatting) | `it("fires onChange with the string value when user types")` |
| 2   | Empty `mask` prop results in no placeholder attribute                                               | -- No dedicated test -- (source uses `mask \|\| undefined`)  |

### Accessibility

| #   | Task                                                | Test(s)                                                                      |
| --- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `aria-invalid="true"` set when in error state       | `it("shows aria-invalid=true when in error state")`                          |
| 2   | Error message linked via `aria-describedby`         | -- covered structurally in source                                            |
| 3   | Error message uses `role="alert"`                   | `it("reportValidity returns false and shows error when required and empty")` |
| 4   | No axe accessibility violations                     | `it("has no axe accessibility violations")`                                  |
| 5   | Input uses `usa-masked` CSS class for USWDS styling | -- covered structurally in source                                            |
