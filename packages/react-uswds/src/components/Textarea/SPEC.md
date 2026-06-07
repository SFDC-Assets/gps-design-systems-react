# Textarea

## User Story

As a form user, I want a multiline text input with clear labeling, help text, and validation feedback so that I can enter longer freeform content and understand any errors immediately.

## Domain Subcomponents

- **Controlled value / onChange pattern** — The component is fully controlled: `value` is rendered from props and `onChange` fires with the raw string on every keystroke.
- **Label association (htmlFor / input id)** — A `<label>` with `htmlFor` pointing to a generated unique textarea `id` ensures assistive technology can announce the field name.
- **Help text (hint) and aria-describedby linkage** — Optional `helpText` renders a `.usa-hint` div whose `id` is added to `aria-describedby` on the textarea.
- **Validation API: checkValidity, reportValidity, setCustomValidity via forwardRef** — The imperative handle exposes the three standard validation methods; `reportValidity` triggers visible error rendering.
- **Error state: error message display, aria-invalid, usa-input--error class** — When invalid, an error message with `role="alert"` appears, `aria-invalid="true"` is set, and the textarea receives the `usa-input--error` class.
- **Disabled state** — The `disabled` prop is forwarded to the native `<textarea>` element, disabling user interaction.

## Task List

### Rendering

| #   | Task                                                | Test(s)                                                 |
| --- | --------------------------------------------------- | ------------------------------------------------------- |
| 1   | Renders a native textarea with role="textbox"       | `it("renders without crashing with minimal props")`     |
| 2   | Renders the controlled value in the native textarea | `it("renders controlled value in the native textarea")` |

### Props / Variants

| #   | Task                                                | Test(s)                                                                      |
| --- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `rows` prop controls initial height (defaults to 4) | -- No test -- implementation passes `Number(rows)` to native textarea        |
| 2   | `cols` prop controls width                          | -- No test -- implementation passes `Number(cols)` to native textarea        |
| 3   | `maxLength` prop limits character count             | -- No test -- implementation passes `Number(maxLength)` to native textarea   |
| 4   | `placeholder` prop renders placeholder text         | -- No test -- implementation passes `placeholder` to native textarea         |
| 5   | `readOnly` prop makes the textarea read-only        | -- No test -- implementation passes `readOnly` to native textarea            |
| 6   | `required` prop enables validation                  | `it("reportValidity returns false and shows error when required and empty")` |

### State & Interactions

| #   | Task                                                 | Test(s)                                                      |
| --- | ---------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Fires onChange with the string value when user types | `it("fires onChange with the string value when user types")` |
| 2   | Clears error message on change                       | -- Implicit in handleChange logic --                         |
| 3   | Validates on blur when required and empty            | -- No explicit blur test -- implementation calls handleBlur  |

### Event Callbacks

| #   | Task                                                  | Test(s)                                                       |
| --- | ----------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Calls `onChange` with string value on textarea change | `it("fires onChange with the string value when user types")`  |
| 2   | Calls `onBlur` callback on blur                       | -- No test -- implementation calls `onBlur?.()` in handleBlur |

### Validation / Error Handling

| #   | Task                                                                             | Test(s)                                                                                |
| --- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 1   | `reportValidity` returns false and shows error when required and empty           | `it("reportValidity returns false and shows error when required and empty")`           |
| 2   | `reportValidity` returns true and shows no error when required and value present | `it("reportValidity returns true and shows no error when required and value present")` |
| 3   | `setCustomValidity` followed by `reportValidity` shows custom message            | `it("setCustomValidity followed by reportValidity shows custom message")`              |
| 4   | `checkValidity` returns false when required and empty                            | `it("checkValidity returns false when required and empty")`                            |
| 5   | `checkValidity` returns true when required and value present                     | `it("checkValidity returns true when required and value present")`                     |
| 6   | Error message renders with `role="alert"`                                        | `it("reportValidity returns false and shows error when required and empty")`           |
| 7   | Error message id is included in `aria-describedby`                               | -- Implicit in computeAriaDescribedBy logic --                                         |

### Edge Cases

| #   | Task                                                           | Test(s)                                                             |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | `invalid` prop forces error styling without validation trigger | -- No dedicated test -- implementation uses `invalid` in `hasError` |
| 2   | `rows` and `cols` accept string or number types                | -- No test -- implementation calls `Number()` on both               |
| 3   | `maxLength` accepts string or number types                     | -- No test -- implementation calls `Number()` on it                 |

### Accessibility

| #   | Task                                                    | Test(s)                                                                      |
| --- | ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Label is associated to textarea via `htmlFor`/`id`      | `it("renders label text and links it to the textarea via htmlFor/id")`       |
| 2   | Help text is linked via `aria-describedby`              | `it("renders helpText and sets aria-describedby on the textarea")`           |
| 3   | `aria-invalid="true"` when in error state               | `it("shows aria-invalid=true when in error state")`                          |
| 4   | `aria-invalid="false"` when not in error state          | -- Implicit in implementation -- always set to "true" or "false"             |
| 5   | Disabled prop disables the native textarea              | `it("disabled prop makes the native textarea disabled")`                     |
| 6   | No axe violations                                       | `it("has no axe accessibility violations")`                                  |
| 7   | Error message uses `role="alert"` for live announcement | `it("reportValidity returns false and shows error when required and empty")` |

### Gaps

- `onBlur` callback prop: implementation fires it but no test asserts it. `-- No test -- [assert onBlur callback is invoked on blur event]`
- Blur-triggered validation: implementation validates on blur but no test asserts error appears on blur. `-- No test -- [assert error message appears after blur when required and empty]`
- `readOnly` prop: no test asserts the textarea is read-only. `-- No test -- [assert textarea has readOnly attribute]`
- `rows` prop default value: no test asserts the default 4 rows. `-- No test -- [assert textarea renders with rows=4 by default]`
- `invalid` prop external override: no test asserts that passing `invalid={true}` alone shows error class. `-- No test -- [assert usa-input--error class when invalid=true without validation trigger]`
- Character count integration: USWDS pairs textarea with a character count component. No integration test exists. `-- No test -- [assert character count is announced via aria-describedby when CharacterCount wraps Textarea]`
