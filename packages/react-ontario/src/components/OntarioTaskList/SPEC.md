# OntarioTaskList

## User Story

As a user completing a multi-step Ontario government process, I want to see an organised list of tasks with clear headings for each group so that I can understand what must be completed, in what order, and what my overall progress is.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `taskListTitle` | `string` | **Yes** | — | Accessible title for the task list |
| `onTaskListStatusChange` | `(status: TaskListStatus) => void` | No | — | Fired when any task's status changes |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Slots / Children

Accepts `OntarioTask` components as children (slot-based). The wrapper passes children through to the underlying web component unchanged. Each child `OntarioTask` handles its own `link` sanitization per its own SPEC.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `taskListTitle` | `it("renders without crashing")` |
| 2 | Passes `taskListTitle` through | `it("passes taskListTitle prop through")` |
| 3 | Passes `language` through | `it("passes language prop through")` |
| 4 | Renders `OntarioTask` children | `it("renders OntarioTask children")` |
| 5 | Renders the correct number of child `OntarioTask` items | `it("renders correct number of OntarioTask children")` |
| 6 | Renders without crashing when no optional props are provided (only `taskListTitle`) | `it("renders with only required props")` |
| 7 | Renders without crashing when zero children are provided | `it("renders with no children")` |
| 8 | Renders task heading text for each child task | `it("renders task heading text for each child")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `language` to `'en'` when prop is omitted | `it("defaults language to en when not provided")` |
| 2 | Passes `language="fr"` through to the underlying web component | `it("passes fr language prop through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | `onTaskListStatusChange` is called when a child task status changes | `it("calls onTaskListStatusChange when task status changes")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when rendered with multiple `OntarioTask` children | `it("has no axe violations with multiple children")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required at this level. Child `OntarioTask` components each sanitize their own `link` prop.
