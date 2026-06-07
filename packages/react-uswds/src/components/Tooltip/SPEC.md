# Tooltip

## User Story

As a site visitor, I want contextual help text that appears when I hover over or focus on an element so that I can get additional information without leaving the current page context.

## Domain Subcomponents

- **PositionResolver** — validates the `position` prop against four cardinal positions (`top`, `bottom`, `left`, `right`) and falls back to `"top"`
- **VisibilityState** — manages the boolean `visible` state toggled by mouse enter/leave and focus/blur events
- **TooltipBody** — renders the tooltip content with `role="tooltip"`, toggling `aria-hidden` and visibility classes based on state

## Task List

### Rendering

| #   | Task                                                      | Test(s)                                                                     |
| --- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | Renders a wrapper `<span>` with `usa-tooltip` class       | `it("renders without crashing")`, `it("has the usa-tooltip wrapper class")` |
| 2   | Renders tooltip body with label text and `role="tooltip"` | `it("renders tooltip body with the label text")`                            |
| 3   | Renders children inside the wrapper                       | `it("renders children inside the wrapper")`                                 |
| 4   | Applies default `usa-tooltip__body--top` position class   | `it("applies the default top position class")`                              |

### Props / Variants

| #   | Task                                                  | Test(s)                                              |
| --- | ----------------------------------------------------- | ---------------------------------------------------- |
| 1   | Applies the specified position class (e.g., `bottom`) | `it("applies the specified position class")`         |
| 2   | Appends custom `wrapperClass` to wrapper element      | `it("appends wrapperClass to the wrapper element")`  |
| 3   | Falls back to `"top"` for invalid position values     | No explicit test -- guarded by `VALID_POSITIONS` Set |

### State & Interactions

| #   | Task                                                     | Test(s)                                                          |
| --- | -------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Tooltip body is hidden by default (`aria-hidden="true"`) | `it("tooltip body is aria-hidden by default (not visible)")`     |
| 2   | Tooltip body becomes visible on mouse enter              | `it("tooltip body becomes visible on mouse enter")`              |
| 3   | Tooltip body hides on mouse leave                        | `it("tooltip body hides on mouse leave")`                        |
| 4   | Tooltip body becomes visible on focus                    | `it("tooltip body becomes visible on focus")`                    |
| 5   | Tooltip body hides on blur                               | No explicit blur-hides test -- focus/blur symmetry is structural |

### Event Callbacks

No external event callbacks are exposed. Visibility is managed internally.

### Edge Cases

| #   | Task                                            | Test(s)                           |
| --- | ----------------------------------------------- | --------------------------------- |
| 1   | Renders without crashing when no props provided | `it("renders without crashing")`  |
| 2   | Empty label renders an empty tooltip body       | Implicit via default `label = ""` |

### Accessibility

| #   | Task                                                                  | Test(s)                                                                                                                      |
| --- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | Tooltip body has `role="tooltip"`                                     | `it("renders tooltip body with the label text")`                                                                             |
| 2   | `aria-hidden` toggles between `"true"` and `"false"`                  | `it("tooltip body is aria-hidden by default (not visible)")`, `it("tooltip body becomes visible on mouse enter")`            |
| 3   | No axe violations with trigger button and tooltip                     | `it("has no axe accessibility violations")`                                                                                  |
| 4   | Tooltip is keyboard-accessible via focus                              | `it("tooltip body becomes visible on focus")`                                                                                |
| 5   | Trigger element should have `aria-describedby` pointing to tooltip id | No test -- the component renders an `id` on the tooltip body but does not automatically apply `aria-describedby` to children |
| 6   | Escape key should dismiss tooltip (WCAG 1.4.13)                       | No test -- not implemented in current component                                                                              |
