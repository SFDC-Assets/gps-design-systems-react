# ComponentName

<!--
Copy this file to packages/<pkg>/src/components/<Name>/SPEC.md and fill in every section.
Delete all HTML comments before committing.
-->

## User Story

As a [persona], I want to [action], so that [outcome].

## Domain Subcomponents

<!-- List logical sub-pieces of the component and any sanitization notes. Delete if not applicable. -->

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `propName` | `type` | Yes/No | `default` | Notes |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |

### Security

<!-- Include only if component has URL or HTML props. Delete section otherwise. -->

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `href` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes href")` |

### Events

<!-- Include only if component emits custom events or has callback props. Delete section otherwise. -->

| # | Task | Test(s) |
|---|------|---------|

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering with a newly allocated function reference for any callback prop does not trigger extra renders | `it("re-render with new callback ref does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array | `it("useEffect deps contain no function or object references")` |

<!-- Add ### Focus Management, ### Event Guarding, ### Portal Prohibition, ### Z-Index Contract, ### Focus Trapping as needed. See UNIVERSAL_SPEC_MATRIX.md. -->

## i18n Context Contract

<!-- Include only if the component has a `language` prop. Delete section otherwise. -->

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from `OntarioContext` first, allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components inside the same `OntarioProvider` with no `language` prop reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances produce distinct, non-colliding `id` attributes (source: `useId()`) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |

### Validity Handle

<!-- Include only if this is a form input component. Delete section otherwise. -->

| # | Constraint | Test(s) |
|---|---|---|
| 1 | `checkValidity()` returns `false` when invalid | `it("ref.checkValidity() returns false when invalid")` |
| 2 | `reportValidity()` triggers constraint UI and returns validity state | `it("ref.reportValidity() triggers constraint UI and returns validity")` |
| 3 | `setCustomValidity(message)` sets a custom error message | `it("ref.setCustomValidity() sets a custom validity message")` |
| 4 | `setCustomValidity('')` clears the custom error | `it("ref.setCustomValidity('') clears the custom error")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source contains zero `@salesforce/*` imports | `it("has no @salesforce/* imports (static analysis)")` |

### Lazy Sanitization

<!-- Include only if component uses safeHtml() / DOMPurify. Delete section otherwise. -->

| # | Constraint | Test(s) |
|---|---|---|
| 1 | DOMPurify is not instantiated at module evaluation time | `it("DOMPurify is not instantiated at module load when window is unavailable")` |
| 2 | Importing in a headless environment does not throw | `it("component module does not throw when window.document is unavailable at import time")` |

### Controlled State

<!-- Include only if this is a form input component. Delete section otherwise. -->

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component holds no internal value state — displayed value is driven exclusively by the `value` prop | `it("does not update displayed value unless the value prop changes")` |
| 2 | Typing fires `onChange` but does not mutate the DOM value if the `value` prop is not updated | `it("typing fires onChange but does not mutate displayed value without prop update")` |

## Spec Conformance

<!-- List the short-form tags that apply. Common values: WRAP-1, SEC-1, SEC-1A, JSON-1, EVENT-MAP, PUBLIC-METHOD, NO-SANITIZE -->

- **WRAP-1**: Pass-through wrapper. [describe sanitization or lack thereof]

## Testing Matrix

Inherits all baseline contracts from [UNIVERSAL_SPEC_MATRIX.md](../../../../docs/UNIVERSAL_SPEC_MATRIX.md).

| ID | Applicable | Test(s) | Notes |
|---|---|---|---|
| LWS-1 | Yes | `it("re-render with new callback ref does not cause extra renders")` | |
| LWS-2 | No | N/A — not an overlay | |
| LWS-3 | No | N/A — not an overlay | |
| LWS-4 | No | N/A — no complex blur | |
| LWS-5 | No | N/A — no portal surface | |
| LWS-6 | No | N/A — no portal surface | |
| LWS-7 | No | N/A — no focus-trap surface | |
| PLAT-1 | Yes | `it("has no @salesforce/* imports (static analysis)")` | |
| PLAT-2 | No | N/A — not a form input | |
| SEC-1 | No | N/A — no HTML content props | |
| SEC-2 | No | N/A — no URL props | |
| SEC-3 | No | N/A — no HTML content props | |
| AODA-1 | Yes | `it("two instances generate unique IDs")` | |
| AODA-2 | Yes | Per-variant `it("axe: no violations in [variant]")` | |
| AODA-3 | No | N/A — not a form input | |
| I18N-1 | No | N/A — no language prop | |
| I18N-2 | No | N/A — no language prop | |
