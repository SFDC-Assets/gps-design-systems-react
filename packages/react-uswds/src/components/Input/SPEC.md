# Input

## User Story

As a form user, I want a single-line text input with clear labeling, help text, and validation feedback so that I can enter freeform data and understand any errors immediately.

## Domain Subcomponents

- **Controlled value / onChange pattern** — The component is fully controlled: `value` is rendered from props and `onChange` fires with the raw string on every keystroke.
- **Label association (htmlFor / input id)** — A `<label>` with `htmlFor` pointing to a generated unique input `id` ensures assistive technology can announce the field name.
- **Help text (hint) and aria-describedby linkage** — Optional `helpText` renders a `.usa-hint` div whose `id` is added to `aria-describedby` on the input.
- **Validation API: checkValidity, reportValidity, setCustomValidity via forwardRef** — The imperative handle exposes the three standard validation methods; `reportValidity` triggers visible error rendering.
- **Error state: error message display, aria-invalid, usa-input--error class** — When invalid, an error message with `role="alert"` appears, `aria-invalid="true"` is set, and the input receives the `usa-input--error` class.
- **Disabled state** — The `disabled` prop is forwarded to the native `<input>` element, disabling user interaction.

## Task List

### Rendering

| #   | Task                                             | Test(s)                                              |
| --- | ------------------------------------------------ | ---------------------------------------------------- |
| 1   | Renders a native text input with role="textbox"  | `it("renders without crashing with minimal props")`  |
| 2   | Renders the controlled value in the native input | `it("renders controlled value in the native input")` |

### Props / Variants

| #   | Task                                                  | Test(s)                                                                      |
| --- | ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Supports `type` prop (text, email, tel, number, etc.) | -- No test -- implementation passes `type` to native input                   |
| 2   | Supports `placeholder` prop                           | -- No test -- implementation passes `placeholder` to native input            |
| 3   | Supports `maxLength` and `minLength` props            | -- No test -- implementation converts to Number and passes through           |
| 4   | Supports `pattern` prop for regex validation          | -- No test -- implementation passes `pattern` to native input                |
| 5   | Supports `autoComplete` and `inputMode` props         | -- No test -- implementation passes both to native input                     |
| 6   | Supports `readOnly` prop                              | -- No test -- implementation passes `readOnly` to native input               |
| 7   | Supports `required` prop (native + custom validation) | `it("reportValidity returns false and shows error when required and empty")` |

### State & Interactions

| #   | Task                                                 | Test(s)                                                      |
| --- | ---------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Fires onChange with the string value when user types | `it("fires onChange with the string value when user types")` |
| 2   | Clears error message on change                       | -- Implicit in handleChange logic --                         |
| 3   | Validates on blur when required and empty            | -- No explicit blur test -- implementation calls handleBlur  |

### Event Callbacks

| #   | Task                                               | Test(s)                                                       |
| --- | -------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Calls `onChange` with string value on input change | `it("fires onChange with the string value when user types")`  |
| 2   | Calls `onBlur` callback on blur                    | -- No test -- implementation calls `onBlur?.()` in handleBlur |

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
| 2   | `maxLength`/`minLength` accept string or number types          | -- No test -- implementation calls `Number()` on both               |

### Accessibility

| #   | Task                                                    | Test(s)                                                                      |
| --- | ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Label is associated to input via `htmlFor`/`id`         | `it("renders label text and links it to the input via htmlFor/id")`          |
| 2   | Help text is linked via `aria-describedby`              | `it("renders helpText and sets aria-describedby on the input")`              |
| 3   | `aria-invalid="true"` when in error state               | `it("shows aria-invalid=true when in error state")`                          |
| 4   | `aria-invalid="false"` when not in error state          | -- Implicit in implementation -- always set to "true" or "false"             |
| 5   | Disabled prop disables the native input                 | `it("disabled prop makes the native input disabled")`                        |
| 6   | No axe violations                                       | `it("has no axe accessibility violations")`                                  |
| 7   | Error message uses `role="alert"` for live announcement | `it("reportValidity returns false and shows error when required and empty")` |

### Gaps

- `onBlur` callback prop: implementation fires it but no test asserts it. `-- No test -- [assert onBlur callback is invoked on blur event]`
- Blur-triggered validation: implementation validates on blur but no test asserts error appears on blur. `-- No test -- [assert error message appears after blur when required and empty]`
- `readOnly` prop: no test asserts the input is read-only. `-- No test -- [assert input has readOnly attribute]`
- Tile variant: USWDS does not define a tile variant for text inputs, so N/A.
- `invalid` prop external override: no test asserts that passing `invalid={true}` alone shows error class. `-- No test -- [assert usa-input--error class when invalid=true without validation trigger]`
