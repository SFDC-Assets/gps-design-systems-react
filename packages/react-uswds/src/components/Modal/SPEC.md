# Modal

## User Story

As a user, I want to interact with a focused dialog that interrupts my workflow so that I can complete a single critical task (confirmation, data entry, acknowledgment) without distraction from the underlying page.

## Domain Subcomponents

- **Focus trap** — Tab and Shift+Tab cycle are constrained within the modal; focus wraps from last to first focusable element and vice versa.
- **Focus restore** — On close, focus returns to the trigger element that opened the modal, preserving keyboard user context.
- **Forced mode** — Disables close button, backdrop click, and Escape key dismissal; requires explicit user action within the modal to proceed.
- **Backdrop dismissal** — Clicking the overlay outside the modal content triggers close (disabled in forced mode).

## Task List

### Rendering

| #   | Task                                                                              | Test(s)                                                                      |
| --- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | Renders nothing when isOpen=false                                                 | `it("renders nothing when isOpen=false")`                                    |
| 2   | Renders the dialog with `usa-modal` class when isOpen=true                        | `it("renders the dialog when isOpen=true")`, `it("has the usa-modal class")` |
| 3   | Renders the usa-modal-overlay wrapper                                             | `it("renders the overlay wrapper")`                                          |
| 4   | Renders the heading inside usa-modal\_\_heading                                   | `it("renders the heading")`                                                  |
| 5   | Renders the description inside usa-prose                                          | `it("renders the description")`                                              |
| 6   | Renders children inside the modal main area                                       | `it("renders children")`                                                     |
| 7   | Renders footer slot inside usa-modal\_\_footer                                    | `it("renders footer slot")`                                                  |
| 8   | `.usa-modal-overlay` has `style={{ zIndex: 99999 }}` when rendered                | `it("overlay has zIndex 99999")`                                              |

### Props / Variants

| #   | Task                                         | Test(s)                                              |
| --- | -------------------------------------------- | ---------------------------------------------------- |
| 1   | Shows close button by default (forced=false) | `it("shows close button by default (forced=false)")` |
| 2   | Hides close button when forced=true          | `it("hides close button when forced=true")`          |
| 3   | Applies usa-modal--lg when large=true        | `it("applies usa-modal--lg when large=true")`        |
| 4   | Uses custom modalId when provided            | (no dedicated test for custom modalId)               |
| 5   | Uses custom closeAriaLabel when provided     | (no dedicated test asserting custom close label)     |

### State & Interactions

| #   | Task                                                       | Test(s)                                                            |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| 1   | Calls onClose when close button is clicked                 | `it("calls onClose when close button is clicked")`                 |
| 2   | Calls onClose when backdrop is clicked (non-forced)        | `it("calls onClose when backdrop is clicked (non-forced)")`        |
| 3   | Does not call onClose when backdrop clicked in forced mode | `it("does not call onClose when backdrop clicked in forced mode")` |

### Keyboard Navigation

| #   | Task                                                           | Test(s)                                                       |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | Calls onClose when Escape key is pressed (non-forced)          | `it("calls onClose when Escape key is pressed (non-forced)")` |
| 2   | Does not dismiss on Escape when forced=true                    | (no dedicated test for forced+Escape)                         |
| 3   | Tab wraps from last focusable to first focusable element       | (no dedicated test for Tab wrap forward)                      |
| 4   | Shift+Tab wraps from first focusable to last focusable element | (no dedicated test for Shift+Tab wrap backward)               |

### Event Callbacks

| #   | Task                                                         | Test(s)                                     |
| --- | ------------------------------------------------------------ | ------------------------------------------- |
| 1   | Fires onUswdstoggle with `{ open: true }` when modal opens   | (no dedicated test for onUswdstoggle open)  |
| 2   | Fires onUswdstoggle with `{ open: false }` when modal closes | (no dedicated test for onUswdstoggle close) |

### Edge Cases

| #   | Task                                                            | Test(s)                                                                                                                          |
| --- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Clicking inside modal content does not trigger backdrop dismiss | `it("does not call onClose when backdrop clicked in forced mode")` (partial; source checks event.target === event.currentTarget) |
| 2   | Modal with zero focusable children does not throw on Tab key    | (no dedicated test)                                                                                                              |
| 3   | Focus moves to first focusable element on open                  | (no dedicated test for initial focus placement)                                                                                  |
| 4   | Focus returns to trigger element on close                       | (no dedicated test for focus restore)                                                                                            |

### Accessibility

| #   | Task                                                                                | Test(s)                                                      |
| --- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Dialog has role=dialog and aria-modal=true                                          | (implicit in source, no dedicated test asserting attributes) |
| 2   | Dialog has aria-labelledby pointing to heading ID when heading is provided          | (implicit in source, no dedicated test)                      |
| 3   | Dialog has aria-describedby pointing to description ID when description is provided | (implicit in source, no dedicated test)                      |
| 4   | Close button has aria-label                                                         | `it("shows close button by default (forced=false)")`         |
| 5   | Close icon SVG has aria-hidden=true and focusable=false                             | (implicit in source, no dedicated test)                      |
| 6   | No axe violations                                                                   | `it("has no axe accessibility violations")`                  |

## Spec Conformance

- The `.usa-modal-overlay` div has `style={{ zIndex: 99999 }}` applied inline, matching the z-index that USWDS's own JavaScript would apply via `.usa-modal-wrapper.is-visible`. This ensures the modal overlay stacks above other positioned elements — including the combo-box options list (`z-index: 300`) — without requiring USWDS JS to be loaded.
