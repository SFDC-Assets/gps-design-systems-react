# OntarioTask

## User Story

As a user working through an Ontario government task list, I want to see each task as a labelled item with a clear status and a direct link so that I know which tasks are complete, incomplete, or not yet available.

## Domain Subcomponents

- **TaskStatuses** — Completion state (camelCase string values from `TaskStatuses` enum): `'notStarted'` | `'inProgress'` | `'completed'` | `'cannotStartYet'` | `'error'` | `'optional'`.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `taskId` | `string` | **Yes** | — | Unique identifier; used to construct `aria-labelledby="task-label--{taskId}"` and hint-text element IDs |
| `label` | `string` | **Yes** | — | Task display name rendered as the heading text |
| `taskStatus` | `TaskStatuses` | No | `'notStarted'` | Current task completion state; invalid values silently reset to `'notStarted'` |
| `link` | `string` | No | `undefined` | URL to the task page; **sanitized via `sanitizeHref()`** when present |
| `deactivateLink` | `boolean` | No | `false` | When `true`, disables the link even if `link` is provided |
| `headingLevel` | `'h2' \| 'h3' \| 'h4'` | No | `'h3'` | Heading element level for the task label; invalid values silently reset to `'h3'` |
| `hintText` | `string \| Hint` | No | `undefined` | Optional hint text displayed beneath the task label |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language; defaults to `'en'` when omitted or invalid |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props (`taskId`, `label`, `taskStatus`) | `it("renders without crashing")` |
| 2 | Passes `label` through to the underlying web component | `it("passes label prop through")` |
| 3 | Passes `taskId` through to the underlying web component | `it("passes taskId prop through")` |
| 4 | Passes `taskStatus` through to the underlying web component | `it("passes taskStatus prop through")` |
| 5 | Passes `deactivateLink` through to the underlying web component | `it("passes deactivateLink prop through")` |
| 6 | Passes `language` through to the underlying web component | `it("passes language prop through")` |
| 7 | Passes `headingLevel` through to the underlying web component | `it("passes headingLevel prop through")` |
| 8 | Passes `hintText` through to the underlying web component | `it("passes hintText prop through")` |
| 9 | Renders `label` as visible text in the DOM | `it("renders label as visible text")` |
| 10 | Renders an `<a>` element when `link` is set and `deactivateLink` is `false` | `it("renders an anchor element when link is active")` |
| 11 | Does not render an `<a>` element when `deactivateLink` is `true` | `it("does not render anchor when deactivateLink is true")` |
| 12 | Does not render an `<a>` element when `link` is omitted | `it("does not render anchor when link is omitted")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `language` to `'en'` when the prop is omitted | `it("defaults language to en when omitted")` |
| 2 | Renders English status label when `language` is `'en'` | `it("renders english status label when language is en")` |
| 3 | Renders French status label when `language` is `'fr'` | `it("renders french status label when language is fr")` |
| 4 | Defaults `taskStatus` to `'notStarted'` when the prop is omitted | `it("defaults taskStatus to notStarted when omitted")` |
| 5 | Accepts `'notStarted'` as a valid `taskStatus` value | `it("accepts notStarted as taskStatus")` |
| 6 | Accepts `'inProgress'` as a valid `taskStatus` value | `it("accepts inProgress as taskStatus")` |
| 7 | Accepts `'completed'` as a valid `taskStatus` value | `it("accepts completed as taskStatus")` |
| 8 | Accepts `'cannotStartYet'` as a valid `taskStatus` value | `it("accepts cannotStartYet as taskStatus")` |
| 9 | Accepts `'error'` as a valid `taskStatus` value | `it("accepts error as taskStatus")` |
| 10 | Accepts `'optional'` as a valid `taskStatus` value | `it("accepts optional as taskStatus")` |
| 11 | Defaults `headingLevel` to `'h3'` when the prop is omitted | `it("defaults headingLevel to h3 when omitted")` |
| 12 | Forwards updated `taskStatus` prop when it changes after initial render | `it("forwards updated taskStatus on prop change")` |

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
| 4 | Link `href` attribute is present and correct when `link` is set and `deactivateLink` is `false` | `it("link href is set correctly when link is active")` |
| 5 | Link `href` attribute is absent or safe when `deactivateLink` is `true` | `it("link href is absent or safe when deactivateLink is true")` |
| 6 | `taskId` is forwarded so that `aria-labelledby="task-label--{taskId}"` resolves correctly | `it("taskId produces correct aria-labelledby target")` |

## Spec Conformance

- **SEC-2**: `link` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
- **NOTE**: The upstream component uses `label` (not `taskTitle`) for the task display name, and `taskId` (not `id`) for the unique identifier. The `taskStatus` enum values are camelCase strings: `notStarted`, `inProgress`, `completed`, `cannotStartYet`, `error`, `optional`.
