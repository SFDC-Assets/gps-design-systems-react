# Section

## User Story

As a content author, I want a content section wrapper with optional light or dark background variants so that I can visually segment page content according to the USWDS layout patterns.

## Domain Subcomponents

- **Background resolver** — Validates the `background` prop against `""`, `"dark"`, `"light"` and falls back to no modifier for invalid values.
- **Grid container** — Wraps children in a `grid-container` div for consistent USWDS grid spacing.

## Task List

### Rendering

| #   | Task                                                 | Test(s)                                                             |
| --- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Renders the section element with `usa-section` class | `it("renders without crashing")`, `it("has the usa-section class")` |
| 2   | Children are rendered inside a `grid-container` div  | `it("renders children inside the grid-container")`                  |

### Props / Variants

| #   | Task                                              | Test(s)                                                  |
| --- | ------------------------------------------------- | -------------------------------------------------------- |
| 1   | Default (no background) applies no modifier class | `it("does not apply background modifier by default")`    |
| 2   | `background="dark"` applies `usa-section--dark`   | `it("applies usa-section--dark when background=dark")`   |
| 3   | `background="light"` applies `usa-section--light` | `it("applies usa-section--light when background=light")` |

### Edge Cases

| #   | Task                                               | Test(s)                                           |
| --- | -------------------------------------------------- | ------------------------------------------------- |
| 1   | Invalid background value falls back to no modifier | -- No explicit test for invalid background string |
| 2   | Renders with no children                           | `it("renders without crashing")`                  |

### Accessibility

| #   | Task                                 | Test(s)                                     |
| --- | ------------------------------------ | ------------------------------------------- |
| 1   | No axe violations with child content | `it("has no axe accessibility violations")` |

-- Gap marking --

- Invalid background value fallback: the source guards against invalid strings, but no test passes an invalid value to confirm the fallback.
