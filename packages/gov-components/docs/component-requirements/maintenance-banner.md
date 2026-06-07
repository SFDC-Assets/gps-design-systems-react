# MaintenanceBanner

## Overview
A distinct banner for communicating scheduled or active system downtime. Differentiated from a general Alert by its structured time-range display, system name slot, and two operational states (upcoming vs. active). Sources: VA.gov (documented Maintenance Banner), Colorado.gov (time-specific maintenance alert), USAJOBS.

> **Composition note:** `MaintenanceBanner` is implemented by composing `NotificationBanner` internally. It passes `variant="warning"` (upcoming) or `variant="error"` (active), and generates its message body from `startTime`/`endTime`/`timeZone` props. The `NotificationBanner` handles all dismiss logic, persistence, and ARIA roles. Consumers should use `MaintenanceBanner` for maintenance-specific messaging and `NotificationBanner` for all other service-level announcements.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `systemName` | `string` | No | — | Name of the system/service affected (e.g. "MyBenefits Portal") |
| `startTime` | `Date \| string` | Yes | — | Maintenance window start |
| `endTime` | `Date \| string` | Yes | — | Maintenance window end |
| `timeZone` | `string` | No | User's local TZ | IANA timezone string (e.g. `'America/New_York'`) |
| `status` | `'upcoming' \| 'active'` | Yes | — | Whether maintenance is upcoming or currently underway |
| `message` | `string` | No | — | Custom message overriding default generated copy |
| `children` | `ReactNode` | No | — | Additional content (links to status page, alternatives) |
| `dismissible` | `boolean` | No | `false` | Whether user can dismiss the banner |
| `onDismiss` | `() => void` | No | — | Callback when dismissed |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- **Upcoming**: warning (yellow) treatment — "Scheduled maintenance: [systemName] will be unavailable from [startTime] to [endTime] [timeZone]."
- **Active**: error/warning (orange) treatment — "[systemName] is currently undergoing maintenance and will be unavailable until [endTime] [timeZone]."
- If `systemName` omitted: "This service" substitutes
- Time formatted as human-readable locale string: "Monday, June 16 from 3:00 p.m. to 5:00 p.m. ET"
- `children` renders below the generated message
- Dismiss button (×) appears when `dismissible={true}`

### Interactions
- If `dismissible`, clicking × fires `onDismiss` and hides the banner
- Dismissal is not auto-persisted (consumer manages persistence if needed)
- No auto-dismiss; the banner remains until manually dismissed or the component unmounts

### States
- **Upcoming**: yellow/warning background; clock or warning icon
- **Active**: orange/error background; wrench or warning icon; more urgent visual treatment
- **Dismissed**: not rendered

### Accessibility
- Rendered as `<div role="alert" aria-live="assertive">` for active status; `role="region"` with heading for upcoming
- `aria-label` includes system name and status: "Maintenance alert: [systemName]"
- Dismiss button: `aria-label="Dismiss maintenance notification"`
- Time values use `<time datetime="ISO-8601">` for machine readability
- Focus: when banner appears dynamically (status changes to active), focus moves to banner heading
- WCAG 2.1 AA contrast on both background variants

### USWDS Conventions
- Uses `usa-alert usa-alert--warning` for upcoming; `usa-alert usa-alert--error` for active (or custom `usa-maintenance-banner` modifier)
- Close button uses `usa-button usa-button--unstyled` pattern
- Full-width, sits above main content but below SiteAlert

## Test Scenarios (Given/When/Then)

**Scenario: Upcoming maintenance renders correctly**
- Given: `<MaintenanceBanner status="upcoming" systemName="Benefits Portal" startTime="2025-06-16T15:00:00" endTime="2025-06-16T17:00:00" timeZone="America/New_York" />`
- When: rendered
- Then: warning styling applied; message includes "Benefits Portal", formatted start/end time, and "ET"

**Scenario: Active maintenance renders correctly**
- Given: same props but `status="active"`
- When: rendered
- Then: error/orange styling; message says system "is currently undergoing maintenance until [endTime]"; start time omitted

**Scenario: No systemName**
- Given: `<MaintenanceBanner status="active" startTime="..." endTime="..." />`
- When: rendered
- Then: "This service is currently undergoing maintenance..."

**Scenario: Custom message override**
- Given: `message="Portal will be down for database migration."` provided
- When: rendered
- Then: custom message shown; auto-generated time copy not shown

**Scenario: Children additional content**
- Given: `children` contains a link to a status page
- When: rendered
- Then: link appears below main message

**Scenario: Dismissible banner**
- Given: `dismissible={true}`, `onDismiss` callback provided
- When: user clicks dismiss button
- Then: `onDismiss` called; banner no longer rendered

**Scenario: Time elements have ISO attributes**
- Given: any MaintenanceBanner with valid Date props
- When: rendered
- Then: `<time datetime="...">` elements present with ISO 8601 values

**Scenario: role="alert" on active status**
- Given: `status="active"` banner mounted
- When: screen reader encounters it
- Then: announced immediately due to `role="alert"` / `aria-live="assertive"`

**Scenario: Keyboard dismiss**
- Given: dismissible banner with focus on dismiss button
- When: Enter or Space pressed
- Then: banner dismissed; focus moves to next logical element

## Edge Cases
- `startTime` and `endTime` as strings must be parseable by `new Date()`; invalid dates should render a fallback "maintenance window" without crashing
- When `status` prop changes from 'upcoming' to 'active' (e.g. via parent state), banner should re-render with active styling without losing dismiss state
- Both `startTime` and `endTime` in the past and `status="active"`: render as-is (consumer is responsible for lifecycle)
