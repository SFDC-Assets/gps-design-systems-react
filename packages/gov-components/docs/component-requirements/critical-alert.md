# CriticalAlert

## Overview
The highest-severity alert variant — non-dismissible, persistent, and reserved for safety-critical or legally mandatory messages. Distinct from the standard `Alert` component's error/warning variants in that it cannot be dismissed, uses more aggressive visual treatment, and is intended for messages that must not be ignored. Sources: Ontario Design System `ontario-critical-alert`. Directly applicable to Emergency Response Management and GPS ERM sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | Yes | — | Critical message heading (required — no heading is not acceptable for critical content) |
| `children` | `ReactNode` | Yes | — | Detailed message content |
| `icon` | `ReactNode` | No | — | Custom icon; defaults to exclamation/warning icon |
| `actions` | `Array<{label: string, href?: string, onClick?: () => void, variant?: 'primary' \| 'secondary'}>` | No | — | Required actions (e.g. "Call 911", "Evacuate") |
| `id` | `string` | No | — | ID for aria-labelledby association |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full-width alert with high-contrast styling (red/error background or heavy border treatment)
- Bold heading + content + optional action buttons
- NOT dismissible — no close button
- Typically rendered at the very top of page content, below GovBanner and Header

### Interactions
- Action buttons: navigate (`href`) or fire `onClick`
- No dismiss interaction of any kind

### States
- Only one state: visible. No dismissed/collapsed state.

### Accessibility
- Root: `<section role="alert" aria-labelledby="{id}-heading">` — `role="alert"` triggers immediate screen reader announcement
- Heading: `<h2 id="{id}-heading">` (configurable level)
- Cannot be `aria-hidden` or removed from accessibility tree
- Icon: `aria-hidden="true"` — heading provides accessible name
- Action buttons: standard button/link semantics; accessible names describe the action
- WCAG 1.3.1: message conveyed by text, not color alone
- WCAG 2.1 AA: action buttons meet contrast requirements against the critical alert background
- Must remain visible at 400% browser zoom

## Test Scenarios (Given/When/Then)

**Scenario: Renders with heading and content**
- Given: `heading="Evacuation Required"`, children with instructions
- When: rendered
- Then: heading and body visible; no close button

**Scenario: role="alert" triggers immediate announcement**
- Given: CriticalAlert mounts on page
- When: component mounts
- Then: `role="alert"` causes screen reader to announce immediately

**Scenario: No dismiss button**
- Given: any CriticalAlert
- When: DOM inspected
- Then: no × button or dismiss control anywhere in component

**Scenario: Action buttons present**
- Given: `actions=[{label:'Call emergency services', href:'tel:911'}]`
- When: rendered
- Then: "Call emergency services" link visible and keyboard-accessible

**Scenario: Heading required — no render without heading**
- Given: no `heading` prop (or empty string)
- When: rendered
- Then: component throws in development or renders fallback "Alert" heading; never renders headingless

**Scenario: Contrast on action buttons**
- Given: action button on red background
- When: contrast measured
- Then: button text meets ≥ 4.5:1 against alert background

**Scenario: Remains visible at 400% zoom**
- Given: browser zoomed to 400%
- When: rendered
- Then: full alert content readable; no content hidden by overflow

## Edge Cases
- Multiple CriticalAlerts on same page: each announces independently; use sparingly
- CriticalAlert inside a form: does not interfere with form submission
