# NotificationBanner

## Overview
A persistent service-level message displayed on a page that is not triggered by user action. This is the **base composition component** for service-level banners — `MaintenanceBanner` composes this component internally.

> **Composition note:** `MaintenanceBanner` wraps `NotificationBanner` with date/time formatting and a two-state (upcoming/active) content model. Use `NotificationBanner` directly for any non-maintenance service announcement. Used for important announcements such as "This service will be unavailable Saturday 3–5pm", "New grant opportunity available," or "Processing times are currently longer than usual." Semantically distinct from `Alert` (user-action feedback) and `Toast` (brief auto-dismissing API feedback). Sources: GOV.UK Design System, Netherlands NL, UAE Design System.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | Banner content |
| `heading` | `string` | No | — | Optional prominent heading line |
| `variant` | `'default' \| 'success'` | No | `'default'` | `'default'` = blue/neutral; `'success'` = green |
| `dismissible` | `boolean` | No | `false` | Whether user can dismiss |
| `onDismiss` | `() => void` | No | — | Callback when dismissed |
| `storageKey` | `string` | No | — | If provided, dismissal persisted in `sessionStorage` under this key |
| `id` | `string` | No | — | ID for `aria-labelledby` on the region |
| `role` | `'region' \| 'alert'` | No | `'region'` | `'alert'` for urgent announcements |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full-width banner below the Header/PhaseBanner, above main page content
- Optional heading in bold, followed by children content
- Dismiss button (×) on the right when `dismissible={true}`
- `default` variant: blue/info-toned background
- `success` variant: green background (e.g. "Service restored", "Application period open")
- When `storageKey` provided and dismissal already stored in `sessionStorage`: renders null immediately

### Interactions
- Dismiss button fires `onDismiss`; removes banner from DOM
- If `storageKey` provided, writes a dismissed flag to `sessionStorage` on dismiss
- On subsequent page loads within the same session: renders null if `storageKey` entry present
- No auto-dismiss; persists until explicitly dismissed or page closes

### States
- **Visible**: rendered; optionally dismissible
- **Dismissed**: renders null
- **Persisted-dismissed**: renders null on revisit (sessionStorage flag present)

### Accessibility
- Root: `<section role="region" aria-labelledby={id+'-heading'}>` when heading provided; `<section role="region" aria-label="Important notice">` when no heading
- Use `role="alert"` when announcing time-sensitive operational messages (e.g. maintenance starting now)
- Dismiss button: `aria-label="Dismiss notification"`; `type="button"`
- Focus: when banner mounts dynamically after page load, do NOT auto-focus (use `aria-live` instead)
- Heading: rendered as `<h2>` by default (configurable); must not skip heading levels
- WCAG 2.1 AA: banner must be perceivable beyond color (icon or text label for variant)

### USWDS Conventions
- Root: `usa-notification-banner`
- Variant modifier: `usa-notification-banner--success`
- Heading: `usa-notification-banner__heading`
- Body: `usa-notification-banner__body`
- Dismiss: `usa-notification-banner__close usa-button--unstyled`

## Test Scenarios (Given/When/Then)

**Scenario: Default variant render**
- Given: `<NotificationBanner heading="Service announcement">Processing times may be longer than usual.</NotificationBanner>`
- When: rendered
- Then: blue banner with heading and body text visible

**Scenario: Success variant**
- Given: `variant="success"` with message
- When: rendered
- Then: green background; `usa-notification-banner--success` class

**Scenario: Dismissible — shows close button**
- Given: `dismissible={true}`, `onDismiss` spy
- When: rendered
- Then: × button visible; clicking fires `onDismiss`; banner removed from DOM

**Scenario: Dismiss persisted in sessionStorage**
- Given: `dismissible={true}`, `storageKey="grant-notice-june"`
- When: user dismisses; page reloads
- Then: banner does not render on reload (sessionStorage flag read on mount)

**Scenario: Renders null when already dismissed**
- Given: `storageKey="maintenance-notice"` and `sessionStorage` has `maintenance-notice=dismissed`
- When: component mounts
- Then: renders null; no banner in DOM

**Scenario: role="alert" for urgent messages**
- Given: `role="alert"` provided
- When: rendered
- Then: root element has `role="alert"`; screen reader announces immediately

**Scenario: No heading — region uses aria-label**
- Given: no `heading` prop
- When: accessibility tree inspected
- Then: region has `aria-label="Important notice"`

**Scenario: Keyboard dismiss**
- Given: dismissible banner; focus on × button
- When: Enter or Space pressed
- Then: banner dismissed; `onDismiss` fired

**Scenario: Non-dismissible — no close button**
- Given: `dismissible={false}` (default)
- When: rendered
- Then: no × button in DOM

## Edge Cases
- `storageKey` without `dismissible={true}`: prop combination is invalid — log a console.warn; banner still renders as non-dismissible
- `sessionStorage` unavailable: banner renders normally every time; no persistence
- Dynamic mount (banner appears after page load due to data fetch): use `aria-live` on the container rather than `role="alert"` to avoid double-announcement
