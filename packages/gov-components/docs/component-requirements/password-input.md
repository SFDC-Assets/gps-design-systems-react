# PasswordInput

## Overview
A password text input with a show/hide visibility toggle button. Allows users to verify they have entered their password correctly before submitting. Standard on all login forms and account creation flows across every site that requires authentication. Sources: GOV.UK Design System, Netherlands NL, UAE Design System. Not currently in USWDS as a distinct component.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | Yes | — | Input `id` (used for label association) |
| `label` | `string` | Yes | — | Visible label text |
| `name` | `string` | Yes | — | Input `name` attribute |
| `value` | `string` | No | — | Controlled value |
| `onChange` | `(e: ChangeEvent) => void` | No | — | Change handler |
| `hint` | `string` | No | — | Hint text below label, above input |
| `error` | `string` | No | — | Inline error message; input gets error styling when set |
| `autoComplete` | `'current-password' \| 'new-password'` | No | `'current-password'` | Drives browser password autofill behavior |
| `disabled` | `boolean` | No | `false` | Disables the input |
| `required` | `boolean` | No | `false` | Marks input as required |
| `showToggleLabel` | `string` | No | `'Show'` | Text for the toggle button when password is hidden |
| `hideToggleLabel` | `string` | No | `'Hide'` | Text for toggle button when password is visible |
| `className` | `string` | No | — | Additional CSS classes on wrapper |

## Behavior Specifications

### Rendering
- Label above input (full USWDS form field anatomy: label → optional hint → optional error → input + toggle)
- Input is `type="password"` by default; toggle changes it to `type="text"`
- Toggle button positioned inline to the right of the input (or below on mobile)
- Toggle button text changes: "Show" ↔ "Hide" (with optional icon: eye / eye-slash)
- Error message renders below label with error icon; input border changes to error color

### Interactions
- Toggle button click: switches `type` between `'password'` and `'text'`
- Toggle button does NOT submit the form (`type="button"`)
- When switched to text: password characters visible; toggle shows "Hide"
- When switched back to password: characters masked; toggle shows "Show"
- Input behaves as a standard controlled/uncontrolled input otherwise

### States
- **Default**: masked input + "Show" button
- **Visible**: unmasked input + "Hide" button
- **Error**: red border + error message below label
- **Disabled**: input and toggle both disabled; muted styling
- **Required**: label shows required indicator

### Accessibility
- Label: `<label for={id}>` — standard association
- Hint: `<div id={id+'-hint'}>` + `aria-describedby={id+'-hint'}` on input
- Error: `<div id={id+'-error'} role="alert">` + `aria-describedby` extended to include error ID
- Toggle button:
  - `aria-label` = `"Show password"` or `"Hide password"` — includes the word "password" so context is clear even if label is not "Password"
  - `aria-controls={id}` — associates button with the input it controls
  - `aria-pressed` is NOT appropriate here (toggle behavior, not pressed state); instead use `aria-expanded` OR just update `aria-label`
- When password revealed: announce change to screen reader via `aria-live="polite"` region (brief: "Password shown" / "Password hidden")
- `autocomplete` attribute set correctly for password manager support
- WCAG 2.1 AA: toggle button meets contrast; focus ring visible on input AND toggle; not relying on color alone for error state

### USWDS Conventions
- Root wrapper: `usa-form-group` (with `usa-form-group--error` when error present)
- Label: `usa-label` (with `usa-label--error` when error)
- Hint: `usa-hint`
- Error message: `usa-error-message`
- Input: `usa-input` (with `usa-input--error`)
- Toggle button: `usa-show-password` (custom) or `usa-button--unstyled`
- Input + toggle container: flex row

## Test Scenarios (Given/When/Then)

**Scenario: Default render — password masked**
- Given: `<PasswordInput id="pwd" label="Password" name="password" />`
- When: rendered
- Then: input `type="password"`; "Show" button visible; label associated via `for="pwd"`

**Scenario: Toggle shows password**
- Given: default render
- When: user clicks "Show" button
- Then: input `type` changes to `"text"`; button text changes to "Hide"

**Scenario: Toggle hides password again**
- Given: password visible
- When: user clicks "Hide" button
- Then: input `type` changes back to `"password"`; button text changes to "Show"

**Scenario: Toggle button does not submit form**
- Given: PasswordInput inside a `<form>`
- When: user clicks toggle button
- Then: form is not submitted; only type toggles

**Scenario: Error state**
- Given: `error="Password must be at least 8 characters"`
- When: rendered
- Then: error message visible; input has error border; error div has `role="alert"`

**Scenario: Toggle aria-label updates**
- Given: initial state (hidden)
- When: user clicks "Show"
- Then: toggle button `aria-label` changes to `"Hide password"`

**Scenario: Screen reader announce on toggle**
- Given: `aria-live` region present
- When: password revealed
- Then: "Password shown" announced to screen reader

**Scenario: Hint text associated with input**
- Given: `hint="Must be at least 8 characters"` provided
- When: accessibility tree inspected
- Then: input has `aria-describedby` referencing hint element ID

**Scenario: Disabled state**
- Given: `disabled={true}`
- When: rendered
- Then: input has `disabled` attribute; toggle button also `disabled`; both have muted styling

**Scenario: autoComplete attribute**
- Given: `autoComplete="new-password"`
- When: rendered
- Then: input has `autocomplete="new-password"`

## Edge Cases
- Toggle while input has focus: focus must remain on input (not jump to toggle)
- Very long password (> 100 chars): input scrolls horizontally; does not overflow container
- Copy-paste of visible password: allowed (browser default behavior; do not prevent)
- Password manager autofill: `name` and `autocomplete` attributes ensure manager can fill correctly
