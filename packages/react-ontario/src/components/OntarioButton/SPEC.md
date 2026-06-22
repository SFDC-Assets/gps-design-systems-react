# OntarioButton

## User Story

As a user, I want to click a clearly labelled button or link to trigger an action or navigate to another page, so that I can complete tasks within an Ontario government service.

## Domain Subcomponents

- **ButtonType** — Maps four visual styles (`primary`, `secondary`, `tertiary`, `dangerous`) to Ontario Design System CSS classes.
- **HtmlType** — Controls the native HTML `type` attribute (`button`, `submit`, `reset`) for form integration.
- **Link mode** — When `href` is provided the component renders as an `<a>` element; the `href` value is passed through `sanitizeHref()` before reaching the DOM.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'primary' \| 'secondary' \| 'tertiary' \| 'dangerous'` | No | `'secondary'` | Visual style |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | No | `'button'` | Native button type |
| `label` | `string` | No | — | Button text (alternative to children) |
| `href` | `string` | No | — | When set, renders as `<a>`; **sanitized via `sanitizeHref()`** |
| `rel` | `string` | No | — | Link `rel` attribute (link mode only) |
| `target` | `string` | No | — | Link `target` attribute (link mode only) |
| `ariaLabelText` | `string` | No | — | Overrides accessible label |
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

## Spec Conformance

- **SEC-1**: `href` is sanitized by our wrapper before being forwarded to the upstream Stencil component. The upstream component does not perform its own href sanitization — this is our responsibility.
- **SEC-1A**: Mixed-case `javascript:` variants (e.g. `JaVaScRiPt:`) must also be blocked; `sanitizeHref()` normalises to lowercase before scheme comparison.
- **WRAP-1**: The wrapper applies `sanitizeHref` only to `href`. All other props are forwarded unchanged via spread. This keeps the wrapper minimal and the upstream component in control of rendering.
