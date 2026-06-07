# Sidenav

## User Story

As a user navigating within a section of a site, I want a persistent hierarchical side navigation so that I can move between related pages and see my current position.

## Domain Subcomponents

- **SidenavLink** — A single navigation link; applies `usa-current` class and `aria-current="page"` when the item is the active page.
- **SidenavSublist** — A nested `<ul>` with `usa-sidenav__sublist` class rendering child items one or two levels deep.

## Task List

### Rendering

| #   | Task                                                         | Test(s)                                                             |
| --- | ------------------------------------------------------------ | ------------------------------------------------------------------- |
| 1   | Renders a `<nav>` wrapping a `<ul>` with class `usa-sidenav` | `it("renders without crashing")`, `it("has the usa-sidenav class")` |
| 2   | Renders top-level nav links with their labels                | `it("renders top-level nav links")`                                 |
| 3   | Links point to the correct hrefs                             | `it("links point to the correct hrefs")`                            |
| 4   | Renders subnav items inside a sublist                        | `it("renders subnav items")`                                        |
| 5   | Sublists use the `usa-sidenav__sublist` class                | `it("renders sublist with usa-sidenav__sublist class")`             |

### Props / Variants

| #   | Task                                              | Test(s)                                             |
| --- | ------------------------------------------------- | --------------------------------------------------- |
| 1   | Accepts `items` as a pre-parsed array             | `it("renders top-level nav links")`                 |
| 2   | Accepts `items` as a JSON string                  | `it("accepts items as a JSON string")`              |
| 3   | Accepts a custom `ariaLabel` for the nav landmark | `it("uses a custom ariaLabel on the nav landmark")` |
| 4   | Uses default `ariaLabel="Secondary navigation"`   | `it("renders without crashing")`                    |

### State & Interactions

| #   | Task                                                                                       | Test(s)                                                             |
| --- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| 1   | Marks the current item with `usa-current` class                                            | `it("marks the current item with usa-current class")`               |
| 2   | Marks the current item with `aria-current="page"`                                          | `it("marks the current item with aria-current=page")`               |
| 3   | Initial active item is determined by whichever item has `current: true` in the items prop  | `it("marks the current item with usa-current class")`               |
| 4   | Clicking a link updates `activeHref` state, moving `usa-current` and `aria-current` to it | `it("clicking a link updates the active item")`                     |
| 5   | Falls back to first item as active when no item has `current: true`                        | (implicit in `activeHref` initialization logic; no dedicated test)  |

### Edge Cases

| #   | Task                                                        | Test(s)                                                                   |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Renders gracefully when `items` is not provided             | `it("renders without crashing")`                                          |
| 2   | Items without an href default to `"#"`                      | -- structural guarantee in `buildTree` --                                 |
| 3   | Supports up to 3 levels of nesting (top > sub > grandchild) | -- structural guarantee in `SidenavSublist` rendering `child.children` -- |

### Accessibility

| #   | Task                                    | Test(s)                                               |
| --- | --------------------------------------- | ----------------------------------------------------- |
| 1   | `<nav>` has an accessible label         | `it("uses a custom ariaLabel on the nav landmark")`   |
| 2   | Current item uses `aria-current="page"` | `it("marks the current item with aria-current=page")` |
| 3   | No axe accessibility violations         | `it("has no axe accessibility violations")`           |

## Spec Conformance

- Active link tracking is handled via an internal `activeHref` state initialized from the first `items` entry that has `current: true`, or the first item if none do. Clicking any link updates `activeHref`, which controls both the `usa-current` class and `aria-current="page"` on the corresponding `<li>`, ensuring the active state always reflects the user's last navigation action without a full page reload.
