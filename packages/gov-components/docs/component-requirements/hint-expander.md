# HintExpander

## Overview
An expandable "Need help with this?" disclosure pattern positioned inline within a form field, below the label and above the input. Provides context-sensitive guidance that is hidden by default to reduce visual clutter, but available on demand. More targeted than a static hint — used when the guidance is long or only needed by some users. Sources: Ontario Design System `ontario-hint-expander`. Applicable to all complex form fields across the 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `trigger` | `string` | No | `'Help with this question'` | Text of the expand/collapse toggle button |
| `children` | `ReactNode` | Yes | — | Expanded help content |
| `defaultOpen` | `boolean` | No | `false` | Whether expanded on mount |
| `id` | `string` | No | — | ID for the expanded content panel (auto-generated if omitted) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Renders as a `<button>` with chevron icon + trigger text + expandable content panel below
- Button + content positioned between the field label and the input
- When collapsed: only trigger button visible
- When expanded: trigger button + help content panel visible; input pushes down
- Chevron rotates from right (collapsed) to down (expanded)

### Interactions
- Click trigger button: toggles expanded/collapsed state
- Enter or Space on focused button: same as click

### States
- **Collapsed**: trigger button only; `aria-expanded="false"`
- **Expanded**: button + content panel; `aria-expanded="true"`

### Accessibility
- Trigger: `<button type="button">` (prevents form submit) with `aria-expanded`, `aria-controls`
- Content panel: `id` matching `aria-controls`; `hidden` attribute when collapsed (not display:none — use `hidden` for proper accessibility tree exclusion)
- Content panel associated with the field it helps via proximity in DOM (no additional aria needed beyond structure)
- When expanded, focus stays on trigger button (content appears below; screen reader reads naturally)
- Chevron icon: `aria-hidden="true"`
- The trigger button's accessible name should be descriptive: "Help with [field label]" if possible via consumer composition
- WCAG 2.1 AA: focus visible on button; expanded content reachable by Tab/screen reader

### USWDS Conventions
- Root: `usa-hint-expander`
- Trigger: `usa-hint-expander__trigger usa-button--unstyled`
- Content: `usa-hint-expander__content usa-prose`
- Positioned inside `usa-form-group` between `<label>` and `<input>`

## Test Scenarios (Given/When/Then)

**Scenario: Default render — collapsed**
- Given: `<HintExpander><p>Your application number is...</p></HintExpander>`
- When: rendered
- Then: trigger button visible; help content has `hidden` attribute; not visible

**Scenario: Click expands content**
- Given: collapsed HintExpander; click trigger
- When: button clicked
- Then: content panel visible; `hidden` removed; `aria-expanded="true"` on button

**Scenario: Second click collapses**
- Given: expanded
- When: trigger clicked again
- Then: content hidden; `aria-expanded="false"`

**Scenario: defaultOpen={true}**
- Given: `defaultOpen={true}`
- When: mounted
- Then: content visible on mount; button has `aria-expanded="true"`

**Scenario: aria-controls association**
- Given: HintExpander with content panel
- When: DOM inspected
- Then: button `aria-controls` matches content panel `id`

**Scenario: Chevron is aria-hidden**
- Given: any HintExpander
- When: accessibility tree inspected
- Then: chevron element has `aria-hidden="true"`

**Scenario: Keyboard activation**
- Given: trigger button focused
- When: user presses Enter
- Then: content expands; same as click

**Scenario: Content rendered as ReactNode**
- Given: children is `<ul><li>Step 1</li><li>Step 2</li></ul>`
- When: expanded
- Then: list renders correctly inside expanded panel

## Edge Cases
- Multiple HintExpanders on same form: each operates independently; no shared state
- Very long help content: panel expands; page reflows; input below panel is still accessible
- HintExpander inside a disabled fieldset: button should still be operable (help should not be disabled with the field)
