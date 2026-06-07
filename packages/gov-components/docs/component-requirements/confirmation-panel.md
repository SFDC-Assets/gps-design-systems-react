# ConfirmationPanel

## Overview
A post-submission success panel confirming that a transaction has been completed. Displays a prominent success message, reference/confirmation number, and next steps. Distinct from a success `Alert` (which is inline and may be dismissed) — this is a full-panel terminal state displayed as the last step of a multi-step form or application flow. Sources: GOV.UK Design System `Panel`, Canada GC Design System. Used at the end of every application flow across the 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | Yes | — | Primary success message (e.g. "Application submitted") |
| `referenceNumber` | `string` | No | — | Confirmation/reference number to display prominently |
| `referenceLabel` | `string` | No | `'Your reference number'` | Label for the reference number |
| `body` | `string \| ReactNode` | No | — | Additional content (next steps, timeline, instructions) |
| `actions` | `Array<{label: string, href?: string, onClick?: () => void, variant?: 'primary' \| 'secondary'}>` | No | — | Post-confirmation actions (e.g. "Print this page", "Return to home") |
| `printable` | `boolean` | No | `false` | Whether to show a "Print this page" button (fires window.print()) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Large success-styled panel (green background or heavy green border)
- Bold heading centered or left-aligned
- Prominent reference number (if provided) in display-size text
- Optional `body` content below reference number
- Optional action buttons below body
- Optional "Print this page" button (triggers `window.print()`)
- NOT dismissible; this is the terminal state of the flow

### Interactions
- Action links/buttons: navigate or fire callbacks
- Print button: fires `window.print()`
- No dismiss/close

### States
- One state: visible success.

### Accessibility
- Root: `<section role="region" aria-labelledby="confirmation-heading">` — not `role="alert"` (success is not urgent; user just submitted; no need for immediate interruption)
- Heading: `<h1>` if this is the page's main heading (it usually is, being the terminal state); configurable via `headingLevel`
- Reference number: `<p>` with visually distinct styling; included in accessible copy (not hidden)
- `referenceLabel` + reference number: associated as `<dl><dt>` + `<dd>` for semantic key-value
- On mount: focus moves to the panel heading (since the page has just transitioned from form to confirmation)
- Print button: `aria-label="Print this page"` or self-describing
- WCAG 2.4.3: focus management on page transition to confirmation

### USWDS Conventions
- Root: `usa-confirmation-panel`
- Panel box: `usa-confirmation-panel__box` — green left border or green background fill
- Heading: `usa-confirmation-panel__heading usa-display`
- Reference: `usa-confirmation-panel__reference`
- Reference number: `usa-confirmation-panel__reference-number` (display-size text)
- Body: `usa-confirmation-panel__body usa-prose`
- Actions: `usa-button-group`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `heading="Application submitted"`, `referenceNumber="APP-2025-00123"`
- When: rendered
- Then: heading and reference number visible in success-styled panel

**Scenario: Reference label + number as dl**
- Given: `referenceLabel="Your case number"`, `referenceNumber="CASE-456"`
- When: DOM inspected
- Then: `<dl>` with `<dt>Your case number</dt><dd>CASE-456</dd>` or equivalent semantic structure

**Scenario: Focus moves to panel on mount**
- Given: ConfirmationPanel mounts (user just completed form)
- When: component mounts
- Then: panel heading receives programmatic focus

**Scenario: No reference number — reference section omitted**
- Given: `referenceNumber` not provided
- When: rendered
- Then: no reference number section in DOM

**Scenario: Body content renders**
- Given: `body="We will contact you within 5 business days."`
- When: rendered
- Then: body text visible below reference number

**Scenario: Action buttons render**
- Given: `actions=[{label:'Return to home', href:'/'}]`
- When: rendered
- Then: "Return to home" link visible; navigates to "/"

**Scenario: Print button fires window.print()**
- Given: `printable={true}`; `window.print` spied
- When: user clicks "Print this page"
- Then: `window.print()` called

**Scenario: Panel is not dismissible**
- Given: any ConfirmationPanel
- When: DOM inspected
- Then: no close/dismiss button; panel always visible

## Edge Cases
- `referenceNumber` is a long UUID: renders in full; wraps if needed; not truncated
- Multiple action buttons: rendered as button group; primary variant first
- `body` as ReactNode: renders lists, links, formatted next steps without issue
- `printable={true}` and `actions` both provided: Print button rendered alongside other actions
