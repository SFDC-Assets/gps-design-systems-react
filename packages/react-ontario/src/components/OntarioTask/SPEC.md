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
| 6 | Renders `taskTitle` as visible text in the DOM | `it("renders taskTitle as visible text")` |
| 7 | Renders an `<a>` element when `deactivateLink` is `false` | `it("renders an anchor element when link is active")` |
| 8 | Does not render an `<a>` element when `deactivateLink` is `true` | `it("does not render anchor when deactivateLink is true")` |
| 9 | Applies a CSS class corresponding to `taskStatus` value | `it("applies status class based on taskStatus prop")` |
| 10 | Applies a different CSS class for each distinct `taskStatus` value | `it("applies correct class for each taskStatus value")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `language` to `'en'` when the prop is omitted | `it("defaults language to en when omitted")` |
| 2 | Renders English status label when `language` is `'en'` | `it("renders english status label when language is en")` |
| 3 | Renders French status label when `language` is `'fr'` | `it("renders french status label when language is fr")` |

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
| 2 | No axe violations when `deactivateLink` is `true` (locked state) | `it("has no axe violations when deactivateLink is true")` |
| 3 | Task status is communicated accessibly (visible text or aria label) | `it("status is accessible as text or aria label")` |
| 4 | Link `href` attribute is present and correct when `deactivateLink` is `false` | `it("link href is set correctly when link is active")` |
| 5 | Link `href` attribute is absent or safe when `deactivateLink` is `true` | `it("link href is absent or safe when deactivateLink is true")` |

## Spec Conformance

- **SEC-2**: `link` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
