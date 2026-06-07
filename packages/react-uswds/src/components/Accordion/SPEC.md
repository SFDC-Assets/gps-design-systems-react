# Accordion

## User Story

As a user, I want to expand and collapse content sections so that I can focus on the information relevant to me without being overwhelmed by all content at once.

## Domain Subcomponents

- **AccordionItem** — Data model for a single panel: id, title, content, and optional initial expanded state.
- **Single-select mode** — Default mode where opening one panel closes all others, enforcing mutual exclusivity.
- **Multiselect mode** — Opt-in mode allowing multiple panels to remain open simultaneously.
- **Keyboard navigation** — Arrow key cycling between accordion trigger buttons in a wrapping loop.

## Task List

### Rendering

| #   | Task                                                                                | Test(s)                                                                    |
| --- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Renders a container with `usa-accordion` root class                                 | `it("renders without crashing")`, `it("has the usa-accordion root class")` |
| 2   | Renders all item titles as accordion buttons                                        | `it("renders all item titles")`                                            |
| 3   | All panels start collapsed by default (hidden attribute)                            | `it("all panels start collapsed by default")`                              |
| 4   | Heading elements are direct children of `.usa-accordion` (no anonymous wrapper div) | `it("heading elements are direct children of the accordion")`              |

### Props / Variants

| #   | Task                                                        | Test(s)                                                 |
| --- | ----------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Respects item.expanded=true for initial expanded state      | `it("respects item.expanded=true for initial state")`   |
| 2   | Adds usa-accordion--bordered when bordered=true             | `it("adds usa-accordion--bordered when bordered=true")` |
| 3   | Accepts items as a JSON string (in addition to array)       | `it("accepts items as a JSON string")`                  |
| 4   | Falls back to "h4" for invalid headingLevel values          | (implicit in source validation, no dedicated test)      |
| 5   | Returns empty accordion when items is empty or invalid JSON | (implicit in parseItems, no dedicated test)             |

### State & Interactions

| #   | Task                                                                    | Test(s)                                                   |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Clicking a button opens its panel and sets aria-expanded=true           | `it("clicking a button opens its panel")`                 |
| 2   | In single-select mode, opening one panel closes the previously open one | `it("in single-select mode, opening one closes another")` |
| 3   | In multiselect mode, multiple panels can be open simultaneously         | `it("in multiselect mode, multiple panels can be open")`  |

### Keyboard Navigation

| #   | Task                                                                 | Test(s)                           |
| --- | -------------------------------------------------------------------- | --------------------------------- |
| 1   | ArrowDown moves focus to the next accordion button (wraps to first)  | (no dedicated test for ArrowDown) |
| 2   | ArrowUp moves focus to the previous accordion button (wraps to last) | (no dedicated test for ArrowUp)   |

### Event Callbacks

| #   | Task                                                                | Test(s)                                                           |
| --- | ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Fires onUswdstoggle with `{ id, open: true }` when opening a panel  | `it("fires onUswdstoggle with { id, open: true } when opening")`  |
| 2   | Fires onUswdstoggle with `{ id, open: false }` when closing a panel | `it("fires onUswdstoggle with { id, open: false } when closing")` |

### Edge Cases

| #   | Task                                                           | Test(s)                                     |
| --- | -------------------------------------------------------------- | ------------------------------------------- |
| 1   | Gracefully handles empty items array (renders empty container) | `it("renders without crashing")`            |
| 2   | Invalid JSON string for items returns empty accordion          | (implicit in parseItems, no dedicated test) |
| 3   | Duplicate item IDs do not crash the component                  | (no dedicated test)                         |

### Accessibility

| #   | Task                                                                           | Test(s)                                                               |
| --- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 1   | Each button has aria-expanded reflecting its panel state                       | `it("clicking a button opens its panel")`                             |
| 2   | Each button has aria-controls matching its panel ID                            | (implicit in source, no dedicated test asserting aria-controls value) |
| 3   | Panel content uses hidden attribute (not display:none) for correct AT behavior | `it("all panels start collapsed by default")`                         |
| 4   | No axe violations                                                              | `it("has no axe accessibility violations")`                           |

## Spec Conformance

- Heading elements (`<h4 class="usa-accordion__heading">`) are direct children of the `.usa-accordion` container — there is no anonymous wrapper `<div>` around each item. Content `<div>` elements follow all headings in sequence as direct children, matching the USWDS HTML structure.
