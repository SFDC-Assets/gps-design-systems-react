# Universal Specification Matrix

Every component spec in this monorepo — whether `@sfgps-ds/react-uswds`, `@sfgps-ds/react-ontario`, or a custom package — inherits the baseline contracts defined here. A component SPEC.md only needs to declare which rows apply and supply the component-specific `it(...)` string. The constraint prose, tier, and rationale live here once and are never duplicated.

---

## How to use this matrix

In your component SPEC.md, replace the full Testing Matrix table with an **Applicability Override Table**:

```markdown
## Testing Matrix

Inherits all baseline contracts from [UNIVERSAL_SPEC_MATRIX.md](../../../../docs/UNIVERSAL_SPEC_MATRIX.md).

| ID | Applicable | Test(s) | Notes |
|---|---|---|---|
| LWS-1 | Yes | `it("re-render with new callback ref does not cause extra renders")` | |
| LWS-2 | No | N/A — not an overlay | |
| LWS-3 | No | N/A — not an overlay | |
| LWS-4 | No | N/A — no complex blur | |
| LWS-5 | No | N/A — no portal surface | |
| LWS-6 | No | N/A — no floating layer | |
| LWS-7 | No | N/A — no focus-trap surface | |
| PLAT-1 | Yes | `it("has no @salesforce/* imports (static analysis)")` | |
| PLAT-2 | No | N/A — not a form input | |
| SEC-1 | No | N/A — no HTML content props | |
| SEC-2 | No | N/A — no URL props | |
| AODA-1 | Yes | `it("two instances generate unique IDs")` | |
| AODA-2 | Yes | Per-variant `it("axe: no violations in [variant]")` | |
| AODA-3 | No | N/A — not a form input | |
| I18N-1 | No | N/A — no language prop | |
| I18N-2 | No | N/A — no language prop | |
```

Omit the `Notes` column if unused. Add component-specific rows below the baseline rows.

---

## Baseline Contracts

### LWS — Lightning Web Security

LWS wraps all component references and DOM nodes in a proxy membrane. The contracts below prevent the three most common LWS-induced failures.

| ID | Constraint | Default Tier | Rationale |
|---|---|---|---|
| **LWS-1** | No function or object prop appears in a `useEffect` dependency array. Only primitives and stable refs are allowed. | Unit | LWS re-proxies every object/function on each render, breaking referential equality and causing infinite re-render loops. |
| **LWS-2** | Any post-render focus shift uses `queueMicrotask`, not `setTimeout`. | Unit | `setTimeout` crosses the LWS scheduler boundary; `queueMicrotask` remains in the same turn. Applies only to overlay/dialog components. |
| **LWS-3** | `document.activeElement` is never used for focus restoration. An explicit ref or a saved element reference is used instead. | Unit | `document.activeElement` may return a disconnected LWS proxy node. Applies only to overlay/dialog components. |
| **LWS-4** | `relatedTarget.closest()` is never used for blur-event handling. An internal boolean ref (e.g. `isSelectingRef`) guards composite-widget blur instead. | Unit | `relatedTarget` traversal fails across LWS namespace boundaries. Applies only to components with composite widgets (date picker, dropdown, search). |
| **LWS-5** | No `ReactDOM.createPortal(..., document.body)` call exists in the component source. | Unit (static analysis) | LWS blocks cross-root `document.body` mutations outside the component's Locker root. Applies to overlay/floating-panel components. |
| **LWS-6** | The component mounts its floating layer without triggering LWS `document.body` mutation errors in the Salesforce sandbox. | **E2E (Playwright)** | Cannot be verified in jsdom; requires a real LWS runtime. Applies to overlay/floating-panel components. |
| **LWS-7** | Tab/Shift+Tab keyboard navigation is explicitly trapped within a modal or open panel; a purely visual blocking overlay is insufficient. | **E2E (Playwright)** | LWS re-targets keyboard events across namespace boundaries; only a real LWS sandbox confirms the trap holds. Applies to modal/dialog/fullscreen-overlay components. |

### PLAT — Platform Boundary

UI components must be completely ignorant of the Salesforce platform and data layer.

| ID | Constraint | Default Tier | Rationale |
|---|---|---|---|
| **PLAT-1** | The component source file contains zero `@salesforce/*` imports. | Unit (static analysis) | A Salesforce-specific import makes the component undeployable outside LWC and untestable in jsdom. |
| **PLAT-2** | The component holds no internal value state. The displayed value is driven exclusively by the `value` prop; typing fires `onChange` but must not mutate the DOM without a prop update from the caller. | Unit | Uncontrolled state makes the component unpredictable in a LWC-bridge architecture where the parent owns all state. Applies to all form input components. |

### SEC — Security & Sanitization

Government data requires defense-in-depth at the wrapper layer.

