# OntarioButton

## User Story

As a user, I want to click a clearly labelled button or link to trigger an action or navigate to another page, so that I can complete tasks within an Ontario government service.

## Domain Subcomponents

- **ButtonType** — Maps four visual styles (`primary`, `secondary`, `tertiary`, `dangerous`) to Ontario Design System CSS classes.
- **HtmlType** — Controls the native HTML `type` attribute (`button`, `submit`, `reset`) for form integration. Silently ignored when `href` is set and the component renders as `<a>`.
- **Link mode** — When `href` is provided the component renders as an `<a>` element; the `href` value is passed through `sanitizeHref()` before reaching the DOM. `htmlType` has no effect in link mode.
- **Label priority** — When `label` is provided it overrides slot/children text as the visible button text and sets `aria-label`. When only `ariaLabelText` is provided it overrides only `aria-label` without affecting visible text content. When neither is set, slot/children text is used as both visible content and `aria-label` fallback.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'primary' \| 'secondary' \| 'tertiary' \| 'dangerous'` | No | `'secondary'` | Visual style |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | No | `'button'` | Native button type; ignored when `href` is set |
| `label` | `string` | No | — | Button text; **overrides slot/children** when set; also sets `aria-label` |
| `href` | `string` | No | — | When set, renders as `<a>`; **sanitized via `sanitizeHref()`** |
| `rel` | `string` | No | — | Link `rel` attribute (link mode only) |
| `target` | `string` | No | — | Link `target` attribute (link mode only) |
| `ariaLabelText` | `string` | No | — | Overrides `aria-label` only; does NOT change visible button text |
| `elementId` | `string` | No | — | Sets `id` on the rendered element |
| `disabled` | `boolean` | No | `false` | Disables the button element |
| `onClick` | `(e: MouseEvent) => void` | No | — | Click handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Renders a `<button>` element by default (no `href`) | `it("renders a button element by default")` |
| 3 | Renders an `<a>` element when `href` is provided | `it("renders an anchor element when href is provided")` |
| 4 | Renders `label` prop as button text content | `it("renders label prop as text")` |
| 5 | Renders child elements (children) as button content | `it("renders children")` |
| 6 | Renders as disabled when `disabled` prop is true | `it("renders as disabled when disabled=true")` |
| 7 | `label` prop overrides slot/children as visible text when both are provided | `it("label overrides slot content as visible text")` |
| 8 | `htmlType` prop is not forwarded when `href` is set (link mode ignores htmlType) | `it("does not forward htmlType in link mode")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `type` prop through to the underlying component | `it("passes type prop through")` |
| 2 | Passes `htmlType` prop as native button type | `it("passes htmlType prop through")` |
| 3 | Passes `ariaLabelText` to the underlying component | `it("passes ariaLabelText through")` |
| 4 | Passes `elementId` to the underlying component | `it("passes elementId through")` |
| 5 | Passes `rel` and `target` props in link mode | `it("passes rel and target in link mode")` |
| 6 | Applies correct Ontario CSS class for each `type` variant | `it("applies ontario class for type variant")` |
| 7 | Defaults `type` to `'secondary'` when not provided | `it("defaults type to secondary")` |
| 8 | Defaults `htmlType` to `'button'` when not provided | `it("defaults htmlType to button")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `href` via `sanitizeHref()` before passing to the component | `it("sanitizes href via sanitizeHref")` |
| 2 | Blocks `javascript:` URI in `href` (returns `#`) | `it("blocks javascript: href")` |
| 3 | Blocks mixed-case `javascript:` variant (e.g. `JaVaScRiPt:`) in `href` | `it("blocks mixed-case javascript: href")` |
| 4 | Blocks `data:` URI in `href` (returns `#`) | `it("blocks data: href")` |
| 5 | Allows `https:` href unchanged | `it("allows https href")` |
| 6 | Allows relative href unchanged | `it("allows relative href")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Calls `onClick` exactly once when the button is clicked | `it("fires onClick when clicked")` |
| 2 | Does not call `onClick` when the button is disabled | `it("does not fire onClick when disabled")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations in link mode | `it("has no axe accessibility violations in link mode")` |
| 3 | `ariaLabelText` is used as the accessible name of the button | `it("uses ariaLabelText as the accessible name")` |
| 4 | `ariaLabelText` overrides only `aria-label`; visible button text remains slot/children content | `it("ariaLabelText overrides aria-label without changing visible text")` |
| 5 | When neither `label` nor `ariaLabelText` is set, slot/children text is used as the accessible name fallback | `it("slot text is used as accessible name when label and ariaLabelText are absent")` |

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
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `type="primary"` | `it("axe: no violations with type primary")` |
| 3 | `type="secondary"` | `it("axe: no violations with type secondary")` |
| 4 | `type="tertiary"` | `it("axe: no violations with type tertiary")` |
| 5 | `type="dangerous"` | `it("axe: no violations with type dangerous")` |
| 6 | `disabled={true}` | `it("axe: no violations when disabled")` |
| 7 | Link mode (`href` set) | `it("axe: no violations in link mode")` |
| 8 | Link mode with `target="_blank"` and `rel="noopener noreferrer"` | `it("axe: no violations in link mode with target blank")` |
| 9 | `label` prop set (label overrides children) | `it("axe: no violations when label prop is set")` |
| 10 | `ariaLabelText` set (custom aria-label) | `it("axe: no violations when ariaLabelText is set")` |
| 11 | `htmlType="submit"` | `it("axe: no violations with htmlType submit")` |
| 12 | `htmlType="reset"` | `it("axe: no violations with htmlType reset")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-1**: `href` is sanitized by our wrapper before being forwarded to the upstream Stencil component. The upstream component does not perform its own href sanitization — this is our responsibility.
- **SEC-1A**: Mixed-case `javascript:` variants (e.g. `JaVaScRiPt:`) must also be blocked; `sanitizeHref()` normalises to lowercase before scheme comparison.
- **WRAP-1**: The wrapper applies `sanitizeHref` only to `href`. All other props are forwarded unchanged via spread. This keeps the wrapper minimal and the upstream component in control of rendering.
- **WRAP-2**: `label` overrides slot/children as visible text content AND sets `aria-label`. `ariaLabelText` overrides only `aria-label` without replacing visible text. These are two distinct label-priority mechanisms confirmed by upstream spec tests.
- **WRAP-3**: `htmlType` must not be forwarded when `href` is present. In link mode the upstream component renders `<a>` and silently drops `htmlType`; our wrapper should not rely on this silent drop — verify the prop is not forwarded or is explicitly excluded in link mode.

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
