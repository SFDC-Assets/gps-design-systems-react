# StepIndicator

## User Story

As a user completing a multi-step form, I want a visual progress indicator showing which steps are complete, current, and remaining so that I understand my position in the process and how much is left.

## Domain Subcomponents

- **Segment list** — ordered list (`<ol>`) of step segments; each segment carries a status class (complete, current, or default/incomplete)
- **Segment label** — visible label per step with a screen-reader-only status announcement ("completed", "current", "not completed")
- **Heading** — dynamic heading element displaying "Step X of Y" and the current step label

## Task List

### Rendering

| #   | Task                                            | Test(s)                                                                    |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | Renders wrapper with `usa-step-indicator` class | `it("renders without crashing")`, `it("has the usa-step-indicator class")` |
| 2   | Renders all step labels                         | `it("renders step labels")`                                                |
| 3   | Renders current step number in heading          | `it("renders current step count in heading")`                              |
| 4   | Renders total steps count in heading            | `it("renders total steps count in heading")`                               |

### Props / Variants

| #   | Task                                                            | Test(s)                                         |
| --- | --------------------------------------------------------------- | ----------------------------------------------- |
| 5   | Adds `usa-step-indicator--counters` class when `counters=true`  | `it("adds counters class when counters=true")`  |
| 6   | Adds `usa-step-indicator--no-labels` class when `noLabels=true` | `it("adds no-labels class when noLabels=true")` |
| 7   | Accepts `steps` as a JSON string                                | `it("accepts steps as a JSON string")`          |
| 8   | Adds `usa-step-indicator--center` class when `centered=true`    | (source code; no dedicated test)                |
| 9   | Configurable heading level (h2-h6), defaults to h4              | (source code guard; no dedicated test)          |

### State & Interactions

No interactive state -- StepIndicator is a read-only progress display.

### Event Callbacks

No event callbacks.

### Edge Cases

| #   | Task                                                               | Test(s)                                    |
| --- | ------------------------------------------------------------------ | ------------------------------------------ |
| 10  | Gracefully handles empty/invalid JSON string (renders no segments) | (source code try/catch; no dedicated test) |
| 11  | Defaults to first step when no step has `status: "current"`        | (source code fallback; no dedicated test)  |

### Accessibility

| #   | Task                                                                     | Test(s)                                                       |
| --- | ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| 12  | No axe violations                                                        | `it("has no axe accessibility violations")`                   |
| 13  | Sets `aria-current="step"` on the current segment                        | `it("marks the current step segment with aria-current=step")` |
| 14  | Applies `--complete` class to finished steps                             | `it("applies complete class to finished steps")`              |
| 15  | Applies `--current` class to the active step                             | `it("applies current class to the active step")`              |
| 16  | Screen-reader-only text announces step status per segment                | (source code `.usa-sr-only`; no dedicated assertion)          |
| 17  | Wrapper has `aria-label="progress"`                                      | (source code; no dedicated assertion)                         |
| 18  | Segment list has `aria-hidden="true"` when `noLabels=true` (visual-only) | (source code conditional; no dedicated assertion)             |
