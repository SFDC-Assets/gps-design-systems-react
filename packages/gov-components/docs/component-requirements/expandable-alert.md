# ExpandableAlert

## Overview
An alert that can expand to reveal additional detail via an inline toggle, reducing cognitive load by showing a brief summary by default while making the full explanation available on demand. Useful for warning and error messages that have detailed remediation instructions. Sources: VA.gov (documented component), CA DMV (accordion-in-modal pattern). Distinct from a plain `Alert` (static) and an `Accordion` (structural content).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | Yes | — | Alert heading (always visible) |
| `severity` | `'info' \| 'warning' \| 'error' \| 'success'` | Yes | — | Determines color and icon |
| `children` | `ReactNode` | Yes | — | Expanded detail content |
| `summary` | `string` | No | — | Brief one-line text shown collapsed (below heading); if omitted, only heading shown when collapsed |
| `defaultOpen` | `boolean` | No | `false` | Whether expanded on mount |
| `onToggle` | `(isOpen: boolean) => void` | No | — | Called when expand/collapse state changes |
| `toggleLabel` | `string` | No | `'More information'` | Text for expand toggle when collapsed |
| `collapseLabel` | `string` | No | `'Less information'` | Text for collapse toggle when expanded |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Standard `Alert` structure: severity icon + heading + optional `summary` + expand toggle button
- When collapsed: heading + summary + "[toggleLabel] ↓" button
- When expanded: heading + summary + detail content (children) + "[collapseLabel] ↑" button
- Expand toggle button is part of the alert body (not the heading)
- Severity styling same as USWDS Alert variants

### Interactions
- Toggle button click: expands/collapses detail content
- Focus management on expand: when expanded, focus moves to the expanded content container
- Focus management on collapse: focus returns to toggle button

### States
- **Collapsed**: heading + summary + expand button
- **Expanded**: heading + summary + children + collapse button

### Accessibility
- Root: `<div role="alert">` for error/warning; `<div role="status">` for success/info (depending on severity)
- Toggle button: `aria-expanded="true|false"`, `aria-controls` pointing to detail panel ID
- Detail panel: `id` matching `aria-controls`; receives focus on expand via `tabIndex={-1}`
- Severity icon: `aria-hidden="true"`
- When expanded, `focus()` called on detail panel — screen reader reads expanded content
- When collapsed, focus returns to toggle button
- WCAG 2.1 AA: expanded state must be visually distinguishable beyond icon rotation alone

### USWDS Conventions
- Root: `usa-alert usa-alert--{severity} usa-alert--expandable`
- Toggle: `usa-alert__expand-toggle usa-button--unstyled`
- Detail: `usa-alert__detail`
- Chevron: `usa-icon` rotated via CSS transition on expand

## Test Scenarios (Given/When/Then)

**Scenario: Default collapsed state**
- Given: `<ExpandableAlert heading="Check your information" severity="warning" defaultOpen={false}>Details here</ExpandableAlert>`
- When: rendered
- Then: heading visible; "More information" toggle button visible; children not visible

**Scenario: Expand on click**
- Given: collapsed ExpandableAlert
- When: toggle button clicked
- Then: children content visible; `aria-expanded="true"` on button; "Less information" label shown

**Scenario: Collapse on second click**
- Given: expanded ExpandableAlert
- When: toggle button clicked
- Then: children hidden; `aria-expanded="false"`; toggle shows "More information"

**Scenario: Focus moves to detail on expand**
- Given: ExpandableAlert collapses; toggle clicked
- When: detail panel appears
- Then: `focus()` called on detail panel element

**Scenario: Focus returns to toggle on collapse**
- Given: detail panel focused; collapse triggered
- When: detail collapses
- Then: focus returns to toggle button

**Scenario: defaultOpen={true}**
- Given: `defaultOpen={true}`
- When: mounted
- Then: detail content immediately visible; button shows "Less information"; `aria-expanded="true"`

**Scenario: onToggle callback fires**
- Given: `onToggle` spy
- When: user clicks toggle
- Then: `onToggle(true)` fired on expand; `onToggle(false)` on collapse

**Scenario: Summary shown in both states**
- Given: `summary="Your application has an issue that requires attention."`
- When: both collapsed and expanded
- Then: summary text visible in both states

**Scenario: Severity icon aria-hidden**
- Given: any ExpandableAlert
- When: accessibility tree inspected
- Then: severity icon has `aria-hidden="true"`

## Edge Cases
- Children with interactive elements: when collapsed, children removed from tab order; when expanded, children are tab-accessible
- Very long children content: panel expands in place; page reflowes; no max-height truncation
- ExpandableAlert as `role="alert"` (error severity): mounting with `defaultOpen={false}` means the important detail is hidden initially — consider using `defaultOpen={true}` for error severity
