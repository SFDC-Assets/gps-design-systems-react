# Search

## User Story

As a site visitor, I want a search form with a text input and submit button so that I can quickly find information across the site.

## Domain Subcomponents

- **SearchInput** — a controlled `<input type="search">` with a visually hidden `<label>` for accessibility
- **SearchButton** — the submit button whose text rendering varies by size variant (screen-reader-only for small, visible for medium/big)

## Task List

### Rendering

| #   | Task                                       | Test(s)                                          |
| --- | ------------------------------------------ | ------------------------------------------------ |
| 1   | Renders without crashing                   | `it("renders without crashing")`                 |
| 2   | Applies the `usa-search` class             | `it("has the usa-search class")`                 |
| 3   | Renders the search input                   | `it("renders the search input")`                 |
| 4   | Renders the submit button                  | `it("renders the submit button")`                |
| 5   | Uses `defaultValue` as initial input value | `it("uses defaultValue as initial input value")` |

### Props / Variants

| #   | Task                                                      | Test(s)                                                       |
| --- | --------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Applies `usa-search--big` class for big size              | `it("applies usa-search--big class for big size")`            |
| 2   | No size modifier class for medium (default) size          | `it("applies no size modifier for medium (default) size")`    |
| 3   | Uses custom `buttonText` on the submit button             | `it("uses custom buttonText on the submit button")`           |
| 4   | Small size renders button text as screen-reader-only span | No explicit test for `usa-sr-only` class on small button text |

### State & Interactions

| #   | Task                                             | Test(s)                                           |
| --- | ------------------------------------------------ | ------------------------------------------------- |
| 1   | Input value updates on change (controlled state) | `it("calls onChange as the input value changes")` |

### Event Callbacks

| #   | Task                                                     | Test(s)                                                      |
| --- | -------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | `onSearch` fires with the current value on form submit   | `it("calls onSearch with the current value on form submit")` |
| 2   | `onChange` fires with the new value as the input changes | `it("calls onChange as the input value changes")`            |

### Edge Cases

| #   | Task                                                        | Test(s)                                                                                                  |
| --- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1   | Form submit calls `preventDefault` to avoid page navigation | Implicitly covered by `it("calls onSearch with the current value on form submit")` (no navigation error) |
| 2   | Invalid size value falls back to medium class               | No explicit test for invalid size fallback                                                               |

### Accessibility

| #   | Task                                                              | Test(s)                                      |
| --- | ----------------------------------------------------------------- | -------------------------------------------- |
| 1   | No axe violations                                                 | `it("has no axe accessibility violations")`  |
| 2   | Form has `role="search"`                                          | No explicit test for role="search" attribute |
| 3   | Input has a visually hidden `<label>` associated via `htmlFor`    | No explicit test for label-input association |
| 4   | Wrapping `<section>` has `aria-label` for landmark identification | No explicit test for section aria-label      |
