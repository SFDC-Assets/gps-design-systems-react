# Popover

## Overview
A lightweight contextual overlay that appears on click (or optionally hover) to show brief supplementary content or interactive options.

> **Implementation note:** `Popover` wraps `@radix-ui/react-popover` + `@floating-ui/react`. Radix Popover provides outside-click detection, focus management, Escape key, and controlled/uncontrolled state. `@floating-ui/react` handles viewport-aware placement (flip, shift). Apply USWDS CSS class names and panel styling as a styled layer on top. Richer than a `Tooltip` (which is text-only and hover-triggered) — a Popover can contain formatted content, links, and actions. Less blocking than a `Modal` — the background remains interactive. Sources: UAE Design System, Netherlands NL Design System. Used for contextual help, action menus, and supplementary detail views across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `trigger` | `ReactNode` | Yes | — | The element that opens the popover (button or link) |
| `children` | `ReactNode` | Yes | — | Popover panel content |
| `heading` | `string` | No | — | Optional heading inside popover panel |
| `placement` | `'top'\|'bottom'\|'left'\|'right'\|'auto'` | No | `'auto'` | Preferred position relative to trigger |
| `open` | `boolean` | No | — | Controlled open state (if omitted, uncontrolled) |
| `onOpenChange` | `(open: boolean) => void` | No | — | Called when open state changes |
| `closeOnOutsideClick` | `boolean` | No | `true` | Close when clicking outside |
| `closeOnEscape` | `boolean` | No | `true` | Close on Escape key |
| `id` | `string` | No | — | ID for the popover panel (auto-generated if omitted) |
| `className` | `string` | No | — | Additional CSS classes on panel |

## Behavior Specifications

### Rendering
- Trigger element wrapped in a container div (for positioning reference)
- Popover panel: floating panel anchored to trigger via CSS positioning or a floating-ui library
- Panel contains optional heading + children content
- Panel position calculated to stay within viewport; flips to opposite side if needed when `placement="auto"`
- Click-away overlay (transparent, captures outside clicks when open)

### Inputs
- Trigger: should be a `<button>` for keyboard accessibility; consumer provides
- `open` controlled: consumer manages state; `onOpenChange` receives requests to change
- `open` uncontrolled: component manages internal state

### Events
- **`onOpenChange`** `(open: boolean) => void`: fires when user action requests open/close (click trigger, outside click, Escape)
- Does NOT fire in controlled mode automatically — consumer must update `open` prop

### Expected Reactions
- Click trigger (closed) → `onOpenChange(true)`; panel opens
- Click trigger (open) → `onOpenChange(false)`; panel closes
- Click outside → `onOpenChange(false)` if `closeOnOutsideClick={true}`
- Escape key → `onOpenChange(false)` if `closeOnEscape={true}`
- Panel flips side when near viewport edge

### Validation
- `trigger` must be a focusable element (button, link); other elements log console.warn
- Popover content should not be critical (it is supplementary); do not put required form fields inside

### Accessibility
- Trigger: consumer provides `<button>`; component adds `aria-expanded="true|false"` and `aria-controls={panelId}`
- Panel: `role="region"` (if heading provided) or no role; `id={panelId}` matching `aria-controls`
- Focus management on open: focus moves to first focusable element inside panel (or panel heading)
- Focus management on close: focus returns to trigger element
- Escape closes; focus returns to trigger
- Background remains interactive (not a modal); no `aria-modal`
- WCAG 2.4.3: focus order maintained; panel content follows trigger in DOM order (or `aria-owns` used)

### USWDS Conventions
- Root: `usa-popover`
- Trigger wrapper: `usa-popover__trigger`
- Panel: `usa-popover__panel`
- Panel heading: `usa-popover__heading`
- Panel body: `usa-popover__body`
- Placement modifiers: `usa-popover--top`, `usa-popover--bottom`, etc.

## Test Scenarios (Given/When/Then)

**Scenario: Opens on trigger click**
- Given: closed popover; trigger button
- When: user clicks trigger
- Then: panel visible; `aria-expanded="true"` on trigger

**Scenario: Closes on trigger click when open**
- Given: open popover
- When: user clicks trigger again
- Then: panel hidden; `aria-expanded="false"`

**Scenario: Closes on outside click**
- Given: `closeOnOutsideClick={true}`; open popover
- When: user clicks outside panel and trigger
- Then: `onOpenChange(false)` called; panel hidden

**Scenario: Closes on Escape**
- Given: open popover; `closeOnEscape={true}`
- When: user presses Escape
- Then: panel closes; focus returns to trigger

**Scenario: Focus moves to panel on open**
- Given: popover opens
- When: `open` becomes true
- Then: focus moves to first focusable element inside panel (or heading)

**Scenario: Focus returns to trigger on close**
- Given: panel focused; Escape pressed
- When: panel closes
- Then: focus returns to trigger button

**Scenario: aria-expanded on trigger**
- Given: trigger button
- When: open state changes
- Then: `aria-expanded` accurately reflects open/closed state

**Scenario: Controlled mode — consumer manages state**
- Given: `open={false}`, `onOpenChange` spy
- When: user clicks trigger
- Then: `onOpenChange(true)` called; panel does NOT open until consumer updates `open` prop

**Scenario: Auto-placement flips near viewport edge**
- Given: `placement="auto"`; trigger near bottom of viewport
- When: rendered open
- Then: panel appears above trigger (flipped from default bottom placement)

## Edge Cases
- Trigger without `<button>` (e.g. `<div>`): adds `tabIndex={0}` and `role="button"` to trigger wrapper; logs console.warn
- Popover inside a form: close on outside click should NOT trigger if user clicks another form element
- Nested popovers: outer closes when user clicks into inner; inner manages own state independently
