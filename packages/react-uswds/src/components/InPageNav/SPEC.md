# InPageNav

## User Story

As a reader of a long page, I want anchor links to each section so that I can jump directly to the content I need without scrolling through the entire page.

## Domain Subcomponents

- **NavHeading** — A configurable heading element (h2-h4) displaying the nav title (default: "On this page").
- **NavLink (top-level)** — An anchor link to a page section, rendered with `usa-in-page-nav__item` class.
- **NavLink (sub-item)** — An anchor link representing a sub-heading, rendered with the additional `usa-in-page-nav__item--sub-item` modifier class.

## Task List

### Rendering

| #   | Task                                                       | Test(s)                                                                 |
| --- | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Renders an `<aside>` with class `usa-in-page-nav`          | `it("renders without crashing")`, `it("has the usa-in-page-nav class")` |
| 2   | Renders the default heading "On this page"                 | `it("renders the default title 'On this page'")`                        |
| 3   | Renders nav links for each item                            | `it("renders nav links for each item")`                                 |
| 4   | Each link points to the correct href (fragment identifier) | `it("each link points to the correct href")`                            |

### Props / Variants

| #   | Task                                                                           | Test(s)                                                  |
| --- | ------------------------------------------------------------------------------ | -------------------------------------------------------- |
| 1   | Renders a custom `titleText`                                                   | `it("renders a custom titleText")`                       |
| 2   | Accepts `items` as a pre-parsed array                                          | `it("renders nav links for each item")`                  |
| 3   | Accepts `items` as a JSON string                                               | `it("accepts items as a JSON string")`                   |
| 4   | Applies `usa-in-page-nav__item--sub-item` class to items marked `isSubheading` | `it("applies sub-item class to isSubheading items")`     |
| 5   | Does not apply sub-item class to top-level items                               | `it("does not apply sub-item class to top-level items")` |
| 6   | Passes `data-scroll-offset` attribute on the aside element                     | `it("passes data-scroll-offset attribute")`              |
| 7   | Uses `titleText` as the nav `aria-label`                                       | `it("uses titleText as the nav aria-label")`             |

### Edge Cases

| #   | Task                                            | Test(s)                                                       |
| --- | ----------------------------------------------- | ------------------------------------------------------------- |
| 1   | Renders gracefully when `items` is not provided | `it("renders without crashing")`                              |
| 2   | Invalid `titleHeadingLevel` falls back to `h4`  | -- structural guarantee via `VALID_TITLE_LEVELS` set check -- |
| 3   | Non-finite `scrollOffset` defaults to 0         | -- structural guarantee via `Number.isFinite` check --        |

### Accessibility

| #   | Task                                                                 | Test(s)                                                                                                                                   |
| --- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Wraps navigation in a `<nav>` with `aria-label` matching `titleText` | `it("uses titleText as the nav aria-label")`                                                                                              |
| 2   | Uses semantic heading element for the title                          | `it("renders the default title 'On this page'")`                                                                                          |
| 3   | No axe accessibility violations                                      | `it("has no axe accessibility violations")`                                                                                               |
| 4   | Current section tracked with `aria-current="true"` as user scrolls   | -- No test -- this behavior depends on USWDS JS runtime initialization; React component exposes `data-*` attributes for the JS to bind to |
