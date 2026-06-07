# ToggleSwitch

## Overview
A binary on/off toggle control that applies its effect immediately on change (unlike a checkbox, which typically requires form submission). Used for settings, feature toggles, and immediate-effect preferences (e.g. notifications on/off, dark mode, chatbot visibility). Sources: UAE Design System, Netherlands NL `switch` component, Argentina Poncho. Used in `AccessibilityControlPanel` and settings pages across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | Yes | — | Input id for label association |
| `label` | `string` | Yes | — | Visible label text |
| `checked` | `boolean` | Yes | — | Controlled on/off state |
| `onChange` | `(checked: boolean) => void` | Yes | — | Called when state changes |
| `hint` | `string` | No | — | Hint text below label |
| `disabled` | `boolean` | No | `false` | Disables toggle |
| `onLabel` | `string` | No | `'On'` | Screen-reader text for on-state |
| `offLabel` | `string` | No | `'Off'` | Screen-reader text for off-state |
| `size` | `'sm' \| 'md'` | No | `'md'` | Toggle pill size |
| `className` | `string` | No | — | Additional CSS classes on wrapper |

## Behavior Specifications

### Rendering
- Pill-shaped toggle track with a circular thumb that slides left (off) / right (on)
- Label to the right (or configurable via layout)
- Optional hint text below label
- Checked state: thumb on right; track filled with primary color
- Unchecked state: thumb on left; track gray

### Inputs
- `checked`: controlled; consumer manages state
- `onChange(true|false)`: fires on every click/keypress that changes state
- `disabled`: mutes styling; no interactions

### Events
- **`onChange`** `(checked: boolean) => void`: fired on every state change
- No other custom events

### Expected Reactions
- Click or Space/Enter: `onChange(!checked)` called; visual state updates (controlled)
- `disabled={true}`: no `onChange` fired; visual state static

### Validation
- `id` required for `<label for>` association
- `checked` required (controlled component; no uncontrolled mode)

### Accessibility
- Implemented as `<button role="switch" aria-checked="true|false">` OR `<input type="checkbox">` with switch styling
- `role="switch"`: the semantic role for an on/off control with immediate effect
- `aria-checked`: reflects current state
- `aria-disabled`: when `disabled={true}`
- Label: `<label for={id}>` associated to the input
- Keyboard: Space toggles; Enter toggles (switch convention)
- Screen reader announces: "{label}, switch, on/off"
- `onLabel`/`offLabel`: used in `aria-label` to supplement the visible label with state text when `aria-checked` alone is insufficient
- WCAG 2.5.3: visible label matches accessible name
- WCAG 1.4.11: focus indicator meets contrast requirements

### USWDS Conventions
- Root wrapper: `usa-toggle`
- Input/button: `usa-toggle__input` (visually hidden) + `usa-toggle__thumb`
- Label: `usa-toggle__label`
- Track: `usa-toggle__track`
- Checked state: `usa-toggle--checked`
- Size modifier: `usa-toggle--sm`

## Test Scenarios (Given/When/Then)

**Scenario: Default render — unchecked**
- Given: `<ToggleSwitch id="notif" label="Notifications" checked={false} onChange={spy} />`
- When: rendered
- Then: toggle visible; thumb on left; `aria-checked="false"`

**Scenario: Checked state**
- Given: `checked={true}`
- When: rendered
- Then: thumb on right; track filled; `aria-checked="true"`

**Scenario: Click fires onChange**
- Given: `checked={false}`; `onChange` spy
- When: user clicks toggle
- Then: `onChange(true)` called

**Scenario: Space key fires onChange**
- Given: toggle focused; `checked={false}`
- When: user presses Space
- Then: `onChange(true)` called

**Scenario: Disabled — no onChange**
- Given: `disabled={true}`; `onChange` spy
- When: user clicks
- Then: `onChange` not called; `aria-disabled="true"` on element

**Scenario: Label associated with toggle**
- Given: `id="dark-mode"`, `label="Dark mode"`
- When: DOM inspected
- Then: `<label for="dark-mode">Dark mode</label>` present

**Scenario: role="switch"**
- Given: any ToggleSwitch
- When: accessibility tree inspected
- Then: element has `role="switch"`

**Scenario: Hint text**
- Given: `hint="Changes take effect immediately"`
- When: rendered
- Then: hint text visible below label

**Scenario: Immediate effect semantics**
- Given: ToggleSwitch in a settings form
- When: user toggles
- Then: `onChange` fires immediately without requiring a form submit button

## Edge Cases
- Multiple ToggleSwitches on same page: each has independent state; `id` values must be unique
- `label` empty string: log console.warn; toggle still renders but accessibility is broken — require non-empty label
- `onChange` not provided: TypeScript enforces required; document that controlled mode is the only mode
