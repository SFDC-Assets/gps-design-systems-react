# OntarioHintText

## User Story

As a user filling out an Ontario government form, I want to see brief instructional hint text displayed near a form field so that I understand the expected format or constraints before I start typing.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `hint` | `string` | **Yes** | — | Hint text to display; rendered as text content, not HTML |
| `elementId` | `string` | No | — | Sets `id` on the element for label association |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `hint` | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes `elementId` through | `it("passes elementId prop through")` |
| 4 | Rendered element has `id` attribute equal to `elementId` when provided | `it("sets id attribute to elementId value when provided")` |
| 5 | Rendered element exposes an `id` attribute even when `elementId` is omitted (auto-generated) | `it("renders an id attribute when elementId is not provided")` |
| 6 | Does not render visible content when `hint` is an empty string | `it("renders nothing visible when hint is empty string")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `hint` prop with only whitespace renders no meaningful text | `it("renders no meaningful text when hint is whitespace only")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | `hint` containing HTML markup is forwarded as a plain string and not interpreted as HTML (no sanitization needed; upstream renders it as text content) | `it("forwards hint containing markup as plain text")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | The element `id` (from `elementId`) can be referenced by an associated input's `aria-describedby` | `it("id is referenceable by aria-describedby on an associated input")` |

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
| 1 | Default (required `hint` prop set, no `elementId`) | `it("axe: no violations in default state")` |
| 2 | `elementId` explicitly provided | `it("axe: no violations when elementId is provided")` |
| 3 | `hint` is an empty string | `it("axe: no violations when hint is empty string")` |
| 4 | `hint` contains only whitespace | `it("axe: no violations when hint is whitespace only")` |
| 5 | Component rendered alongside an `<input>` whose `aria-describedby` references the hint element's `id` | `it("axe: no violations when associated to an input via aria-describedby")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. `hint` is plain text rendered as text content by the upstream component — no sanitization required on the React wrapper side.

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
