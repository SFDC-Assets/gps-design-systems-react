# OntarioTaskList

## User Story

As a user completing a multi-step Ontario government process, I want to see an organised list of tasks with clear headings for each group so that I can understand what must be completed, in what order, and what my overall progress is.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `label` | `string` | **Yes** | — | Heading text for the task list; upstream prop is `label`, not `taskListTitle` |
| `headingLevel` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5'` | No | `'h2'` | HTML heading element to use; invalid values fall back to `'h2'` with a console warning |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language; controls completion-text output |

## Slots / Children

Accepts `OntarioTask` components as children (slot-based). The wrapper passes children through to the underlying web component unchanged. Each child `OntarioTask` handles its own `link` sanitization per its own SPEC.

Task count (completed / total) is computed by the upstream component via `MutationObserver` watching `data-task-status` attributes on slotted `ontario-task` children — no event prop is needed on the React wrapper for this.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `label` | `it("renders without crashing")` |
| 2 | Passes `label` through to the underlying web component | `it("passes label prop through")` |
| 3 | Passes `language` through to the underlying web component | `it("passes language prop through")` |
| 4 | Renders `OntarioTask` children | `it("renders OntarioTask children")` |
| 5 | Renders the correct number of child `OntarioTask` items | `it("renders correct number of OntarioTask children")` |
| 6 | Renders without crashing when no optional props are provided (only `label`) | `it("renders with only required props")` |
| 7 | Renders without crashing when zero children are provided | `it("renders with no children")` |
| 8 | Renders task heading text for each child task | `it("renders task heading text for each child")` |
| 9 | Forwards updated `label` value when prop changes after initial render | `it("forwards updated label when prop changes")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `language` to `'en'` when prop is omitted | `it("defaults language to en when not provided")` |
| 2 | Passes `language="fr"` through to the underlying web component | `it("passes fr language prop through")` |
| 3 | Passes `headingLevel` through to the underlying web component | `it("passes headingLevel prop through")` |
| 4 | Defaults `headingLevel` to `'h2'` when prop is omitted | `it("defaults headingLevel to h2 when not provided")` |
| 5 | Passes all valid `headingLevel` enum values (`'h1'`–`'h5'`) through without modification | `it("passes each valid headingLevel value through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | No React event prop is required for task-count updates; the upstream component tracks `data-task-status` changes internally via `MutationObserver` | `it("does not require onTaskListStatusChange event prop")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when rendered with multiple `OntarioTask` children | `it("has no axe violations with multiple children")` |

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
| 1 | Default (only required `label` prop set, no children) | `it("axe: no violations in default state")` |
| 2 | With multiple `OntarioTask` children | `it("axe: no violations with multiple OntarioTask children")` |
| 3 | With zero children | `it("axe: no violations with no children")` |
| 4 | `headingLevel="h1"` | `it("axe: no violations with headingLevel h1")` |
| 5 | `headingLevel="h3"` | `it("axe: no violations with headingLevel h3")` |
| 6 | `headingLevel="h4"` | `it("axe: no violations with headingLevel h4")` |
| 7 | `headingLevel="h5"` | `it("axe: no violations with headingLevel h5")` |
| 8 | `language="fr"` | `it("axe: no violations with language fr")` |
| 9 | Two instances rendered simultaneously on the same page | `it("axe: no violations with two instances on the same page")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required at this level. Child `OntarioTask` components each sanitize their own `link` prop.
- **PROP-LABEL**: The upstream web component prop is `label` (not `taskListTitle`). React wrapper must forward as `label`.
- **PROP-HEADINGLEVEL**: `headingLevel` accepts `'h1' | 'h2' | 'h3' | 'h4' | 'h5'`; default is `'h2'`. The upstream component validates and falls back to `'h2'` for invalid values — the wrapper passes the prop through and relies on upstream validation.
- **NO-STATUS-EVENT**: The upstream component has no custom event for task status changes. Progress tracking is handled internally by the upstream component's `MutationObserver`. Do not add an `onTaskListStatusChange` event prop to the wrapper.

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