| ID | Constraint | Default Tier | Rationale |
|---|---|---|---|
| **SEC-1** | DOMPurify is not instantiated at module evaluation time. It is initialized lazily on the first call. | Unit | Module-eval-time initialization triggers the DOMPurify constructor inside the LWS proxy sandbox, which may throw. Applies to components with rich-HTML content props. |
| **SEC-2** | All dynamic URL props pass through `sanitizeHref()` before reaching the DOM. Blocks `javascript:`, `data:`, and mixed-case bypasses; allows `https:`, `http:`, `mailto:`, `tel:`, and relative paths. | Unit | Upstream Stencil components do not sanitize hrefs. The wrapper is the only sanitization layer. Applies to components with `href`, `url`, or `link` props. |
| **SEC-3** | All rich-HTML content props pass through `safeHtml()` (DOMPurify wrapper). Strips `<script>`, `onerror`, and `data:` URI payloads. | Unit | Inline HTML content is an XSS vector; government content may arrive via CMS or user input. Applies to components where a prop controls rendered HTML markup. |

### AODA — Accessibility (AODA/WCAG)

Accessibility is structurally enforced, not incidental.

| ID | Constraint | Default Tier | Rationale |
|---|---|---|---|
| **AODA-1** | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes. `useId()` is the mandated ID source; `Math.random()` is forbidden. | Unit | `Math.random()` produces collisions under SSR and concurrent rendering. Colliding IDs break `htmlFor`/`aria-labelledby` wiring. |
| **AODA-2** | Every meaningful prop variant has a mandated axe-core accessibility sweep (`axe.run(container)`). | Unit | Axe catches WCAG 2.1 AA violations (missing labels, invalid roles, contrast) that are invisible to structural assertions. |
| **AODA-3** | The component exposes `checkValidity()`, `reportValidity()`, and `setCustomValidity(message)` via `forwardRef`. | Unit | LWC bridge callers cannot reach the native input directly; these methods are the only standards-compliant validation API. Applies to all form input components. |

### I18N — Internationalisation (Prop-Override Pattern)

In a Salesforce UIBundle architecture, locale comes from a global provider, not per-component props.

| ID | Constraint | Default Tier | Rationale |
|---|---|---|---|
| **I18N-1** | When the `language` prop is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`). The wrapper must not hardcode `'en'` or any other locale string as a fallback in the wrapper layer. | Unit | Hardcoded fallbacks break multi-tenant deployments where the platform controls locale. |
| **I18N-2** | When the `language` prop is explicitly provided, it overrides the value supplied by `OntarioContext`. | Unit | Enables instance-level locale override without requiring a separate provider; the `prop ?? context` precedence is the canonical pattern. |

---

## Z-Index Contract (overlay components only)

This contract does not have a universal row because it applies to a small surface. Document it inline in the component's `## LWS Contract` section when the component renders a floating layer.

| Sub-constraint | Tier |
|---|---|
| Floating layer applies a named z-index design token (e.g. `var(--ods-z-index-overlay)`) with a value exceeding Salesforce platform elements (> 9999). Hard-coded integers are forbidden. | Unit |
| Floating layer confirmed to stack above Salesforce platform-injected UI in the sandbox. | **E2E (Playwright)** |

---

## Applicability rules

| Component type | LWS-1 | LWS-2/3 | LWS-4 | LWS-5/6 | LWS-7 | PLAT-1 | PLAT-2 | SEC-1 | SEC-2 | SEC-3 | AODA-1 | AODA-2 | AODA-3 | I18N-1/2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Pure display / badge | Yes | No | No | No | No | Yes | No | No | No | No | Yes | Yes | No | if `language` prop |
| Form input | Yes | No | No | No | No | Yes | Yes | No | No | No | Yes | Yes | Yes | if `language` prop |
| Composite widget (dropdown, date) | Yes | No | Yes | No | No | Yes | Yes | No | No | No | Yes | Yes | Yes | if `language` prop |
| Navigation / header | Yes | Yes | No | Yes | No | Yes | No | No | Yes | No | Yes | Yes | No | if `language` prop |
| Modal / full-screen overlay | Yes | Yes | No | Yes | Yes | Yes | No | No | No | No | Yes | Yes | No | if `language` prop |
| Rich-HTML content | Yes | No | No | No | No | Yes | No | Yes | No | Yes | Yes | Yes | No | if `language` prop |

---

## Execution Tier key

| Tier | Runner | What it can verify |
|---|---|---|
| **Unit** | Vitest + jsdom | Props, events, ARIA attributes, DOM structure, controlled state, static analysis |
| **Unit (static analysis)** | Grep / AST check in Vitest | Absence of forbidden imports or API calls in source code |
| **E2E (Playwright)** | Playwright in a real browser or Salesforce LWS sandbox | Portal body-mutation errors, z-index visual stacking, Tab focus-trap through LWS event proxy, cross-browser keyboard behaviour |
| **—** | N/A | Contract does not apply to this component |

---

## Adding a new component

1. Copy `docs/SPEC_TEMPLATE.md` to `packages/<pkg>/src/components/<Name>/SPEC.md`.
2. Fill in User Story, Props, and Task List sections.
3. In the Testing Matrix, mark each baseline row `Yes` or `No` and supply the `it(...)` string for `Yes` rows.
4. Add component-specific rows below the baseline rows for any behaviour not covered by the universal contracts.
5. For overlay components, add the Z-Index Contract inline in `## LWS Contract`.
