# CharacterCount

## User Story

As a form user, I want to see how many characters I have remaining (or how many I am over the limit) so that I can compose text that fits within required constraints.

## Domain Subcomponents

- **Character counter** — live `aria-live="polite"` region showing "X characters remaining" or "X characters over limit"
- **Input type toggle** — renders either `<input type="text">` or `<textarea>` based on `inputType` prop
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref

## Task List

### Rendering

| #   | Task                                                  | Test(s)                                                             |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Renders a textbox element with minimal/no props       | `it("renders without crashing with minimal props")`                 |
| 2   | Renders controlled value in the native input          | `it("renders controlled value in the native input")`                |
| 3   | Renders label text linked to the input via htmlFor/id | `it("renders label text and links it to the input via htmlFor/id")` |
| 4   | Renders helpText                                      | `it("renders helpText")`                                            |
| 5   | Shows remaining character count text                  | `it("shows remaining character count")`                             |
| 6   | Shows over-limit text when value exceeds maxLength    | `it("shows over limit text when value exceeds maxLength")`          |

### Props / Variants

| #   | Task                                                                     | Test(s)                                               |
| --- | ------------------------------------------------------------------------ | ----------------------------------------------------- |
| 1   | `inputType="textarea"` renders a `<textarea>` element                    | `it("renders as textarea when inputType=textarea")`   |
| 2   | `inputType="input"` (default) renders an `<input>` element               | `it("renders without crashing with minimal props")`   |
| 3   | `maxLength` controls the character budget and native maxLength attribute | `it("shows remaining character count")`               |
| 4   | `disabled` prop disables the native input                                | `it("disabled prop makes the native input disabled")` |

### State & Interactions

| #   | Task                                                             | Test(s)                                                      |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Fires `onChange` with the string value when user types           | `it("fires onChange with the string value when user types")` |
| 2   | Character count updates reactively based on current value length | `it("shows remaining character count")`                      |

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

| #   | Task                                                                                           | Test(s)                                                    |
| --- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | Counter shows "0 characters remaining" at exactly maxLength                                    | -- No dedicated test -- (logic in `getStatusText`)         |
| 2   | Singular form "1 character remaining" when exactly 1 remains                                   | -- No dedicated test -- (logic in `getStatusText`)         |
| 3   | Over-limit count computed as negative remaining (allows typing past maxLength for UX feedback) | `it("shows over limit text when value exceeds maxLength")` |

### Accessibility

| #   | Task                                                                              | Test(s)                                                                                 |
| --- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | `aria-invalid="true"` set when in error state                                     | `it("shows aria-invalid=true when in error state")`                                     |
| 2   | Character count status uses `aria-live="polite"` for screen reader announcements  | -- covered structurally in source; no dedicated assertion                               |
| 3   | Input has `aria-describedby` pointing to the status message (and hint if present) | -- covered structurally in source                                                       |
| 4   | Error message uses `role="alert"`                                                 | `it("reportValidity returns false and shows error when required and empty")`            |
| 5   | No axe accessibility violations                                                   | `it("has no axe accessibility violations")`                                             |
| 6   | Status text announces over-limit state to assistive technology                    | -- No dedicated test -- (aria-live region content changes; covered by source structure) |
