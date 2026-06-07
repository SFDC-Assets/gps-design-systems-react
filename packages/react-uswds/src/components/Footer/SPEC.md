# Footer

## User Story

As a site visitor, I want a structured page footer with agency information, navigation links, and optional return-to-top shortcut so that I can find secondary resources and regulatory content.

## Domain Subcomponents

- **Variant resolver** — Validates the `variant` prop against the allowed set (`medium`, `big`, `slim`) and falls back to `medium` for invalid values.
- **Return to top link** — Conditionally rendered anchor that scrolls the user to the page top.
- **Primary section** — Slot for navigation links or site map content.
- **Secondary section** — Slot for agency information, social links, and contact details.

## Task List

### Rendering

| #   | Task                                                                  | Test(s)                                                            |
| --- | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 1   | Renders the footer element with `usa-footer` class                    | `it("renders without crashing")`, `it("has the usa-footer class")` |
| 2   | Renders primary slot content inside `usa-footer__primary-section`     | `it("renders primary slot content")`                               |
| 3   | Renders secondary slot content inside `usa-footer__secondary-section` | `it("renders secondary slot content")`                             |

### Props / Variants

| #   | Task                                                           | Test(s)                                                               |
| --- | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | Default `medium` variant applies no size modifier class        | `it("does not apply a size modifier for the default medium variant")` |
| 2   | `variant="big"` applies `usa-footer--big` class                | `it("applies usa-footer--big when variant=big")`                      |
| 3   | `variant="slim"` applies `usa-footer--slim` class              | `it("applies usa-footer--slim when variant=slim")`                    |
| 4   | `showReturnToTop=false` (default) hides the return-to-top link | `it("does not render return-to-top link by default")`                 |
| 5   | `showReturnToTop=true` renders the return-to-top link          | `it("renders return-to-top link when showReturnToTop=true")`          |
| 6   | `returnToTopLabel` customises the link text                    | `it("uses a custom returnToTopLabel")`                                |

### Edge Cases

| #   | Task                                                     | Test(s)                                        |
| --- | -------------------------------------------------------- | ---------------------------------------------- |
| 1   | Invalid variant value falls back to medium (no modifier) | -- No explicit test for invalid variant string |
| 2   | Renders without any props (all defaults)                 | `it("renders without crashing")`               |

### Accessibility

| #   | Task                                   | Test(s)                                     |
| --- | -------------------------------------- | ------------------------------------------- |
| 1   | No axe violations in default rendering | `it("has no axe accessibility violations")` |

-- Gap marking --

- Invalid variant fallback: the source guards against invalid strings, but no test passes an invalid value to confirm the fallback.
