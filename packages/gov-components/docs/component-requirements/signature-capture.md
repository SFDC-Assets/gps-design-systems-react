# SignatureCapture

## Overview
A canvas-based electronic signature input that captures a user's drawn signature for form submission. Wraps `react-signature-canvas`. Replaces the `captureSignature` LWC in the GOV_IDO_AI_TEST org. Used in benefit applications, legal agreements, and permit applications where a signature is required. Applicable to Access Benefits, Justice Portal, and Constituent Self-Service sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | Yes | — | Field label (e.g. "Your signature") |
| `id` | `string` | Yes | — | Field id for label association |
| `onSign` | `(dataUrl: string) => void` | Yes | — | Called with PNG data URL when signature changes |
| `onClear` | `() => void` | No | — | Called when signature is cleared |
| `required` | `boolean` | No | `false` | Marks field as required |
| `error` | `string` | No | — | Inline error message |
| `hint` | `string` | No | `'Sign using your mouse, touchscreen, or stylus.'` | Hint text |
| `clearLabel` | `string` | No | `'Clear signature'` | Clear button label |
| `width` | `number` | No | `400` | Canvas width in px |
| `height` | `number` | No | `150` | Canvas height in px |
| `penColor` | `string` | No | `'#000000'` | Signature pen color |
| `disabled` | `boolean` | No | `false` | Disables drawing |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full USWDS form field anatomy: label → hint → optional error → canvas area + clear button
- Canvas: blank drawing area with light border; `cursor: crosshair`
- "Clear signature" button below canvas
- On mobile: supports touch drawing

### Inputs
- Mouse/touch/stylus draw on canvas: captures stroke
- "Clear" button: clears canvas; `onClear()` called
- `disabled={true}`: canvas non-interactive; cursor default; no drawing possible

### Events
- **`onSign`** `(dataUrl: string) => void`: fires on every stroke completion (mouse/touch up) with current signature as PNG data URL
- **`onClear`** `() => void`: fires when clear button clicked

### Expected Reactions
- User draws stroke: `onSign(dataUrl)` fired after stroke end
- User clicks "Clear": canvas cleared; `onClear()` fired; `onSign('')` fired with empty
- Empty canvas: consumer should detect empty state (transparent PNG data URL) as "no signature"

### Validation
- Empty canvas submission check: consumer compares canvas to a blank reference; if empty and `required={true}`, set `error`
- `onSign` called with empty string `''` when cleared — consumers should handle empty vs. drawn distinction

### Accessibility
- Root: `usa-form-group`
- Label: `<label for={id}>` — required for association
- Canvas: `role="img" aria-label="{label} drawing area"` — canvas itself is not keyboard-operable for drawing
- Keyboard alternative: a text input option should accompany signature for users who cannot draw — "or type your name as signature" text input (consumer responsibility to implement alongside this component)
- "Clear" button: `<button type="button">` with `aria-label="{clearLabel}"`
- Error: `aria-describedby` on canvas pointing to error element
- WCAG 2.1.1: drawing functionality not keyboard-operable — document that a text name alternative must be provided

### USWDS Conventions
- Root: `usa-form-group`
- Canvas container: `usa-signature-capture`
- Canvas: `usa-signature-capture__canvas`
- Clear button: `usa-signature-capture__clear usa-button--outline usa-button--sm`
- Error: `usa-error-message`

## Test Scenarios (Given/When/Then)

**Scenario: Canvas renders**
- Given: `<SignatureCapture id="sig" label="Your signature" onSign={spy} />`
- When: rendered
- Then: canvas element visible with border; "Your signature" label; "Clear signature" button

**Scenario: onSign fires after stroke**
- Given: `onSign` spy
- When: user draws a stroke (mousedown → mousemove → mouseup)
- Then: `onSign(dataUrl)` called with non-empty data URL string

**Scenario: Clear fires onClear**
- Given: existing signature; `onClear` spy
- When: user clicks "Clear signature"
- Then: canvas cleared; `onClear()` called

**Scenario: onSign called with empty on clear**
- Given: `onSign` spy
- When: user clicks "Clear"
- Then: `onSign('')` called

**Scenario: Disabled state**
- Given: `disabled={true}`
- When: rendered
- Then: canvas has `pointer-events: none`; clear button disabled; no drawing possible

**Scenario: Error state**
- Given: `error="Please provide your signature"`
- When: rendered
- Then: error message visible; canvas has error styling

**Scenario: Hint text**
- Given: rendered with default hint
- When: rendered
- Then: "Sign using your mouse, touchscreen, or stylus." hint visible

**Scenario: Touch drawing**
- Given: touch device; touch start + move + end on canvas
- When: touch interaction
- Then: stroke captured; `onSign` fires

## Edge Cases
- Canvas resizing when parent changes width: signature position may shift; document that canvas resets on resize
- Server-side rendering: canvas not available; component renders a placeholder div
- Very small canvas dimensions: signature cramped; consumer should ensure adequate space (min 200x100px recommended)
