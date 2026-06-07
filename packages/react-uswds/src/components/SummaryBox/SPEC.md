# SummaryBox

## User Story

As a site visitor, I want a visually highlighted box summarizing key information so that I can quickly identify what I need to know before starting a process.

## Domain Subcomponents

- **SummaryBoxHeading** — the heading element rendered at a configurable heading level, linked via id to the region's `aria-labelledby`
- **SummaryBoxText** — the body area that renders arbitrary children (lists, prose, etc.)

## Task List

### Rendering

| #   | Task                                            | Test(s)                                               |
| --- | ----------------------------------------------- | ----------------------------------------------------- |
| 1   | Renders without crashing when no props provided | `it("renders without crashing")`                      |
| 2   | Applies the `usa-summary-box` class             | `it("has the usa-summary-box class")`                 |
| 3   | Renders the default heading "Key information"   | `it("renders the default heading 'Key information'")` |
| 4   | Renders children in the text area               | `it("renders children in the text area")`             |

### Props / Variants

| #   | Task                                                           | Test(s)                                                                     |
| --- | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | Accepts a custom `heading` prop                                | `it("renders a custom heading")`                                            |
| 2   | Uses the specified `headingLevel` (e.g., h2)                   | `it("uses the specified headingLevel")`                                     |
| 3   | Uses provided `headingId` on the heading element               | `it("uses role=region and aria-labelledby pointing to the heading")`        |
| 4   | Generates a unique heading id when `headingId` is not provided | Implicitly covered by `it("renders without crashing")` (uses `useUniqueId`) |

### Edge Cases

| #   | Task                                  | Test(s)                                     |
| --- | ------------------------------------- | ------------------------------------------- |
| 1   | Invalid headingLevel falls back to h3 | No explicit test for invalid value fallback |

### Accessibility

| #   | Task                                                                            | Test(s)                                                              |
| --- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 1   | Container has `role="region"` with `aria-labelledby` pointing to the heading id | `it("uses role=region and aria-labelledby pointing to the heading")` |
| 2   | No axe violations                                                               | `it("has no axe accessibility violations")`                          |
