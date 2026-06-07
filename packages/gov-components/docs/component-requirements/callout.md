# Callout

## Overview
A persistent editorial highlight box for important supplementary content that is not a transient notification. Used for "Did you know," important notes, tips, and key information that should be visually set apart from body text. Not dismissible, not triggered by user action. Sources: GOV.UK `InsetText`, Australia GOLD `Callout`, Argentina Poncho `Recuadros`, Ontario `ontario-callout`. Distinct from `Alert` (which is for user-action-triggered notifications).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | Main content of the callout |
| `heading` | `string` | No | — | Optional heading inside the callout |
| `headingLevel` | `2 \| 3 \| 4 \| 5` | No | `3` | Heading element level |
| `variant` | `'default' \| 'info' \| 'warning' \| 'success' \| 'tip'` | No | `'default'` | Visual style |
| `icon` | `ReactNode` | No | — | Optional icon in the top-left |
| `action` | `{label: string, href?: string, onClick?: () => void}` | No | — | Optional CTA link/button at the bottom |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Left-bordered box (USWDS inset style) with padding on all sides
- Optional icon top-left; if provided, heading + content are indented right of icon
- Optional heading inside the box
- `children` body content
- Optional action link/button at the bottom of the box
- Not dismissible — always visible until removed from DOM

### Interactions
- Action link/button: standard navigation or onClick callback
- No expand/collapse
- No dismiss

### States
- **default**: neutral left border, no color fill
- **info**: blue left border + light blue background
- **warning**: yellow/gold left border + light yellow background
- **success**: green left border + light green background
- **tip**: teal/secondary left border + light teal background

### Accessibility
- Rendered as `<aside>` when it contains supplementary editorial content, `<div>` otherwise
- If heading provided: heading element provides label; no additional `aria-label` needed
- If no heading: `aria-label="Note"` or variant-appropriate label (e.g. `aria-label="Tip"` for tip variant)
- Icon: `aria-hidden="true"` (decorative)
- Not `role="alert"` — this is not an urgent notification
- Color alone must not convey variant meaning — icon or text label also distinguishes variant
- WCAG 2.1 AA: all text meets contrast requirements in each variant's background

### USWDS Conventions
- Root: `usa-callout`
- Variant modifiers: `usa-callout--info`, `usa-callout--warning`, etc.
- Left border: 4px solid using variant's primary color token
- Heading: `usa-callout__heading`
- Body: `usa-callout__body`
- Action: `usa-link` or `usa-button--unstyled`

## Test Scenarios (Given/When/Then)

**Scenario: Default variant render**
- Given: `<Callout>Important: Keep your ID handy.</Callout>`
- When: rendered
- Then: box with left border; no heading; text content visible; no icon

**Scenario: Info variant applies correct styling**
- Given: `variant="info"` and heading "Before you start"
- When: rendered
- Then: blue left border; `usa-callout--info` class; heading renders at correct level

**Scenario: Warning variant**
- Given: `variant="warning"` with warning content
- When: rendered
- Then: yellow/gold left border; `usa-callout--warning` class

**Scenario: Heading renders at correct level**
- Given: `heading="Note"`, `headingLevel={4}`
- When: rendered
- Then: `<h4>Note</h4>` inside callout

**Scenario: Icon is aria-hidden**
- Given: `icon={<svg>...</svg>}` provided
- When: accessibility tree inspected
- Then: icon element has `aria-hidden="true"`

**Scenario: Action link present**
- Given: `action={{label:'Learn more', href:'/details'}}`
- When: rendered
- Then: "Learn more" link at bottom of callout pointing to "/details"

**Scenario: No heading — aria-label applied**
- Given: `variant="tip"`, no heading
- When: accessibility tree inspected
- Then: root element has `aria-label="Tip"` or equivalent label

**Scenario: Not dismissed by any user action**
- Given: any Callout on screen
- When: user clicks inside or outside the callout
- Then: callout remains visible; no close button

**Scenario: Color contrast in warning variant**
- Given: `variant="warning"` with text on yellow background
- When: contrast measured
- Then: ratio ≥ 4.5:1

## Edge Cases
- `children` containing another Callout (nested): render without restriction; consumer responsible for not nesting deeply
- `action` with `onClick` only (no href): renders as `<button>` not `<a>`
- `heading` and `children` both empty: component renders empty callout box — document this as invalid usage; consider a console warning
