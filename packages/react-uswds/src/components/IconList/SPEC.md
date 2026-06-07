# IconList

## User Story

As a site visitor, I want feature or checklist-style lists with leading icons so that I can quickly scan benefits, requirements, or steps at a glance.

## Domain Subcomponents

- **ColorResolver** — validates the list-level `color` prop against USWDS utility color tokens and applies a modifier class to the entire list
- **SizeResolver** — validates the `size` prop against USWDS sizing tokens (`2xs` through `2xl`) and applies the corresponding `usa-icon-list--size-{size}` class
- **ItemRenderer** — renders each item as a `<li>` containing a decorative icon (via SVG sprite) and a content block, with optional per-item icon color override

## Task List

### Rendering

| #   | Task                                                  | Test(s)                                                               |
| --- | ----------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | Renders a `<ul>` with `usa-icon-list` class           | `it("renders without crashing")`, `it("has the usa-icon-list class")` |
| 2   | Renders item content text                             | `it("renders item content text")`                                     |
| 3   | Renders the correct number of `<li>` elements         | `it("renders the correct number of list items")`                      |
| 4   | Sets `<use href>` using sprite URL and item icon name | `it("sets href on each <use> element using the sprite URL")`          |

### Props / Variants

| #   | Task                                                            | Test(s)                                                      |
| --- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Applies `usa-icon-list--{color}` for valid list-level color     | `it("applies color class to list when color prop is valid")` |
| 2   | Applies `usa-icon-list--size-{size}` for valid size             | `it("applies size class to list when size prop is valid")`   |
| 3   | Applies per-item `text-{iconColor}` class on the icon container | `it("applies per-item icon color class")`                    |
| 4   | Invalid color falls back to no modifier class                   | No explicit test -- guarded by `VALID_COLORS` Set            |
| 5   | Invalid size falls back to no modifier class                    | No explicit test -- guarded by `VALID_SIZES` Set             |

### State & Interactions

This component is purely presentational with no internal state.

### Edge Cases

| #   | Task                                                       | Test(s)                            |
| --- | ---------------------------------------------------------- | ---------------------------------- |
| 1   | Renders empty list without crashing when no items provided | `it("renders without crashing")`   |
| 2   | Requires context provider for sprite URL resolution        | All tests use `renderWithProvider` |

### Accessibility

| #   | Task                                                     | Test(s)                                                        |
| --- | -------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | No axe violations                                        | `it("has no axe accessibility violations")`                    |
| 2   | Icons are `aria-hidden="true"` (decorative)              | Structural in component                                        |
| 3   | Uses `<ul>/<li>` list semantics for assistive technology | Structural in component                                        |
| 4   | Icons have `focusable="false"` to prevent SVG focus      | Structural in component                                        |
| 5   | Content is exposed as plain text in list item flow       | Structural -- content rendered in `usa-icon-list__content` div |
