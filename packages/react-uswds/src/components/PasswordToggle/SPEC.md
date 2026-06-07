# PasswordToggle

## User Story

As a form user, I want to toggle password visibility so that I can verify what I typed without risking typos in hidden text.

## Domain Subcomponents

- **Toggle button** — a `<button type="button">` with `aria-controls` and `aria-pressed` that switches the input between `type="password"` and `type="text"`
- **Configurable labels** — `showText` / `hideText` props control the toggle button's visible label to reflect current state
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref

## Task List

### Rendering

| #   | Task                                                   | Test(s)                                                             |
| --- | ------------------------------------------------------ | ------------------------------------------------------------------- |
| 1   | Renders a password input with default "Password" label | `it("renders without crashing with minimal props")`                 |
| 2   | Renders with `type="password"` by default              | `it("renders with password type by default")`                       |
| 3   | Renders controlled value in the native input           | `it("renders controlled value in the native input")`                |
| 4   | Renders label text linked to the input via htmlFor/id  | `it("renders label text and links it to the input via htmlFor/id")` |

### Props / Variants

| #   | Task                                                         | Test(s)                                                                         |
| --- | ------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| 1   | `showText` / `hideText` props customize toggle button labels | `it("toggle button shows custom showText/hideText")`                            |
| 2   | `disabled` prop disables the native input                    | `it("disabled prop makes the native input disabled")`                           |
| 3   | `invalid` prop forces error styling without validation       | -- No dedicated test -- (prop exists and contributes to `hasError` computation) |

### State & Interactions

| #   | Task                                                              | Test(s)                                                                   |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Toggle button changes input type from password to text            | `it("toggle button changes input type from password to text")`            |
| 2   | Toggle button changes input type back to password on second click | `it("toggle button changes input type back to password on second click")` |
| 3   | Fires `onChange` with the string value when user types            | `it("fires onChange with the string value when user types")`              |

### Event Callbacks

| #   | Task                                              | Test(s)                                                      |
| --- | ------------------------------------------------- | ------------------------------------------------------------ |
| 1   | `onChange` receives the new string value          | `it("fires onChange with the string value when user types")` |
| 2   | `onBlur` triggers validation and invokes callback | -- No dedicated test -- (handler exists in source)           |

### Validation / Error Handling

| #   | Task                                                                   | Test(s)                                                                      |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `reportValidity` returns false and shows error when required and empty | `it("reportValidity returns false and shows error when required and empty")` |
| 2   | `reportValidity` returns true when required and value present          | `it("reportValidity returns true when required and value present")`          |
| 3   | `setCustomValidity` message displayed on next `reportValidity` call    | `it("setCustomValidity followed by reportValidity shows custom message")`    |
| 4   | `checkValidity` returns false when required and empty                  | `it("checkValidity returns false when required and empty")`                  |
| 5   | `checkValidity` returns true when required and value present           | `it("checkValidity returns true when required and value present")`           |

### Edge Cases

| #   | Task                                         | Test(s)                                                              |
| --- | -------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Toggle state does not affect the input value | -- No dedicated test -- (implied by controlled component pattern)    |
| 2   | Error clears on change event                 | -- No dedicated test -- (source clears errorMessage in handleChange) |

### Accessibility

| #   | Task                                                                | Test(s)                                                                      |
| --- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `aria-invalid="true"` set when in error state                       | `it("shows aria-invalid=true when in error state")`                          |
| 2   | Toggle button has `aria-controls` pointing to the input id          | -- covered structurally in source; no dedicated assertion                    |
| 3   | Toggle button has `aria-pressed` reflecting current show/hide state | -- covered structurally in source; implied by toggle tests                   |
| 4   | Error message uses `role="alert"`                                   | `it("reportValidity returns false and shows error when required and empty")` |
| 5   | No axe accessibility violations                                     | `it("has no axe accessibility violations")`                                  |
| 6   | Toggle button uses `type="button"` to prevent form submission       | -- covered structurally in source                                            |
