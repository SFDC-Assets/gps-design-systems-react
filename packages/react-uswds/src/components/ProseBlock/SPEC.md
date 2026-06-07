# ProseBlock

## User Story

As a content author, I want a wrapper that applies USWDS prose typography styles to rich HTML content so that rendered markup follows federal design standards without manual class application.

## Domain Subcomponents

- **safeHtml utility** — runs DOMPurify sanitization on the HTML string before injecting it into the DOM, stripping malicious elements (e.g., `<script>`)

## Task List

### Rendering

| #   | Task                                              | Test(s)                                                   |
| --- | ------------------------------------------------- | --------------------------------------------------------- |
| 1   | Renders without crashing when no content provided | `it("renders without crashing")`                          |
| 2   | Applies the `usa-prose` class to the container    | `it("has the usa-prose class")`                           |
| 3   | Renders HTML content into the DOM                 | `it("renders HTML content via dangerouslySetInnerHTML")`  |
| 4   | Renders an empty div when content is empty string | `it("renders an empty div when content is empty string")` |
| 5   | Renders rich HTML including headings and lists    | `it("renders rich HTML including headings and lists")`    |

### Props / Variants

| #   | Task                                         | Test(s)                                                  |
| --- | -------------------------------------------- | -------------------------------------------------------- |
| 1   | `content` prop accepts arbitrary HTML string | `it("renders HTML content via dangerouslySetInnerHTML")` |

### Edge Cases

| #   | Task                                                               | Test(s)                                               |
| --- | ------------------------------------------------------------------ | ----------------------------------------------------- |
| 1   | Strips `<script>` tags from content (XSS prevention via DOMPurify) | `it("strips <script> tags from content (DOMPurify)")` |

### Accessibility

| #   | Task                                                                  | Test(s)                                                                   |
| --- | --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | No axe violations                                                     | `it("has no axe accessibility violations")`                               |
| 2   | Content must be admin-authored; raw user input should never be passed | No test -- design constraint documented in JSDoc, not runtime-enforceable |
