# Nav

## User Story

As a site visitor, I want a primary navigation bar with expandable submenus so that I can discover and access pages within the site hierarchy.

## Domain Subcomponents

- **NavItem (flat link)** — A top-level link without children, rendered as a simple anchor with optional `aria-current="page"` marking.
- **NavItem (parent)** — A top-level button that toggles a submenu accordion; uses `aria-expanded` and `aria-controls` to communicate state.
- **NavSubmenu** — A hidden/visible `<ul>` of sub-links controlled by its parent button; only one submenu may be open at a time.

## Task List

### Rendering

| #   | Task                                          | Test(s)                                                         |
| --- | --------------------------------------------- | --------------------------------------------------------------- |
| 1   | Renders a `<nav>` with class `usa-nav`        | `it("renders without crashing")`, `it("has the usa-nav class")` |
| 2   | Renders flat nav item links with their labels | `it("renders nav links")`                                       |
| 3   | Renders a search slot when provided           | `it("renders the search slot")`                                 |

### Props / Variants

| #   | Task                                                    | Test(s)                                           |
| --- | ------------------------------------------------------- | ------------------------------------------------- |
| 1   | Accepts `items` as an array of NavItem objects          | `it("renders nav links")`                         |
| 2   | Accepts `items` as a JSON string and parses it          | `it("accepts items as a JSON string")`            |
| 3   | Applies `is-visible` class when `isOpen=true`           | `it("adds is-visible class when isOpen=true")`    |
| 4   | Marks a flat item as current with `aria-current="page"` | `it("marks current item with aria-current=page")` |
| 5   | Accepts `onClose` callback fired when close button is clicked | `it("[HDR-2] fires onClose when close button is clicked")` |

### State & Interactions

| #   | Task                                                                       | Test(s)                                                             |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Submenus are hidden by default (`hidden` attribute)                        | `it("submenu is hidden by default")`                                |
| 2   | Clicking a parent button opens its submenu and sets `aria-expanded="true"` | `it("clicking a parent button opens its submenu")`                  |
| 3   | Renders submenu items once the submenu is open                             | `it("renders submenu items when open")`                             |
| 4   | Clicking the same parent button a second time closes the submenu           | `it("clicking the parent button a second time closes the submenu")` |
| 5   | Only one submenu may be open at a time (opening one closes any other)      | -- No explicit test -- covered implicitly by toggle logic           |

### Keyboard Navigation

| #   | Task                                              | Test(s)                                         |
| --- | ------------------------------------------------- | ----------------------------------------------- |
| 1   | Pressing Escape closes the currently open submenu | `it("pressing Escape closes the open submenu")` |

### Edge Cases

| #   | Task                                                                | Test(s)                                    |
| --- | ------------------------------------------------------------------- | ------------------------------------------ |
| 1   | Renders gracefully when `items` is not provided (empty list)        | `it("renders without crashing")`           |
| 2   | Invalid JSON in `items` string prop results in empty nav (no crash) | -- implicit in `parseItems` catch block -- |

### Accessibility

| #   | Task                                                                           | Test(s)                                                                  |
| --- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 1   | `<nav>` has `aria-label="Primary navigation"` by default                       | `it("has no axe accessibility violations")`                              |
| 2   | Submenu button uses `aria-expanded` and `aria-controls` pointing to submenu id | `it("clicking a parent button opens its submenu")`                       |
| 3   | Sub-item links use `aria-current="page"` when marked current                   | -- covered via NavSubItem.current rendering in source --                 |
| 4   | No axe accessibility violations                                                | `it("has no axe accessibility violations")`                              |
| 5   | Only one submenu open at a time so screen reader users are not overwhelmed     | -- No explicit test -- structural guarantee via `openSubmenuIndex` state |
| 6   | `<nav>` has `id="usa-nav"` so Header menu button `aria-controls` resolves      | `it("[HDR-1] nav element has id=usa-nav")`                               |
| 7   | Close button is always present in DOM as first child of nav                    | `it("[HDR-2] renders close button as first child of nav")`               |
| 8   | Close button has `aria-label="Close navigation"`                               | `it("[HDR-2] close button has aria-label Close navigation")`             |

## Spec Conformance

- **HDR-1**: `<nav id="usa-nav">` ensures the Header's menu button `aria-controls="usa-nav"` attribute resolves to a real DOM element, as required by USWDS.
- **HDR-2**: `<button class="usa-nav__close" aria-label="Close navigation">` is always rendered as the first child of the nav element (not conditionally) so it is available to assistive technology as soon as the nav is in the DOM.
