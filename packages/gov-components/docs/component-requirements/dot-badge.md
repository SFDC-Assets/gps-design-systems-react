# DotBadge / NumberBadge

## Overview
Small notification indicator overlaid on a nav item, icon button, or avatar to signal unread activity or a count. Two exported sub-components: `DotBadge` (presence indicator — "has new activity") and `NumberBadge` (count indicator — "3 unread messages"). Sources: Netherlands NL Design System, UAE Design System. Used on authenticated portal nav items across the gov IDO sites.

## Exports
Two named exports from the same file: `DotBadge` and `NumberBadge`.

## Props API

### DotBadge
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `visible` | `boolean` | No | `true` | Whether to show the dot |
| `label` | `string` | Yes | — | Screen-reader text, e.g. "New activity" |
| `color` | `'default' \| 'warning' \| 'error'` | No | `'default'` | Dot color |
| `className` | `string` | No | — | Additional CSS classes |

### NumberBadge
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `count` | `number` | Yes | — | Number to display |
| `max` | `number` | No | `99` | Displays `"{max}+"` when count exceeds this |
| `label` | `string` | Yes | — | Screen-reader context, e.g. "unread messages" |
| `color` | `'default' \| 'warning' \| 'error'` | No | `'default'` | Badge color |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Both render as a small positioned element intended to be placed inside a `position: relative` parent
- `DotBadge`: small filled circle (8–10px), `position: absolute`, top-right of parent
- `NumberBadge`: pill shape with count text; shows `{max}+` when count > max
- Both use `position: absolute; top: 0; right: 0` to overlay the parent

### Inputs
- `DotBadge`: `visible={false}` hides the dot entirely (renders null)
- `NumberBadge`: `count={0}` renders null (no badge for zero)
- `count` must be a non-negative integer

### Events
- None — both are purely display components

### Expected Reactions
- `DotBadge visible={false}` → renders null; parent element unchanged
- `NumberBadge count={0}` → renders null
- `NumberBadge count={100}` with default `max={99}` → displays "99+"

### Validation
- `NumberBadge count` < 0: renders null; log console.warn
- `label` empty string: log console.warn (accessibility requirement)

### Accessibility
- Both render `<span class="usa-sr-only">{label}</span>` inside the badge
- Visual dot/number: `aria-hidden="true"` on the visual element
- The sr-only label provides the accessible announcement
- `DotBadge label` example: "New messages available" (not just "dot")
- `NumberBadge label` example: "5 unread notifications" — include count in label
- When count changes: parent should use `aria-live="polite"` to announce updates (not the badge itself)
- WCAG 1.4.1: color not the only indicator of the badge — label provides text

### USWDS Conventions
- `DotBadge` root: `usa-dot-badge`
- `NumberBadge` root: `usa-number-badge`
- Color modifiers: `usa-dot-badge--warning`, `usa-dot-badge--error`
- Parent must have `position: relative` for absolute positioning to work

## Test Scenarios (Given/When/Then)

**Scenario: DotBadge renders when visible**
- Given: `<DotBadge label="New activity" />`
- When: rendered
- Then: filled circle visible; sr-only text "New activity" present

**Scenario: DotBadge hidden when visible={false}**
- Given: `<DotBadge visible={false} label="New activity" />`
- When: rendered
- Then: nothing rendered (null output)

**Scenario: NumberBadge shows count**
- Given: `<NumberBadge count={5} label="5 unread" />`
- When: rendered
- Then: "5" visible in badge

**Scenario: NumberBadge shows max+ at overflow**
- Given: `<NumberBadge count={150} max={99} label="over 99 unread" />`
- When: rendered
- Then: "99+" displayed

**Scenario: NumberBadge renders null at zero**
- Given: `<NumberBadge count={0} label="no notifications" />`
- When: rendered
- Then: null; no badge element in DOM

**Scenario: sr-only label present on DotBadge**
- Given: `DotBadge` rendered
- When: accessibility tree inspected
- Then: sr-only span contains label text; visual dot is aria-hidden

**Scenario: sr-only label present on NumberBadge**
- Given: `NumberBadge count={3} label="3 unread messages"`
- When: accessibility tree inspected
- Then: sr-only span contains "3 unread messages"; number display is aria-hidden

**Scenario: Color variant applied**
- Given: `<DotBadge color="error" label="Error" />`
- When: rendered
- Then: `usa-dot-badge--error` class applied; red dot color

**Scenario: Positioned over parent**
- Given: `<button style={{position:'relative'}}><Icon /><DotBadge /></button>`
- When: rendered
- Then: dot overlays top-right corner of button

## Edge Cases
- `count` as a float: floor to integer (don't show "3.7")
- Parent without `position: relative`: badge still renders but may be mispositioned; document requirement
- Very large `max` value (> 9999): display abbreviation (e.g. "1k+") or just `{max}+`
