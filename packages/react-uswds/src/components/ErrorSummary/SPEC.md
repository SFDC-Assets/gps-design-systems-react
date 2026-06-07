# ErrorSummary

## User Story

As a form user, I want a consolidated list of validation errors at the top of the form so that I can quickly identify and navigate to each field that needs correction.

## Domain Subcomponents

- **ErrorItem** — a single error entry pairing a human-readable message with the `fieldId` of the failing input, rendered as an anchor link

## Task List

### Rendering

| #   | Task                                                                  | Test(s)                                                         |
| --- | --------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | Renders nothing when errors array is empty                            | `it("renders nothing when errors array is empty")`              |
| 2   | Renders nothing when errors prop is omitted                           | `it("renders nothing when errors prop is omitted")`             |
| 3   | Renders the container when errors are present                         | `it("renders when errors are present")`                         |
| 4   | Applies the `usa-error-summary` class                                 | `it("has the usa-error-summary class")`                         |
| 5   | Renders the default heading "There is a problem"                      | `it("renders the default heading")`                             |
| 6   | Renders all error messages as anchor links                            | `it("renders all error messages as links")`                     |
| 7   | Each error link href points to the corresponding field by fragment id | `it("each error link points to the corresponding field by id")` |

### Props / Variants

| #   | Task                                                    | Test(s)                          |
| --- | ------------------------------------------------------- | -------------------------------- |
| 1   | Accepts a custom `heading` prop to override the default | `it("renders a custom heading")` |

### Edge Cases

| #   | Task                                                      | Test(s)                                                                                                 |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1   | Renders nothing (returns null) for undefined/empty errors | `it("renders nothing when errors array is empty")`, `it("renders nothing when errors prop is omitted")` |

### Accessibility

| #   | Task                                                                     | Test(s)                                                        |
| --- | ------------------------------------------------------------------------ | -------------------------------------------------------------- |
| 1   | Container has `role="alert"` so screen readers announce on appearance    | `it("uses role=alert so screen readers announce the summary")` |
| 2   | Container has `tabIndex={-1}` for programmatic focus after failed submit | No test -- the attribute exists in source but is not asserted  |
| 3   | No axe violations                                                        | `it("has no axe accessibility violations")`                    |
