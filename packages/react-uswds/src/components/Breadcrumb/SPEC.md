# Breadcrumb

## User Story

As a site visitor, I want to see my current location within the site hierarchy so that I can orient myself and navigate to parent sections.

## Domain Subcomponents

- **BreadcrumbLink** — A non-current breadcrumb item rendered as a clickable anchor to a parent page.
- **BreadcrumbCurrent** — The last item in the trail, rendered as a plain `<span>` (not a link) with `aria-current="page"`.

## Task List

### Rendering

| #   | Task                                                        | Test(s)                                                                |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Renders a `<nav>` with class `usa-breadcrumb`               | `it("renders without crashing")`, `it("has the usa-breadcrumb class")` |
| 2   | Renders all breadcrumb item labels                          | `it("renders all breadcrumb labels")`                                  |
| 3   | Non-current items render as anchor links with correct hrefs | `it("renders non-current items as links")`                             |
| 4   | The last item renders as a `<span>`, never an anchor        | `it("renders the last item as a span (not a link)")`                   |

### Props / Variants

| #   | Task                                                      | Test(s)                                             |
| --- | --------------------------------------------------------- | --------------------------------------------------- |
| 1   | Accepts `items` as a pre-parsed array                     | `it("renders all breadcrumb labels")`               |
| 2   | Accepts `items` as a JSON string and parses it            | `it("accepts items as a JSON string")`              |
| 3   | Applies `usa-breadcrumb--wrap` class when `wrap=true`     | `it("applies usa-breadcrumb--wrap when wrap=true")` |
| 4   | Uses default `ariaLabel="Breadcrumb"` on the nav landmark | `it("uses the default ariaLabel 'Breadcrumb'")`     |

### Edge Cases

| #   | Task                                                                                     | Test(s)                                            |
| --- | ---------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 1   | Renders gracefully when `items` is not provided                                          | `it("renders without crashing")`                   |
| 2   | Last item is always treated as current, regardless of `current` flag on individual items | `it("marks the last item with aria-current=page")` |

### Accessibility

| #   | Task                                                                          | Test(s)                                                      |
| --- | ----------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | `<nav>` has `aria-label="Breadcrumb"`                                         | `it("uses the default ariaLabel 'Breadcrumb'")`              |
| 2   | Last item's `<li>` has `aria-current="page"`                                  | `it("marks the last item with aria-current=page")`           |
| 3   | No axe accessibility violations                                               | `it("has no axe accessibility violations")`                  |
| 4   | Uses ordered list (`<ol>`) to convey sequence to assistive tech               | -- structural guarantee in source (always renders `<ol>`) -- |
| 5   | Current item `<li>` has `usa-current` class in addition to `aria-current`     | `it("[BRD-1] current item li has usa-current class")`        |

## Spec Conformance

- **BRD-1**: The current breadcrumb `<li>` carries both `aria-current="page"` and the `usa-current` CSS class, matching the USWDS HTML pattern for consistent visual and semantic marking of the active page.
