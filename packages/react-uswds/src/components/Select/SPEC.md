# Select

## User Story

As a form user, I want a dropdown selector with accessible labeling and validation so that I can choose from a predefined list of options without ambiguity.

## Domain Subcomponents

- **Controlled value / onChange pattern** — The component is fully controlled: `value` renders the selected option and `onChange` fires with the selected option's string value.
- **Label association (htmlFor / input id)** — A `<label>` with `htmlFor` pointing to a generated unique select `id` ensures assistive technology can announce the field name.
- **Help text (hint) and aria-describedby linkage** — Optional `helpText` renders a `.usa-hint` div whose `id` is added to `aria-describedby` on the select.
- **Validation API: checkValidity, reportValidity, setCustomValidity via forwardRef** — The imperative handle exposes the three standard validation methods; `reportValidity` triggers visible error rendering.
- **Error state: error message display, aria-invalid, usa-input--error class** — When invalid, an error message with `role="alert"` appears, `aria-invalid="true"` is set, and the select receives the `usa-input--error` class.
- **Disabled state** — The `disabled` prop is forwarded to the native `<select>` element, disabling user interaction.
- **Options rendering** — Accepts options as an `OptionItem[]` array or a JSON string; parses and renders `<option>` elements with value/label pairs.

## Task List

### Rendering

| #   | Task                                                    | Test(s)                                                         |
| --- | ------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | Renders a native select with role="combobox"            | `it("renders without crashing with minimal props")`             |
| 2   | Renders the controlled value in the native select       | `it("renders controlled value in the native select")`           |
| 3   | Options from the options prop render as option elements | `it("options from the options prop render as option elements")` |

### Props / Variants

| #   | Task                                                  | Test(s)                                                                      |
| --- | ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Accepts options as an `OptionItem[]` array            | `it("options from the options prop render as option elements")`              |
| 2   | Accepts options as a JSON string                      | -- No dedicated test -- implementation calls `parseOptionsJson`              |
| 3   | Supports `required` prop (native + custom validation) | `it("reportValidity returns false and shows error when required and empty")` |

### State & Interactions

| #   | Task                                                             | Test(s)                                                                  |
| --- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | Fires onChange with the string value when user selects an option | `it("fires onChange with the string value when user selects an option")` |
| 2   | Clears error message on change                                   | -- Implicit in handleChange logic --                                     |
| 3   | Validates on blur when required and empty                        | -- No explicit blur test -- implementation calls handleBlur              |

### Event Callbacks

| #   | Task                                                   | Test(s)                                                                  |
| --- | ------------------------------------------------------ | ------------------------------------------------------------------------ |
| 1   | Calls `onChange` with string value on selection change | `it("fires onChange with the string value when user selects an option")` |
| 2   | Calls `onBlur` callback on blur                        | -- No test -- implementation calls `onBlur?.()` in handleBlur            |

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

| #   | Task                                                                      | Test(s)                                                                        |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | `invalid` prop forces error styling without validation trigger            | -- No dedicated test -- implementation uses `invalid` in `hasError`            |
| 2   | Empty or invalid JSON string for options gracefully results in no options | -- No test -- implementation calls `parseOptionsJson`                          |
| 3   | `decorateOptions` marks the selected option                               | -- No test -- implementation calls `decorateOptions(parsedOptions, valueProp)` |

### Accessibility

| #   | Task                                                    | Test(s)                                                                      |
| --- | ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Label is associated to select via `htmlFor`/`id`        | `it("renders label text and links it to the select via htmlFor/id")`         |
| 2   | Help text is linked via `aria-describedby`              | `it("renders helpText and sets aria-describedby on the select")`             |
| 3   | `aria-invalid="true"` when in error state               | `it("shows aria-invalid=true when in error state")`                          |
| 4   | `aria-invalid="false"` when not in error state          | -- Implicit in implementation -- always set to "true" or "false"             |
| 5   | Disabled prop disables the native select                | `it("disabled prop makes the native select disabled")`                       |
| 6   | No axe violations                                       | `it("has no axe accessibility violations")`                                  |
| 7   | Error message uses `role="alert"` for live announcement | `it("reportValidity returns false and shows error when required and empty")` |

### Gaps

- `onBlur` callback prop: implementation fires it but no test asserts it. `-- No test -- [assert onBlur callback is invoked on blur event]`
- Blur-triggered validation: implementation validates on blur but no test asserts error appears on blur. `-- No test -- [assert error message appears after blur when required and empty]`
- JSON string options parsing: no test asserts that passing a JSON string for options works. `-- No test -- [assert options render correctly from JSON string input]`
- `invalid` prop external override: no test asserts that passing `invalid={true}` alone shows error class. `-- No test -- [assert usa-input--error class when invalid=true without validation trigger]`
- Default placeholder option: USWDS recommends a "- Select -" placeholder option. `-- No test -- [assert a disabled placeholder option is rendered by default when no value is selected]`
