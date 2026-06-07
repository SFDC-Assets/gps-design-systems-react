# AccessibilityControlPanel

## Overview
A persistent user-facing cluster of accessibility preference controls embedded in the site chrome. Allows users to adjust text size, color contrast, color scheme, and chatbot visibility without requiring OS-level settings changes. Preferences persist in localStorage across sessions. Sources: Utah.gov (text size / contrast / dark mode / chatbot toggle cluster in site header). Directly applicable to all 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `features` | `Array<'textSize' \| 'contrast' \| 'colorScheme' \| 'chatbot'>` | No | all four | Which control groups to render |
| `defaultValues` | `Partial<PanelPreferences>` | No | — | Initial values (overridden by stored values if present) |
| `onChange` | `(prefs: PanelPreferences) => void` | No | — | Called when any preference changes |
| `storageKey` | `string` | No | `'gov-a11y-prefs'` | localStorage key for persistence |
| `applyToRoot` | `boolean` | No | `true` | Whether to apply CSS classes/attributes to `document.documentElement` |
| `className` | `string` | No | — | Additional CSS classes on panel root |

### PanelPreferences type
```ts
{
  textSize?: 'decrease' | 'default' | 'increase';
  contrast?: 'default' | 'high';
  colorScheme?: 'light' | 'dark' | 'auto';
  chatbot?: 'on' | 'off';
}
```

## Behavior Specifications

### Rendering
- Grouped toggle sets, one per enabled feature
- **Text Size**: three-state button group labeled "Aa-" / "Default" / "Aa+"
- **Contrast**: two-state toggle "Default" / "High Contrast"
- **Color Scheme**: three-state "Light" / "Dark" / "Auto"
- **Chatbot**: two-state "Show Chat" / "Hide Chat"
- Each group has a visible group label
- On mount: reads stored preferences from localStorage; falls back to `defaultValues`, then built-in defaults

### Interactions
- Selecting any option immediately applies the preference
- Preference written to localStorage on every change
- `onChange` callback fires with the full current preferences object
- When `applyToRoot={true}`:
  - textSize 'increase': adds `data-text-size="increase"` to `<html>`; CSS scales base font size
  - textSize 'decrease': adds `data-text-size="decrease"`
  - contrast 'high': adds `data-contrast="high"` to `<html>`
  - colorScheme 'dark': adds `data-color-scheme="dark"`; 'auto' respects `prefers-color-scheme` media query
  - chatbot 'off': adds `data-chatbot="off"` (consuming ChatBot component reads this attribute)

### States
- Each button group: exactly one option active at a time
- Active option: visually distinct (filled/highlighted) + `aria-pressed="true"` or `aria-checked` depending on role
- Stored preferences restored on mount without flash (synchronous read before first paint ideally)

### Accessibility
- Root element: `<div role="group" aria-label="Accessibility controls">`
- Each sub-group: `<fieldset>` with `<legend>` as the group label
- Toggle options: `<button aria-pressed="true|false">` pattern (toggle buttons, not radio buttons) OR `<input type="radio">` within fieldset
- All buttons keyboard-accessible; grouped so Tab moves between groups, arrow keys between options within a group
- Text size change must not disrupt focus or cause scroll jump
- High contrast mode: ensure USWDS color tokens support a high-contrast override layer
- Color scheme: `auto` mode must not override user's explicit OS preference unless user explicitly selected it
- WCAG 2.1 AA: controls must remain usable at all text-size settings including 'increase'

### USWDS Conventions
- Root: `usa-a11y-panel`
- Group: `usa-a11y-panel__group`
- Button group uses `usa-button-group` pattern
- Active button: `usa-button` (filled); inactive: `usa-button--outline`
- Typically rendered inside Header or a fixed utility bar

## Test Scenarios (Given/When/Then)

**Scenario: Restores preferences from localStorage on mount**
- Given: localStorage contains `{textSize: 'increase', contrast: 'high'}`
- When: component mounts
- Then: "Aa+" and "High Contrast" buttons appear active; `data-text-size="increase"` on `<html>`

**Scenario: Text size increase applies to root**
- Given: default preferences
- When: user clicks "Aa+"
- Then: `data-text-size="increase"` added to `<html>`; localStorage updated; `onChange` called with `{textSize:'increase'}`

**Scenario: Contrast toggle**
- Given: contrast at 'default'
- When: user clicks "High Contrast"
- Then: `data-contrast="high"` on `<html>`; button shows as active

**Scenario: Dark mode applied**
- Given: colorScheme at 'light'
- When: user clicks "Dark"
- Then: `data-color-scheme="dark"` on `<html>`

**Scenario: Chatbot hidden**
- Given: chatbot 'on'
- When: user clicks "Hide Chat"
- Then: `data-chatbot="off"` on `<html>`; localStorage updated

**Scenario: Only specified features render**
- Given: `features={['textSize', 'contrast']}`
- When: rendered
- Then: only text size and contrast controls visible; no color scheme or chatbot controls

**Scenario: Preferences persist across remount**
- Given: user set text size to 'increase'; component unmounts and remounts
- When: remounted
- Then: 'increase' option still active (read from localStorage)

**Scenario: onChange fires on every change**
- Given: `onChange` spy
- When: user clicks "High Contrast"
- Then: `onChange` called with object containing `contrast: 'high'`

**Scenario: applyToRoot={false} does not modify document**
- Given: `applyToRoot={false}`
- When: user changes any setting
- Then: `<html>` element is not modified; only localStorage + onChange affected

**Scenario: Keyboard navigation within group**
- Given: text size group focused
- When: user presses right arrow
- Then: focus moves to next option within the group

## Edge Cases
- localStorage unavailable (private browsing): panel still renders and works; just does not persist
- `defaultValues` provided but localStorage already has stored values: localStorage takes precedence
- Changing colorScheme to 'auto' while OS is in dark mode: should apply dark immediately
- Multiple panel instances on same page: only one should read/write (use storageKey to namespace if multiple needed)
