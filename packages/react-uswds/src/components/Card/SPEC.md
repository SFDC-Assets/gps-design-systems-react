# Card

## User Story

As a content author, I want a structured content container with header, body, media, and footer slots so that I can present information in a scannable, visually consistent card layout.

## Domain Subcomponents

- **Heading** — renders the card title at a configurable heading level; wraps in an anchor when `href` is provided, otherwise a span
- **Media** — optional image block with inset modifier for padded presentation
- **Body** — renders sanitized HTML (DOMPurify) plus arbitrary children
- **Footer** — slot for action buttons or supplemental content

## Task List

### Rendering

| #   | Task                                                                        | Test(s)                                                          |
| --- | --------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Renders a `<li>` with `usa-card` class                                      | `it("renders without crashing")`, `it("has the usa-card class")` |
| 2   | Renders heading text inside `.usa-card__heading`                            | `it("renders heading text")`                                     |
| 3   | Renders heading as a link when `href` is provided                           | `it("renders heading as a link when href is provided")`          |
| 4   | Renders heading as a direct text node (no wrapping span) when no `href`     | `it("[CRD-3] heading text is a direct text node when no href")`  |
| 5   | Renders body HTML via `dangerouslySetInnerHTML`                             | `it("renders body HTML via dangerouslySetInnerHTML")`            |
| 6   | Renders media image with `src` and `alt`                                    | `it("renders media image when mediaUrl is provided")`            |
| 7   | Renders children inside `.usa-card__body`                                   | `it("renders children in the card body")`                        |
| 8   | Renders footer slot inside `.usa-card__footer` when `footer` prop provided  | `it("renders footer slot")`                                      |
| 9   | Omits `.usa-card__footer` entirely when no `footer` prop is provided        | `it("[CRD-2] omits footer element when no footer prop")`         |

### Props / Variants

| #   | Task                                                                | Test(s)                                             |
| --- | ------------------------------------------------------------------- | --------------------------------------------------- |
| 9   | Applies `usa-card--flag` class for `variant="flag"`                 | `it("applies flag variant class")`                  |
| 10  | Applies `usa-card--header-first` class for `variant="header-first"` | `it("applies header-first variant class")`          |
| 11  | Falls back to no variant modifier for invalid variant values        | (validated by source code guard; no dedicated test) |

### State & Interactions

No interactive state -- Card is a presentational component.

### Event Callbacks

No event callbacks.

### Edge Cases

| #   | Task                                           | Test(s)                                            |
| --- | ---------------------------------------------- | -------------------------------------------------- |
| 12  | Strips `<script>` tags from body via DOMPurify | `it("strips <script> tags from body (DOMPurify)")` |
| 13  | Normalizes invalid `headingLevel` to `h2`      | (source code guard; no dedicated test)             |

### Accessibility

| #   | Task                                                       | Test(s)                                     |
| --- | ---------------------------------------------------------- | ------------------------------------------- |
| 14  | No axe violations when rendered inside a `<ul>`            | `it("has no axe accessibility violations")` |
| 15  | Renders as `<li>` so it is valid inside a CardGroup `<ul>` | `it("renders without crashing")`            |

## Spec Conformance

- **CRD-2**: The `.usa-card__footer` element is omitted entirely from the DOM when no `footer` prop is provided, preventing an empty element from being included in the accessibility tree.
- **CRD-3**: When no `href` is provided, the heading element contains its text as a direct text node with no wrapping `<span>`, matching the USWDS HTML pattern for non-linked card headings.
