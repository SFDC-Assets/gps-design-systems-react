# Skipnav

## User Story

As a keyboard user, I want a skip-navigation link that appears on focus so that I can bypass repetitive navigation and jump directly to main content.

## Domain Subcomponents

- **SkipLink** — A single anchor element with `usa-skipnav` class that is visually hidden until focused, providing a shortcut past navigation landmarks.

## Task List

### Rendering

| #   | Task                                             | Test(s)                                                             |
| --- | ------------------------------------------------ | ------------------------------------------------------------------- |
| 1   | Renders an anchor with class `usa-skipnav`       | `it("renders without crashing")`, `it("has the usa-skipnav class")` |
| 2   | Renders the default label "Skip to main content" | `it("renders the default label")`                                   |
| 3   | Links to `#main-content` by default              | `it("links to #main-content by default")`                           |

### Props / Variants

| #   | Task                   | Test(s)                        |
| --- | ---------------------- | ------------------------------ |
| 1   | Renders a custom label | `it("renders a custom label")` |
| 2   | Uses a custom href     | `it("uses a custom href")`     |

### Accessibility

| #   | Task                                                                                 | Test(s)                                                                                          |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| 1   | No axe accessibility violations                                                      | `it("has no axe accessibility violations")`                                                      |
| 2   | Link becomes visible on focus (via `usa-skipnav` CSS class)                          | -- No test -- visual behavior depends on USWDS CSS; the class application is tested structurally |
| 3   | Link target (`#main-content`) must correspond to the `id` of the main content region | -- No test -- this is a page-level integration concern; the component renders the correct `href` |
