# InputPrefixSuffix

## User Story

As a form user, I want to see visual context (like "$" or "lbs") attached to an input field so that I understand what unit or format is expected without it being part of my entered value.

## Domain Subcomponents

- **Prefix element** — a `div.usa-input-prefix` with `aria-hidden="true"` rendering purely visual leading text
- **Suffix element** — a `div.usa-input-suffix` with `aria-hidden="true"` rendering purely visual trailing text
- **Input group wrapper** — `div.usa-input-group` container with optional size modifier classes (`--sm`, `--lg`)
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref

## Task List

### Rendering

| #   | Task                                         | Test(s)                                              |
| --- | -------------------------------------------- | ---------------------------------------------------- |
| 1   | Renders a textbox element with minimal props | `it("renders without crashing with minimal props")`  |
| 2   | Renders controlled value in the native input | `it("renders controlled value in the native input")` |
| 3   | Renders prefix text                          | `it("renders prefix text")`                          |
| 4   | Renders suffix text                          | `it("renders suffix text")`                          |

### Props / Variants

| #   | Task                                                    | Test(s)                                                    |
| --- | ------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | `ariaLabel` prop sets `aria-label` on the native input  | `it("ariaLabel prop sets aria-label on the native input")` |
| 2   | `disabled` prop disables the native input               | `it("disabled prop makes the native input disabled")`      |
| 3   | `size="sm"` adds `usa-input-group--sm` class to wrapper | -- No dedicated test -- (logic in source)                  |
| 4   | `size="lg"` adds `usa-input-group--lg` class to wrapper | -- No dedicated test -- (logic in source)                  |
| 5   | `readOnly` prop makes the input read-only               | -- No dedicated test -- (prop forwarded in source)         |
| 6   | `invalid` prop forces error styling externally          | -- No dedicated test -- (prop contributes to `hasError`)   |
| 7   | `placeholder` prop forwarded to the input               | -- No dedicated test -- (prop forwarded in source)         |

### State & Interactions

| #   | Task                                                   | Test(s)                                                      |
| --- | ------------------------------------------------------ | ------------------------------------------------------------ |
| 1   | Fires `onChange` with the string value when user types | `it("fires onChange with the string value when user types")` |

### Event Callbacks

| #   | Task                                                                 | Test(s)                                                      |
| --- | -------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | `onChange` receives the raw input value (prefix/suffix not included) | `it("fires onChange with the string value when user types")` |
| 2   | `onBlur` triggers validation and invokes callback                    | -- No dedicated test -- (handler exists in source)           |

### Validation / Error Handling

| #   | Task                                                                   | Test(s)                                                                      |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `reportValidity` returns false and shows error when required and empty | `it("reportValidity returns false and shows error when required and empty")` |
| 2   | `reportValidity` returns true when required and value present          | `it("reportValidity returns true when required and value present")`          |
| 3   | `setCustomValidity` message displayed on next `reportValidity` call    | `it("setCustomValidity followed by reportValidity shows custom message")`    |
| 4   | `checkValidity` returns false when required and empty                  | `it("checkValidity returns false when required and empty")`                  |
| 5   | `checkValidity` returns true when required and value present           | `it("checkValidity returns true when required and value present")`           |

### Edge Cases

| #   | Task                                                                  | Test(s)                                                   |
| --- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Prefix/suffix not rendered when their prop is empty string            | -- No dedicated test -- (conditional rendering in source) |
| 2   | No label element rendered (uses `ariaLabel` instead of visible label) | -- Implied by source structure; no `<label>` in output    |

### Accessibility

| #   | Task                                                                          | Test(s)                                                                      |
| --- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | `aria-invalid="true"` set when in error state                                 | `it("shows aria-invalid=true when in error state")`                          |
| 2   | Prefix/suffix elements have `aria-hidden="true"` (not read by screen readers) | -- covered structurally in source; no dedicated assertion                    |
| 3   | `aria-label` provides accessible name when no visible label exists            | `it("ariaLabel prop sets aria-label on the native input")`                   |
| 4   | Error message uses `role="alert"`                                             | `it("reportValidity returns false and shows error when required and empty")` |
| 5   | Error message linked via `aria-describedby`                                   | -- covered structurally in source                                            |
| 6   | No axe accessibility violations                                               | `it("has no axe accessibility violations")`                                  |
