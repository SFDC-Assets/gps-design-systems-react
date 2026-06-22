# OntarioHintExpander

## User Story

As a user filling out an Ontario government form, I want to expand a collapsible hint section to read detailed guidance without the extra text cluttering the form at all times, so that I can find the help I need without losing focus on the form.

## Domain Subcomponents

- **Content** — The expandable guidance text. May contain HTML markup when `contentType='html'`. When it does, the content is sanitized via `safeHtml()` before being passed to the upstream component.
- **Hint** — A string displayed inline above or beside the expander trigger.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `hint` | `string` | **Yes** | — | Trigger/toggle label text |
| `content` | `string` | **Yes** | — | Expanded guidance; HTML when `contentType='html'` |
| `contentType` | `'string' \| 'html'` | No | `'string'` | How `content` is rendered |
| `elementId` | `string` | No | — | Sets `id` on the element; drives button and panel ids internally |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `ariaControls` | `string` | No | — | Forwarded as `aria-controls` on the host element; consumed by upstream to link the expander button to its controlled panel |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes plain text `content` through unchanged | `it("passes plain text content through")` |
| 4 | Passes `language` through | `it("passes language prop through")` |
| 5 | Content panel is hidden (collapsed) by default | `it("content panel is hidden by default")` |
| 6 | Trigger button is present in the DOM | `it("renders a trigger button")` |
| 7 | `hint` text is used as the trigger button label | `it("uses hint as the trigger button label")` |
| 8 | `elementId` is applied to the element when provided | `it("applies elementId to the element")` |
| 9 | Defaults `language` to `'en'` when omitted | `it("defaults language to en when not provided")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `contentType` defaults to `'string'` when omitted | `it("contentType defaults to string when not provided")` |
| 2 | `ariaControls` is forwarded as the `aria-controls` attribute on the host element | `it("forwards ariaControls as aria-controls on the host element")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` via `safeHtml()` when `contentType='html'` — strips `<script>` | `it("sanitizes HTML content when contentType is html")` |
| 2 | Strips `onerror` attribute from HTML content | `it("strips onerror from HTML content")` |
| 3 | Strips `data:` URI from HTML content | `it("strips data: URI from HTML content")` |
| 4 | Passes plain text `content` without sanitization when `contentType='string'` | `it("does not sanitize plain string content")` |
| 5 | Allows safe HTML through (`<strong>`, `<a href="https:...">`) | `it("allows safe HTML through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Clicking the trigger expands the content panel | `it("clicking trigger expands the content panel")` |
| 2 | Clicking an open trigger collapses the content panel | `it("clicking trigger again collapses the content panel")` |
| 3 | Toggle callback fires with `open: true` when opening | `it("fires toggle callback with open true when opening")` |
| 4 | Toggle callback fires with `open: false` when closing | `it("fires toggle callback with open false when closing")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Trigger button has `aria-expanded="false"` when collapsed | `it("trigger has aria-expanded false when collapsed")` |
| 3 | Trigger button has `aria-expanded="true"` after expanding | `it("trigger has aria-expanded true when expanded")` |
| 4 | Trigger button has `aria-controls` pointing to the content panel id | `it("trigger aria-controls matches content panel id")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

### Focus Management

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Any programmatic focus call uses `queueMicrotask` rather than `setTimeout`, so focus shifts happen in the same JavaScript turn | `it("programmatic focus uses queueMicrotask not setTimeout")` |
| 2 | Mocking `document.activeElement` to return a disconnected or LWS proxy node does not cause the component to crash or throw | `it("handles proxy or disconnected activeElement without crashing")` |
| 3 | When the overlay/panel closes, focus is restored to the trigger element that was passed in, not retrieved from `document.activeElement` | `it("restores focus to the explicit trigger element on close")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (required props only: `hint` and `content`, collapsed state) | `it("axe: no violations in default state")` |
| 2 | Expanded state (panel open after trigger click) | `it("axe: no violations in expanded state")` |
| 3 | `contentType='html'` with safe HTML content | `it("axe: no violations with contentType html")` |
| 4 | `elementId` provided (custom id wired to button and panel) | `it("axe: no violations with elementId set")` |
| 5 | `language='fr'` | `it("axe: no violations with language fr")` |
| 6 | `ariaControls` provided | `it("axe: no violations with ariaControls set")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

### Lazy Sanitization

| # | Constraint | Test(s) |
|---|---|---|
| 1 | DOMPurify is not instantiated at module evaluation time — it is initialised lazily on the first call that needs it | `it("DOMPurify is not instantiated at module load when window is unavailable")` |
| 2 | Importing the component in a headless environment where `window.document` is unavailable does not throw | `it("component module does not throw when window.document is unavailable at import time")` |

## Spec Conformance

- **SEC-1D** (conditional): `content` is sanitized via `safeHtml()` only when `contentType='html'`. When `contentType='string'` (the default), the content is plain text and rendered as-is. The `safeHtml()` guard must check this flag before sanitizing.
- **WRAP-1**: `hint`, `elementId`, `language`, `ariaControls` forwarded unchanged.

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
| Programmatic focus via `queueMicrotask` | LWS · Focus | true | `it("programmatic focus uses queueMicrotask not setTimeout")` | Unit |
| Proxy `activeElement` safe | LWS · Focus | true | `it("handles proxy or disconnected activeElement without crashing")` | Unit |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | true | `it("DOMPurify is not instantiated at module load when window is unavailable")` | Unit |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
