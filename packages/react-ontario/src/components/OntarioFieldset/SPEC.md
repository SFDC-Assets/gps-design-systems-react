# OntarioFieldset

## User Story

As a user filling out an Ontario government form, I want related form controls grouped under a clear legend so that I understand what the group of fields is asking for, as required by WCAG 1.3.1 for grouped inputs.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `legend` | `string` | **Yes** | — | Fieldset legend text (group label) |
| `legendSize` | `'default' \| 'large' \| 'heading'` | No | `'default'` | Legend visual size; upstream spec confirms component renders correctly when this prop is omitted |

## Slots / Children

Accepts form control children (inputs, checkboxes, radios) rendered inside the fieldset. Children are passed through unchanged.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `legend` through | `it("passes legend prop through")` |
| 3 | Passes `legendSize` through | `it("passes legendSize prop through")` |
| 4 | Renders children inside the fieldset | `it("renders children")` |
| 5 | Renders a `<fieldset>` element in the DOM | `it("renders a <fieldset> element")` |
| 6 | Renders legend text inside a `<legend>` tag | `it("renders legend text inside a <legend> element")` |
| 7 | Applies the Ontario fieldset CSS class to the `<fieldset>` element | `it("applies ontario-fieldset class to fieldset")` |
| 8 | Applies the Ontario legend CSS class to the `<legend>` element | `it("applies ontario-fieldset__legend class to legend")` |
| 9 | Applies the correct size modifier class to legend when `legendSize` is `'large'` | `it("applies large size class to legend when legendSize is large")` |
| 10 | Applies the correct size modifier class to legend when `legendSize` is `'heading'` | `it("applies heading size class to legend when legendSize is heading")` |
| 11 | Omits the `<legend>` element when `legend` prop is not provided | `it("renders without a legend when legend prop is omitted")` |
| 12 | Renders multiple children inside the fieldset | `it("renders multiple children inside the fieldset")` |
| 13 | Renders correctly with only `legend` provided and no `legendSize` (upstream default contract) | `it("renders with default legendSize when legendSize prop is omitted")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when multiple form controls are children | `it("has no axe accessibility violations with multiple children")` |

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
| 1 | Default (legend provided, no legendSize set) | `it("axe: no violations in default state")` |
| 2 | legendSize='default' explicitly set | `it("axe: no violations with legendSize default")` |
| 3 | legendSize='large' | `it("axe: no violations with legendSize large")` |
| 4 | legendSize='heading' | `it("axe: no violations with legendSize heading")` |
| 5 | No legend prop provided | `it("axe: no violations when legend prop is omitted")` |
| 6 | With multiple form control children (checkboxes/radios) | `it("axe: no violations with multiple form control children")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. `legend` is plain text — no sanitization required.
- **DEFAULT-1**: `legendSize` is optional; the upstream component applies `'default'` sizing when the prop is omitted, confirmed by the upstream Stencil spec test `"should render the default legend size if no legendSize prop is passed"`.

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
