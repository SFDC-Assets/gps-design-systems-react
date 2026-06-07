# ButtonGroup

## User Story

As a site visitor, I want related actions presented together so that I can easily compare my options and choose the correct action.

## Domain Subcomponents

- **ItemParser** — accepts items as a pre-parsed array or a JSON string and normalizes to an array, gracefully handling malformed JSON
- **SegmentedLayout** — applies `usa-button-group--segmented` class to create flush-border button groups
- **ItemRenderer** — renders each item as either a `<button>` or `<a>` based on the presence of `href`, applying the correct variant class

## Task List

### Rendering

| #   | Task                                                                 | Test(s)                                                                  |
| --- | -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | Renders a `<ul>` with `usa-button-group` class                       | `it("renders without crashing")`, `it("has the usa-button-group class")` |
| 2   | Renders button labels as text content                                | `it("renders button labels")`                                            |
| 3   | Renders link items as `<a>` elements with correct href               | `it("renders link items as <a> elements")`                               |
| 4   | Each item is wrapped in a `<li>` with `usa-button-group__item` class | Implicit in structure; no isolated test                                  |

### Props / Variants

| #   | Task                                                        | Test(s)                                                 |
| --- | ----------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Applies variant class to individual buttons                 | `it("applies variant class to buttons")`                |
| 2   | Applies `usa-button-group--segmented` when `segmented=true` | `it("applies segmented class when segmented=true")`     |
| 3   | Accepts items as a JSON string                              | `it("accepts items as a JSON string")`                  |
| 4   | Renders disabled button with native `disabled` attribute    | `it("renders disabled button with disabled attribute")` |

### State & Interactions

This component is purely presentational; it delegates interaction to child buttons/links.

### Event Callbacks

| #   | Task                           | Test(s)                                            |
| --- | ------------------------------ | -------------------------------------------------- |
| 1   | Individual item click handlers | No `onClick` support in the current implementation |

### Edge Cases

| #   | Task                                                | Test(s)                                                        |
| --- | --------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Renders without crashing when no items are provided | `it("renders without crashing")`                               |
| 2   | Malformed JSON string falls back to empty array     | Implicit via `parseItems` try/catch                            |
| 3   | Unknown variant falls back to default class         | Implicit via `VARIANT_CLASS[variant] ?? VARIANT_CLASS.default` |

### Accessibility

| #   | Task                                                              | Test(s)                                                |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | No axe violations with a group of mixed button/link items         | `it("has no axe accessibility violations")`            |
| 2   | Uses `<ul>/<li>` list semantics for assistive technology grouping | Structural in component                                |
| 3   | Link items use `aria-disabled` instead of native disabled         | Structural in component                                |
| 4   | `aria-label` passed through to individual items                   | No explicit test -- supported via `btn.ariaLabel` prop |
