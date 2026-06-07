# Tag

## User Story

As a site visitor, I want small labels that categorize or flag content so that I can quickly scan for status or type information.

## Domain Subcomponents

- **VariantResolver** — normalizes the `variant` prop against a whitelist (`""`, `"big"`) and falls back to `""` for invalid values

## Task List

### Rendering

| #   | Task                                    | Test(s)                                                         |
| --- | --------------------------------------- | --------------------------------------------------------------- |
| 1   | Renders a DOM node with `usa-tag` class | `it("renders without crashing")`, `it("has the usa-tag class")` |
| 2   | Renders the label text                  | `it("renders label text")`                                      |
| 3   | Uses a `<span>` element                 | `it("renders a <span> element")`                                |

### Props / Variants

| #   | Task                                                   | Test(s)                                             |
| --- | ------------------------------------------------------ | --------------------------------------------------- |
| 1   | Does not apply big class by default (variant is empty) | `it("does not apply big class by default")`         |
| 2   | Applies `usa-tag--big` when `variant="big"`            | `it("applies usa-tag--big class when variant=big")` |
| 3   | Falls back to default for invalid variant values       | No explicit test -- guarded by `VALID_VARIANTS` Set |

### State & Interactions

This component is purely presentational with no internal state.

### Edge Cases

| #   | Task                                                | Test(s)                           |
| --- | --------------------------------------------------- | --------------------------------- |
| 1   | Renders without crashing when no props are provided | `it("renders without crashing")`  |
| 2   | Empty label renders an empty span                   | Implicit via default `label = ""` |

### Accessibility

| #   | Task                                                                             | Test(s)                                          |
| --- | -------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1   | No axe violations                                                                | `it("has no axe accessibility violations")`      |
| 2   | USWDS spec: tags should convey meaning through adjacent context, not color alone | No programmatic test -- design-level requirement |
