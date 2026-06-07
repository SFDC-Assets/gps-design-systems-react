# FileInput

## User Story

As a form user, I want to upload files via a standard file input with optional type restrictions so that I can submit documents in the accepted formats.

## Domain Subcomponents

- **Accept filter** — client-side MIME/extension validation that rejects files not matching the `accept` attribute (UX convenience only; server must re-validate)
- **Validation API** — imperative `checkValidity` / `reportValidity` / `setCustomValidity` exposed via ref for form-level orchestration
- **Error announcement** — inline error message rendered with `role="alert"` and linked via `aria-describedby`

## Task List

### Rendering

| #   | Task                                                  | Test(s)                                                             |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Renders a file input element with minimal/no props    | `it("renders without crashing with minimal props")`                 |
| 2   | Renders label text linked to the input via htmlFor/id | `it("renders label text and links it to the input via htmlFor/id")` |
| 3   | Renders helpText hint below the label                 | `it("renders helpText")`                                            |

### Props / Variants

| #   | Task                                                              | Test(s)                                                    |
| --- | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | `multiple` prop allows multi-file selection on the native input   | -- No test -- covered by prop passthrough                  |
| 2   | `accept` prop is forwarded to the native input's accept attribute | -- inferred from source; no dedicated test                 |
| 3   | `disabled` prop disables the native file input                    | `it("disabled prop makes the native file input disabled")` |

### State & Interactions

| #   | Task                                                                              | Test(s)                                                          |
| --- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Fires `onChange` callback with the FileList when a file is selected               | `it("fires onChange with the FileList when a file is selected")` |
| 2   | Fires `onValidationError` with rejected filenames when files don't match `accept` | -- No dedicated test -- (logic exists in source)                 |

### Event Callbacks

| #   | Task                                          | Test(s)                                                          |
| --- | --------------------------------------------- | ---------------------------------------------------------------- |
| 1   | `onChange` receives FileList or null          | `it("fires onChange with the FileList when a file is selected")` |
| 2   | `onBlur` is called when the input loses focus | -- No dedicated test -- (handler exists in source)               |

### Validation / Error Handling

| #   | Task                                                                   | Test(s)                                                                                 |
| --- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | `checkValidity` returns false when required and no file selected       | `it("checkValidity returns false when required and no file selected")`                  |
| 2   | `checkValidity` returns true when not required                         | `it("checkValidity returns true when not required")`                                    |
| 3   | `reportValidity` returns false and shows error when required and empty | `it("reportValidity returns false and shows error when required and no file selected")` |
| 4   | `setCustomValidity` message displayed on next `reportValidity` call    | `it("setCustomValidity followed by reportValidity shows custom message")`               |

### Edge Cases

| #   | Task                                                                                       | Test(s)                                                              |
| --- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 1   | Accept filter handles extension tokens (`.pdf`), wildcard MIME (`image/*`), and exact MIME | -- No dedicated test -- (logic in `acceptsFile` helper)              |
| 2   | Selecting a valid file after an error clears the error message                             | -- No dedicated test -- (source clears errorMessage in handleChange) |

### Accessibility

| #   | Task                                                    | Test(s)                                                                                 |
| --- | ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 1   | `aria-invalid="true"` set when in error state           | `it("shows aria-invalid=true when in error state")`                                     |
| 2   | Error message linked to input via `aria-describedby`    | -- covered structurally in source; verified indirectly by axe test                      |
| 3   | Error message uses `role="alert"` for live announcement | `it("reportValidity returns false and shows error when required and no file selected")` |
| 4   | No axe accessibility violations                         | `it("has no axe accessibility violations")`                                             |
| 5   | Drag-and-drop interaction for file selection            | -- Not implemented in this component (USWDS JS enhancement) --                          |
