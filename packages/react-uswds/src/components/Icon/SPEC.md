# Icon

## User Story

As a site visitor, I want meaningful or decorative icons that enhance content so that I can quickly identify actions, categories, or statuses visually.

## Domain Subcomponents

- **SpriteResolver** — constructs the SVG `<use href>` from the context-provided sprite URL and the icon `name` prop
- **SemanticSwitch** — toggles between decorative mode (`aria-hidden="true"`, no title) and semantic mode (`<title>` element with `aria-labelledby`) based on whether a `title` prop is provided
- **SizeResolver** — validates the `size` prop against a fixed set of USWDS size tokens (`size-3` through `size-9`) and applies the corresponding modifier class

## Task List

### Rendering

| #   | Task                                               | Test(s)                                                                                            |
| --- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | Renders an `<svg>` with `usa-icon` class           | `it("renders without crashing")`, `it("has the usa-icon class")`, `it("renders an <svg> element")` |
| 2   | Sets `<use href>` to `{spriteUrl}#{name}`          | `it("sets href on the <use> element using the sprite URL and icon name")`                          |
| 3   | Renders a `<title>` child when `title` is provided | `it("is not aria-hidden and renders a <title> when title is provided")`                            |

### Props / Variants

| #   | Task                                                    | Test(s)                                                  |
| --- | ------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Applies `usa-icon--{size}` for valid size values        | `it("applies size class when a valid size is provided")` |
| 2   | Does not apply a size modifier for invalid size strings | `it("does not apply a size class for an invalid size")`  |

### State & Interactions

This component is purely presentational with no internal state.

### Edge Cases

| #   | Task                                                | Test(s)                            |
| --- | --------------------------------------------------- | ---------------------------------- |
| 1   | Renders without crashing when no props are provided | `it("renders without crashing")`   |
| 2   | Requires context provider for sprite URL resolution | All tests use `renderWithProvider` |

### Accessibility

| #   | Task                                                                              | Test(s)                                                                       |
| --- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | Decorative by default: `aria-hidden="true"` when no title                         | `it("is aria-hidden when no title is provided")`                              |
| 2   | Semantic mode: no `aria-hidden`, title rendered, `aria-labelledby` links to title | `it("is not aria-hidden and renders a <title> when title is provided")`       |
| 3   | `focusable="false"` prevents IE/Edge SVG focus                                    | Structural in component (always applied)                                      |
| 4   | `role="img"` ensures assistive tech treats SVG as image                           | Structural in component (always applied)                                      |
| 5   | No axe violations in semantic mode                                                | `it("has no axe accessibility violations")`                                   |
| 6   | `aria-describedby` linking from trigger to icon                                   | Not applicable -- Icon is standalone; linking is done by consuming components |
