# ProcessList

## User Story

As a site visitor, I want to see a numbered step-by-step instructional list so that I can understand the sequential process I need to follow.

## Domain Subcomponents

- **ProcessListItem** — a single step containing a required heading and optional body text, rendered as an `<li>` with visual step connectors provided by USWDS CSS

## Task List

### Rendering

| #   | Task                                                | Test(s)                                                    |
| --- | --------------------------------------------------- | ---------------------------------------------------------- |
| 1   | Renders without crashing when no items provided     | `it("renders without crashing")`                           |
| 2   | Applies the `usa-process-list` class                | `it("has the usa-process-list class")`                     |
| 3   | Root element is an `<ol>` (ordered list)            | `it("renders a <ol> element")`                             |
| 4   | Renders all step headings                           | `it("renders all step headings")`                          |
| 5   | Renders step body text when provided                | `it("renders step body text when provided")`               |
| 6   | Does not render a `<p>` element when body is absent | `it("does not render body paragraph when body is absent")` |
| 7   | Renders the correct number of list items            | `it("renders correct number of list items")`               |

### Props / Variants

| #   | Task                                                           | Test(s)                                 |
| --- | -------------------------------------------------------------- | --------------------------------------- |
| 1   | Uses the specified `headingLevel` for step headings (e.g., h3) | `it("uses the specified headingLevel")` |
| 2   | Defaults to `h4` when headingLevel is omitted or invalid       | `it("renders without crashing")`        |

### Edge Cases

| #   | Task                                  | Test(s)                                     |
| --- | ------------------------------------- | ------------------------------------------- |
| 1   | Invalid headingLevel falls back to h4 | No explicit test for invalid value fallback |

### Accessibility

| #   | Task                                              | Test(s)                                              |
| --- | ------------------------------------------------- | ---------------------------------------------------- |
| 1   | No axe violations                                 | `it("has no axe accessibility violations")`          |
| 2   | Ordered list semantics convey step sequence to AT | Covered implicitly by `it("renders a <ol> element")` |
