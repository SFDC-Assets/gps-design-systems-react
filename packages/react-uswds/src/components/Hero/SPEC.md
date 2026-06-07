# Hero

## User Story

As a site visitor, I want a prominent introductory section with a heading, supporting text, and call-to-action so that I can quickly understand the page purpose and take the primary action.

## Domain Subcomponents

- **Callout** — Optional highlighted text rendered as a `<span>` with the `usa-hero__heading--alt` class inside the `<h1>`.
- **Heading** — The main `<h1>` inside the hero callout area.
- **Paragraph** — Optional body text rendered below the heading.
- **CTA link** — Optional call-to-action rendered as an anchor styled as a USWDS button.

## Task List

### Rendering

| #   | Task                                                                           | Test(s)                                                                |
| --- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 1   | Renders the section element with `usa-hero` class                              | `it("renders without crashing")`, `it("has the usa-hero class")`       |
| 2   | Renders heading text inside the hero callout                                   | `it("renders the heading text")`                                       |
| 3   | Renders callout text inside a `usa-hero__heading--alt` span                    | `it("renders the callout text inside the heading")`                    |
| 4   | Renders paragraph text                                                         | `it("renders the paragraph text")`                                     |
| 5   | Renders CTA link with correct href when `buttonText` and `buttonHref` provided | `it("renders a CTA link when buttonText and buttonHref are provided")` |

### Props / Variants

| #   | Task                                                       | Test(s)                                                     |
| --- | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | `callout` renders highlighted text above main heading text | `it("renders the callout text inside the heading")`         |
| 2   | `buttonText` omitted hides the CTA entirely                | `it("does not render a button when buttonText is omitted")` |
| 3   | `ariaLabel` defaults to "Introduction"                     | `it("uses the default ariaLabel 'Introduction'")`           |
| 4   | Custom `ariaLabel` overrides the default                   | `it("uses a custom ariaLabel when provided")`               |

### Edge Cases

| #   | Task                                                  | Test(s)                                                               |
| --- | ----------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | Renders without any props (all default empty strings) | `it("renders without crashing")`                                      |
| 2   | `paragraph` omitted renders no `<p>` element          | -- Implied by conditional rendering in source; no dedicated assertion |

### Accessibility

| #   | Task                                                          | Test(s)                                                                                          |
| --- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1   | Section has `aria-label` establishing a named region landmark | `it("uses the default ariaLabel 'Introduction'")`, `it("uses a custom ariaLabel when provided")` |
| 2   | No axe violations with full content                           | `it("has no axe accessibility violations")`                                                      |

-- Gap marking --

- No test verifies that the `<p>` element is absent when `paragraph` is empty/omitted (conditional rendering edge case).
