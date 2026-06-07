# Toast

## Overview
A brief, non-intrusive notification that appears after an API action (save, copy, submit, error) and auto-dismisses after a configurable duration. Renders in a portal at document body, positioned at a screen corner. Supports stacking of multiple toasts. Sources: UAE Design System, Netherlands NL (snackbar pattern), Argentina Poncho, VA.gov `Snackbar` (mobile-only variant). Distinct from `Alert` (inline, persistent) and `NotificationBanner` (service-level, persistent).

> **Implementation note:** `Toast` / `ToastContainer` wraps `sonner`. Sonner provides the portal singleton, stacking, hover-pause timer, position management, and `aria-live` region. Apply USWDS severity styles (color, icon, `usa-toast--*` class names) on top of Sonner's rendering. The `ToastContainer` in the app corresponds to Sonner's `<Toaster>` component. Do NOT re-implement stacking or timer logic from scratch.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `message` | `string` | Yes | — | Notification text |
| `severity` | `'info' \| 'success' \| 'warning' \| 'error'` | No | `'info'` | Determines icon and color |
| `duration` | `number` | No | `5000` | Auto-dismiss delay in ms; `0` = persistent until manually dismissed |
| `action` | `{label: string, onClick: () => void}` | No | — | Optional single action (e.g. "Undo", "Retry") |
| `onDismiss` | `() => void` | No | — | Called when toast is dismissed (auto or manual) |
| `position` | `'bottom-right' \| 'bottom-center' \| 'bottom-left' \| 'top-right'` | No | `'bottom-right'` | Screen position of the toast container |
| `className` | `string` | No | — | Additional CSS classes on toast element |

### ToastContainer (separate component)
The `ToastContainer` is a singleton portal-based container that manages the stack. Consumer renders `<ToastContainer position="bottom-right" />` once in the app, then calls `toast.show(props)` programmatically OR uses a `useToast()` hook.

## Behavior Specifications

### Rendering
- Renders via `ReactDOM.createPortal` into `document.body`
- Position fixed at the configured corner with safe spacing from screen edge
- Each toast: severity icon (aria-hidden) + message text + optional action button + close button (×)
- Stack: newest toast appears on top; max 3 toasts visible simultaneously; 4th dismisses oldest before appearing

### Interactions
- Auto-dismisses after `duration` ms (counted from when toast mounts)
- Hovering over toast pauses the auto-dismiss countdown; countdown resumes on mouse leave
- Action button fires `onClick` callback; does NOT auto-dismiss (consumer calls dismiss if desired)
- Close button (×): dismisses immediately; fires `onDismiss`
- Auto-dismiss fires `onDismiss` when complete

### States
- **Visible**: rendered, countdown running
- **Paused**: mouse hover — countdown paused
- **Dismissing**: exit animation playing (~200ms); then removed from DOM
- **Persistent** (duration=0): visible until explicitly dismissed

### Accessibility
- Container: `role="region" aria-label="Notifications" aria-live="polite"` for info/success; `aria-live="assertive"` for error/warning
- Each toast: `role="status"` for info/success; `role="alert"` for warning/error
- Close button: `aria-label="Dismiss notification"`; `type="button"`
- Action button: `type="button"` with descriptive label (e.g. "Undo" not "OK")
- On dismiss: focus does NOT move (toast is supplementary); if action button was focused at dismiss, move focus to the element that triggered the toast
- Severity icon: `aria-hidden="true"`; severity communicated via `role="alert"`/`role="status"` and text (not color alone)
- WCAG 2.1 AA: toast must remain visible for at least 5 seconds (default) to be readable; color contrast ≥ 4.5:1

### USWDS Conventions
- Root container: `usa-toast-container` (fixed, stacking flex column)
- Toast: `usa-toast`
- Severity modifiers: `usa-toast--info`, `usa-toast--success`, `usa-toast--warning`, `usa-toast--error`
- Close button: `usa-toast__close usa-button--unstyled`
- Enter/exit: CSS fade + slide animation using USWDS motion tokens

## Test Scenarios (Given/When/Then)

**Scenario: Success toast auto-dismisses**
- Given: toast shown with `severity="success"`, `duration=3000`
- When: 3000ms elapses
- Then: `onDismiss` called; toast removed from DOM

**Scenario: Hover pauses countdown**
- Given: toast with duration=5000; 2000ms have elapsed
- When: user hovers over toast
- Then: countdown pauses; toast does not dismiss while hovered

**Scenario: Hover end resumes countdown**
- Given: toast paused by hover; 2000ms had elapsed before pause
- When: user moves mouse away
- Then: countdown resumes from 2000ms elapsed (3000ms remaining)

**Scenario: Error toast uses aria-live=assertive**
- Given: `severity="error"` toast shown
- When: accessibility tree inspected
- Then: container or toast has `aria-live="assertive"`; announced immediately by screen readers

**Scenario: Max 3 toasts; oldest dismissed on 4th**
- Given: 3 toasts already visible
- When: 4th toast shown
- Then: oldest toast dismissed; 4th toast added; only 3 visible

**Scenario: Persistent toast (duration=0)**
- Given: `duration={0}`
- When: 60 seconds elapse
- Then: toast still visible; only dismissed by close button or action

**Scenario: Action button does not auto-dismiss**
- Given: toast with action `{label:'Undo', onClick: spy}`
- When: user clicks "Undo"
- Then: `onClick` spy called; toast remains visible until separately dismissed

**Scenario: Close button dismisses immediately**
- Given: any toast
- When: user clicks × button
- Then: toast removed; `onDismiss` fired

**Scenario: Severity icon aria-hidden**
- Given: `severity="warning"`
- When: accessibility tree inspected
- Then: icon element has `aria-hidden="true"`; severity communicated via role/live region, not icon

**Scenario: Multiple positions**
- Given: `position="bottom-left"`
- When: rendered
- Then: toast container fixed to bottom-left of viewport

## Edge Cases
- `message` exceeds 2 lines: toast expands vertically; does not truncate
- `action` label very long: button wraps or overflows gracefully within toast width
- Rapid-fire toasts (> 5 in 1 second): queue beyond the visible 3; process in order
- SSR: portal renders nothing on server; mounts on client hydration only
