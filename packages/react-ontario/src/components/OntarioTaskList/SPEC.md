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

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required at this level. Child `OntarioTask` components each sanitize their own `link` prop.
