# SegmentedControl

## Overview
A horizontal multi-option toggle bar where exactly one option is selected at all times. Used for view-switching (list/grid/map), time range selection (7 days / 30 days / 90 days), or tab-like content switching where all options are visible simultaneously. Different from radio buttons (which are form inputs in a vertical list) — this is a compact UI control for view preferences. Sources: France DSFR `SegmentedControl`. Applicable to search results pages, dashboards, and data views across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `options` | `Array<{value: string, label: string, icon?: ReactNode}>` | Yes | — | Available options (2–5) |
| `value` | `string` | Yes | — | Currently selected option value (controlled) |
| `onChange` | `(value: string) => void` | Yes | — | Called when selection changes |
| `name` | `string` | Yes | — | Group name (used for radio input grouping) |
| `label` | `string` | Yes | — | Accessible group label (e.g. "View as") |
| `size` | `'sm' \| 'md'` | No | `'md'` | Control height and font size |
| `disabled` | `boolean` | No | `false` | Disables all options |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Horizontal pill/button-group container
- Each option: a visually styled button/radio; selected option is filled; unselected are outlined or ghost
- Options rendered as `<input type="radio">` visually hidden + `<label>` styled as buttons (for form semantics) OR as `<button role="radio">` in a `role="radiogroup"`
- Icons optional; if provided alongside label: icon + label; if icon-only: label is sr-only

### Interactions
- Click any option: `onChange(value)` called; selected state transfers
- Keyboard (when inside radio group): Left/Right arrow keys move selection; selection updates on arrow key (not Tab)
- Tab: focuses the group as one unit; arrows navigate within
- Disabled: no interactions

### States
- **Selected option**: filled background (primary color); bold or white text
- **Unselected options**: outlined or ghost; normal weight text
- **Hover**: subtle background change on unselected options
- **Disabled**: all options muted; pointer-events none

### Accessibility
- Implemented as `<fieldset role="radiogroup" aria-label="{label}">` with hidden radio inputs OR `<div role="radiogroup" aria-label="{label}">` with `role="radio"` buttons
- Selected option: `aria-checked="true"` (radio semantics)
- Unselected: `aria-checked="false"`
- Left/Right arrow keys navigate; selection follows focus (roving tabindex pattern within group)
- One Tab stop for entire group; internal navigation via arrows
- Icon-only options: `aria-label` on the label/button = option label (not icon description)
- WCAG 2.1 AA: selected state conveyed by more than color alone (bold, border, or icon shape)

### USWDS Conventions
- Root: `usa-segmented-control`
- Option: `usa-segmented-control__option`
- Selected modifier: `usa-segmented-control__option--selected`
- Size modifier: `usa-segmented-control--sm`

## Test Scenarios (Given/When/Then)

**Scenario: Initial selected option is highlighted**
- Given: `value="list"` with options list/grid/map
- When: rendered
- Then: "list" option has selected styling; others do not

**Scenario: Click changes selection**
- Given: `onChange` spy; value="list"; user clicks "grid"
- When: click fires
- Then: `onChange("grid")` called

**Scenario: Arrow key navigation**
- Given: focus on first option; control has 3 options
- When: user presses Right arrow
- Then: second option focused and selected; `onChange` called

**Scenario: Left arrow wraps to last option**
- Given: focus on first option
- When: user presses Left arrow
- Then: last option focused and selected

**Scenario: Tab focuses group as single unit**
- Given: SegmentedControl in a form with other focusable elements
- When: user presses Tab to reach control
- Then: one of the options (current selection) receives focus; single Tab stop

**Scenario: Disabled — no interaction**
- Given: `disabled={true}`
- When: user clicks any option
- Then: `onChange` not called; visual state unchanged

**Scenario: aria-checked on selected option**
- Given: "grid" is selected
- When: accessibility tree inspected
- Then: "grid" option has `aria-checked="true"`; others have `aria-checked="false"`

**Scenario: Icon-only options have aria-labels**
- Given: options with icons but no visible label text
- When: accessibility tree inspected
- Then: each option has `aria-label` equal to its semantic label

## Edge Cases
- Only 2 options: valid; renders as binary toggle; Left/Right arrows cycle between the two
- 6+ options: supported but not recommended; render as-is; consumer responsible for width management
- `value` not matching any option value: no option selected; log console.warn
