# CardGroup

## User Story

As a content author, I want a responsive grid wrapper for Card components so that cards are laid out consistently and semantically as a list.

## Domain Subcomponents

- **List container** — renders a `<ul>` with `usa-card-group` class; children (Card components) provide the `<li>` elements

## Task List

### Rendering

| #   | Task                                      | Test(s)                                               |
| --- | ----------------------------------------- | ----------------------------------------------------- |
| 1   | Renders without crashing                  | `it("renders without crashing")`                      |
| 2   | Renders a `<ul>` element                  | `it("renders a <ul> element")`                        |
| 3   | Applies `usa-card-group` class            | `it("has the usa-card-group class")`                  |
| 4   | Renders children inside the group         | `it("renders children inside the group")`             |
| 5   | Renders correct number of card list items | `it("renders the correct number of card list items")` |

### Props / Variants

No variant props -- CardGroup is a simple container.

### State & Interactions

No interactive state.

### Event Callbacks

No event callbacks.

### Edge Cases

| #   | Task                                        | Test(s)                          |
| --- | ------------------------------------------- | -------------------------------- |
| 6   | Renders empty when no children are provided | `it("renders without crashing")` |

### Accessibility

| #   | Task                                 | Test(s)                                     |
| --- | ------------------------------------ | ------------------------------------------- |
| 7   | No axe violations with Card children | `it("has no axe accessibility violations")` |
