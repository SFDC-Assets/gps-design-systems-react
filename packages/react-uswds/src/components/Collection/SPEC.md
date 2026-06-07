# Collection

## User Story

As a site visitor, I want a list of media items (articles, publications) with thumbnails, headings, dates, and descriptions so that I can scan and navigate to relevant content efficiently.

## Domain Subcomponents

- **Item** — a single collection entry rendered as `<li>` with heading link, optional image, description, metadata, and tags
- **Meta list** — secondary `<ul>` displaying author and/or date with `aria-label="More information"`
- **Tags list** — secondary `<ul>` displaying topic tags with `aria-label="Topics"`; supports `isNew` modifier

## Task List

### Rendering

| #   | Task                                             | Test(s)                                                                |
| --- | ------------------------------------------------ | ---------------------------------------------------------------------- |
| 1   | Renders a `<ul>` with `usa-collection` class     | `it("renders without crashing")`, `it("has the usa-collection class")` |
| 2   | Renders item titles as links with correct `href` | `it("renders item titles as links")`                                   |
| 3   | Renders item description paragraph               | `it("renders item description")`                                       |
| 4   | Renders author metadata                          | `it("renders author metadata")`                                        |
| 5   | Renders date string inside a `<time>` element    | `it("renders date string")`                                            |
| 6   | Renders tags                                     | `it("renders tags")`                                                   |
| 7   | Renders thumbnail image with correct `src`       | `it("renders item image when imgSrc is provided")`                     |

### Props / Variants

| #   | Task                                                    | Test(s)                                  |
| --- | ------------------------------------------------------- | ---------------------------------------- |
| 8   | Applies `usa-tag--new` class to tags with `isNew: true` | `it("applies usa-tag--new to new tags")` |
| 9   | Configurable heading level (h2-h6)                      | (source code guard; no dedicated test)   |

### State & Interactions

No interactive state -- Collection is a presentational component.

### Event Callbacks

No event callbacks.

### Edge Cases

| #   | Task                                                      | Test(s)                                             |
| --- | --------------------------------------------------------- | --------------------------------------------------- |
| 10  | Renders empty `<ul>` when no items provided               | `it("renders without crashing")`                    |
| 11  | Falls back to `#` for `href` when not provided            | (source code default; no dedicated test)            |
| 12  | Falls back to empty string for `imgAlt` when not provided | (source code nullish coalescing; no dedicated test) |

### Accessibility

| #   | Task                                                                         | Test(s)                                      |
| --- | ---------------------------------------------------------------------------- | -------------------------------------------- |
| 13  | No axe violations                                                            | `it("has no axe accessibility violations")`  |
| 14  | Meta list has `aria-label="More information"`                                | (rendered in source; no dedicated assertion) |
| 15  | Tags list has `aria-label="Topics"`                                          | (rendered in source; no dedicated assertion) |
| 16  | Date rendered in `<time>` element with machine-readable `dateTime` attribute | (rendered in source; no dedicated assertion) |
