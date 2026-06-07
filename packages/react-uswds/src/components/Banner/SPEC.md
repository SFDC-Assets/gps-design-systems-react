# Banner

## User Story

As a site visitor, I want to verify that I am on an official U.S. government or military website so that I can trust the site with sensitive information.

## Domain Subcomponents

- **BannerType** — Encodes the four content presets (gov, gov-es, mil, mil-es) that determine domain suffix (.gov/.mil) and language (English/Spanish).
- **Accordion toggle** — Manages a boolean open/closed state for the guidance panel, gating detailed .gov/.mil and HTTPS explanation content behind user intent.

## Task List

### Rendering

| #   | Task                                                                      | Test(s)                                                                 |
| --- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1   | Renders a `<section>` with `usa-banner` root class                        | `it("renders without crashing")`, `it("has the usa-banner root class")` |
| 2   | Defaults to gov content when no type is provided — shows .gov header text | `it("defaults to gov content — shows .gov header text")`                |
| 3   | Renders children inside the content panel                                 | `it("renders children inside the content panel")`                       |

### Props / Variants

| #   | Task                                                       | Test(s)                                                        |
| --- | ---------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Renders mil domain content when type=mil                   | `it("renders mil content when type=mil")`                      |
| 2   | Renders Spanish content when type=gov-es                   | `it("renders gov-es (Spanish) content when type=gov-es")`      |
| 3   | Overrides default aria-label when ariaLabel prop is set    | `it("overrides default ariaLabel when ariaLabel prop is set")` |
| 4   | Falls back to "gov" when an invalid type value is provided | (implicitly covered by default test)                           |

### State & Interactions

| #   | Task                                                           | Test(s)                                                                |
| --- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Toggle button starts with aria-expanded=false and panel hidden | `it("toggle button starts with aria-expanded=false and panel hidden")` |
| 2   | Clicking toggle opens panel and sets aria-expanded=true        | `it("clicking toggle opens the panel and sets aria-expanded=true")`    |

### Event Callbacks

| #   | Task                                                       | Test(s)                                                          |
| --- | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Fires onUswdstoggle with `{ open: true }` on first click   | `it("fires onUswdstoggle with { open: true } on first click")`   |
| 2   | Fires onUswdstoggle with `{ open: false }` on second click | `it("fires onUswdstoggle with { open: false } on second click")` |

### Edge Cases

| #   | Task                                                                                                                                      | Test(s)                               |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 1   | All prop-based text overrides (headerText, actionText, domainHeading, domainText, httpsHeading, httpsText) replace defaults when provided | (no dedicated test per override prop) |
| 2   | mil-es variant renders Spanish military content                                                                                           | (no dedicated test for mil-es)        |

### Accessibility

| #   | Task                                                                               | Test(s)                                                                |
| --- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | `<section>` has aria-label matching the type's default or overridden value         | `it("overrides default ariaLabel when ariaLabel prop is set")`         |
| 2   | Toggle button uses aria-expanded and aria-controls linking to the content panel ID | `it("toggle button starts with aria-expanded=false and panel hidden")` |
| 3   | Flag image has `aria-hidden="true"` and empty alt text (decorative)                | (implicit in source, no dedicated test)                                |
| 4   | No axe violations                                                                  | `it("has no axe accessibility violations")`                            |
