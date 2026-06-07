# TaskList

## Overview
A checklist-style component for tracking completion of a set of tasks that may be completed in any order, as a group or over multiple sessions. Distinct from `StepIndicator` (which guides a linear single-session form) — TaskList is for multi-session, non-linear task completion like "Apply for benefits" (gather documents, complete identity verification, fill application sections). Sources: GOV.UK Design System, Netherlands NL. Applicable to Recruitment Applicant, Access Benefits, and Grantmaking sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tasks` | `Task[]` | Yes | — | List of tasks |
| `heading` | `string` | No | — | Optional section heading |
| `showProgress` | `boolean` | No | `false` | Show "X of Y tasks completed" summary |
| `className` | `string` | No | — | Additional CSS classes |

### Task type
```ts
{
  id: string;
  label: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'cannot-start';
  href?: string;              // Link to start/continue the task
  hint?: string;              // Optional hint text below label
  dependencies?: string[];    // IDs of tasks that must be completed first (drives cannot-start)
}
```

## Behavior Specifications

### Rendering
- Optional progress summary: "X of Y tasks completed"
- Ordered list of tasks; each task: status tag + label (linked when available) + optional hint
- Status tag vocabulary: "Not started" (blue), "In progress" (blue/partial), "Completed" (green), "Cannot start yet" (gray)
- Completed tasks: label remains linked; checkmark icon
- Cannot-start tasks: no link; gray styling; `hint` may explain dependencies
- Groups of tasks can be represented by passing a `group` property on tasks (render with group headings)

### Interactions
- Task label link: navigates to `href` to start/continue the task
- No check/uncheck via this component — status is driven by data (from Salesforce backend)
- Cannot-start tasks: link not rendered; no keyboard interaction

### States
- **Not started**: label linked; "Not started" tag
- **In progress**: label linked; "In progress" tag (blue)
- **Completed**: label still linked (for review); "Completed" green tag + checkmark
- **Cannot start**: no link; "Cannot start yet" gray tag

### Accessibility
- Root: `<ol>` (ordered — order is meaningful for dependencies)
- Each task: `<li>` containing status tag + label link + optional hint
- Cannot-start tasks: label rendered as `<span>` (not `<a>`) — not interactive
- Status tags: use `StatusBadge` component; include sr-only "Status:" prefix
- `showProgress` summary: `<p aria-live="polite">` so screen readers hear updates when tasks complete
- Hint text: associated with task label via `aria-describedby` on the `<li>` or hint adjacent to label
- WCAG 2.4.4: link text (task label) is descriptive; no "click here" labels

### USWDS Conventions
- Root: `usa-task-list`
- Task item: `usa-task-list__item`
- Task label: `usa-task-list__label`
- Status tag: `usa-tag` with status-appropriate modifier
- Hint: `usa-task-list__hint usa-hint`
- Progress summary: `usa-task-list__progress`

## Test Scenarios (Given/When/Then)

**Scenario: Not-started task renders with link**
- Given: task `{status:'not-started', label:'Upload documents', href:'/upload'}`
- When: rendered
- Then: "Upload documents" link to "/upload"; "Not started" tag

**Scenario: Completed task renders with checkmark**
- Given: task `{status:'completed', label:'Identity verified', href:'/verify'}`
- When: rendered
- Then: "Identity verified" link; "Completed" green tag; checkmark icon

**Scenario: Cannot-start task has no link**
- Given: task `{status:'cannot-start', label:'Submit application', hint:'Complete identity verification first'}`
- When: rendered
- Then: "Submit application" rendered as `<span>` (not link); "Cannot start yet" tag; hint text visible

**Scenario: Progress summary shows correct count**
- Given: `showProgress={true}`; 2 of 5 tasks completed
- When: rendered
- Then: "2 of 5 tasks completed" text visible

**Scenario: Progress announces on change**
- Given: `showProgress={true}`; task completes; count changes
- When: count updates
- Then: `aria-live="polite"` region announces updated count

**Scenario: Status tags have "Status:" prefix**
- Given: task with `status="in-progress"`
- When: accessibility tree read
- Then: status tag announces "Status: In progress"

**Scenario: Ordered list structure**
- Given: any TaskList
- When: DOM inspected
- Then: root is `<ol>` — order is semantically meaningful

**Scenario: Hint text associated with task**
- Given: task with hint text
- When: accessibility tree inspected
- Then: hint text readable in context of task label

**Scenario: In-progress task labeled correctly**
- Given: task `{status:'in-progress', label:'Fill application form', href:'/form'}`
- When: rendered
- Then: link present; "In progress" tag (blue)

## Edge Cases
- All tasks completed: progress summary shows "5 of 5 tasks completed"; all items still linked for review
- Task with no `href` and `status='not-started'`: label renders as `<span>` since it's not actionable; log console.warn
- `dependencies` array: component uses this data to auto-set `status='cannot-start'` if dependency tasks are not completed (optional feature; document if implemented)
