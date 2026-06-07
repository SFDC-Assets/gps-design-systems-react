# MediaBlock

## User Story

As a content author, I want a horizontal layout pairing an image or icon with text content so that I can present feature sections with visual emphasis.

## Domain Subcomponents

- **MediaBlockImg** — an optional image element rendered with the `usa-media-block__img` class; conditionally shown when `imgSrc` is provided
- **MediaBlockBody** — the text container holding heading, body paragraph, and arbitrary children

## Task List

### Rendering

| #   | Task                                                                 | Test(s)                                                 |
| --- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Renders without crashing when no props provided                      | `it("renders without crashing")`                        |
| 2   | Applies the `usa-media-block` class                                  | `it("has the usa-media-block class")`                   |
| 3   | Renders the heading text                                             | `it("renders the heading text")`                        |
| 4   | Renders the body text as a paragraph                                 | `it("renders the body text")`                           |
| 5   | Renders the image when `imgSrc` is provided with correct src and alt | `it("renders the image when imgSrc is provided")`       |
| 6   | Does not render an image when `imgSrc` is omitted                    | `it("does not render an image when imgSrc is omitted")` |
| 7   | Renders children inside the body area                                | `it("renders children inside the body area")`           |

### Props / Variants

| #   | Task                                       | Test(s)                                           |
| --- | ------------------------------------------ | ------------------------------------------------- |
| 1   | Applies `headingId` to the heading element | `it("applies headingId to the heading element")`  |
| 2   | Image alt text is set from `imgAlt` prop   | `it("renders the image when imgSrc is provided")` |

### Edge Cases

| #   | Task                                                       | Test(s)                                                       |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Heading is not rendered when `heading` is empty string     | Implicitly covered (conditional render), but no explicit test |
| 2   | Body paragraph is not rendered when `body` is empty string | Implicitly covered (conditional render), but no explicit test |

### Accessibility

| #   | Task                                                                       | Test(s)                                                                   |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | No axe violations                                                          | `it("has no axe accessibility violations")`                               |
| 2   | Image requires meaningful `imgAlt` when decorative content is not intended | No test -- component allows empty alt (decorative image pattern is valid) |
