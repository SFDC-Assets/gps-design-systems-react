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

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set — taskStatus=notStarted, language=en, headingLevel=h3, no link) | `it("axe: no violations in default state")` |
| 2 | taskStatus=inProgress | `it("axe: no violations with taskStatus inProgress")` |
| 3 | taskStatus=completed | `it("axe: no violations with taskStatus completed")` |
| 4 | taskStatus=cannotStartYet | `it("axe: no violations with taskStatus cannotStartYet")` |
| 5 | taskStatus=error | `it("axe: no violations with taskStatus error")` |
| 6 | taskStatus=optional | `it("axe: no violations with taskStatus optional")` |
| 7 | language=fr | `it("axe: no violations with language fr")` |
| 8 | link set and deactivateLink=false (active anchor present) | `it("axe: no violations with active link")` |
| 9 | deactivateLink=true (link prop set but link disabled) | `it("axe: no violations with deactivateLink true")` |
| 10 | headingLevel=h2 | `it("axe: no violations with headingLevel h2")` |
| 11 | headingLevel=h4 | `it("axe: no violations with headingLevel h4")` |
| 12 | hintText set (string value) | `it("axe: no violations with hintText set")` |
| 13 | Invalid taskStatus value (silent reset to notStarted) | `it("axe: no violations when taskStatus is invalid (reset to notStarted)")` |
| 14 | Invalid headingLevel value (silent reset to h3) | `it("axe: no violations when headingLevel is invalid (reset to h3)")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: `link` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
- **NOTE**: The upstream component uses `label` (not `taskTitle`) for the task display name, and `taskId` (not `id`) for the unique identifier. The `taskStatus` enum values are camelCase strings: `notStarted`, `inProgress`, `completed`, `cannotStartYet`, `error`, `optional`.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
