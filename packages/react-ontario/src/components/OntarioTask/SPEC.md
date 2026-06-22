# OntarioTask

## User Story

As a user working through an Ontario government task list, I want to see each task as a labelled item with a clear status and a direct link so that I know which tasks are complete, incomplete, or not yet available.

## Domain Subcomponents

- **TaskStatus** — Completion state: `'complete'` | `'in-progress'` | `'not-started'` | `'locked'`.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `taskTitle` | `string` | **Yes** | — | Task display name |
| `taskStatus` | `TaskStatus` | **Yes** | — | Current task completion state |
| `link` | `string` | **Yes** | — | URL to the task page; **sanitized via `sanitizeHref()`** |
| `deactivateLink` | `boolean` | **Yes** | `false` | When `true`, disables the link (e.g. for locked tasks) |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with all required props | `it("renders without crashing")` |
| 2 | Passes `taskTitle` through | `it("passes taskTitle prop through")` |
| 3 | Passes `taskStatus` through | `it("passes taskStatus prop through")` |
| 4 | Passes `deactivateLink` through | `it("passes deactivateLink prop through")` |
| 5 | Passes `language` through | `it("passes language prop through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `link` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes link — blocks javascript:")` |
| 2 | Sanitizes `link` — blocks `data:` | `it("sanitizes link — blocks data:")` |
| 3 | Allows `https:` `link` unchanged | `it("allows https link unchanged")` |
| 4 | Allows relative `link` unchanged | `it("allows relative link unchanged")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-2**: `link` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
