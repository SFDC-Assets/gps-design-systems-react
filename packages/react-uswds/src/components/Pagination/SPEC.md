# Pagination

## User Story

As a user browsing paged content, I want previous/next and numbered page controls so that I can navigate between pages predictably.

## Domain Subcomponents

- **PreviousArrow** — A link shown when `currentPage > 1`, navigates to the prior page. Hidden on page 1.
- **NextArrow** — A link shown when the current page is not the last (or when `unbounded=true`), navigates to the next page.
- **PageButton** — A numbered link for a specific page; the current page is marked with `aria-current="page"`.
- **Overflow** — An ellipsis indicator ("...") for non-visible pages when the total exceeds the visible window (MAX_VISIBLE=7).

## Task List

### Rendering

| #   | Task                                              | Test(s)                                                                |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Renders a `<nav>` with class `usa-pagination`     | `it("renders without crashing")`, `it("has the usa-pagination class")` |
| 2   | Renders numbered page buttons                     | `it("renders page number buttons")`                                    |
| 3   | Marks the current page with `aria-current="page"` | `it("marks current page with aria-current=page")`                      |

### Props / Variants

| #   | Task                                                              | Test(s)                                        |
| --- | ----------------------------------------------------------------- | ---------------------------------------------- |
| 1   | Does not show Previous link when `currentPage=1`                  | `it("does not show Previous link on page 1")`  |
| 2   | Shows Previous link when `currentPage > 1`                        | `it("shows Previous link when not on page 1")` |
| 3   | Does not show Next link when on the last page                     | `it("does not show Next link on last page")`   |
| 4   | Shows Next link when not on the last page                         | `it("shows Next link when not on last page")`  |
| 5   | Always shows Next when `unbounded=true` (cursor-based pagination) | `it("always shows Next when unbounded=true")`  |

### Event Callbacks

| #   | Task                                                          | Test(s)                                                                |
| --- | ------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Clicking Next calls `onPageChange` with `currentPage + 1`     | `it("calls onPageChange with next page when Next is clicked")`         |
| 2   | Clicking Previous calls `onPageChange` with `currentPage - 1` | `it("calls onPageChange with previous page when Previous is clicked")` |
| 3   | Clicking a page number calls `onPageChange` with that page    | `it("calls onPageChange when a page number is clicked")`               |

### Edge Cases

| #   | Task                                                                      | Test(s)                                                          |
| --- | ------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Renders without crashing with default props (totalPages=1, currentPage=1) | `it("renders without crashing")`                                 |
| 2   | When totalPages > 7, overflow ellipsis indicators appear                  | -- No explicit test -- structural guarantee via `buildPageItems` |
| 3   | Non-finite or negative currentPage/totalPages are clamped to 1            | -- No explicit test -- covered by `Math.max(1, ...)` in source   |

### Accessibility

| #   | Task                                                        | Test(s)                                                                                     |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 1   | `<nav>` has `aria-label="Pagination"` by default            | `it("has no axe accessibility violations")`                                                 |
| 2   | Each page button has an aria-label of "Page N"              | `it("renders page number buttons")`                                                         |
| 3   | SVG icons have `aria-hidden="true"` and `focusable={false}` | -- structural guarantee in source --                                                        |
| 4   | Overflow indicators have descriptive `aria-label`           | -- structural guarantee in source (`aria-label="ellipsis indicating non-visible pages"`) -- |
| 5   | No axe accessibility violations                             | `it("has no axe accessibility violations")`                                                 |
