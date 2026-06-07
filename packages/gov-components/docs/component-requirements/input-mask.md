# InputMask

## Overview
A text input that applies a formatting mask to guide entry of structured data like phone numbers, Social Security Numbers, ZIP codes, EINs, and dates. The mask shows the expected format as the user types and prevents invalid characters. Sources: USAJOBS (phone/EIN entry), VA.gov (SSN, date formats). Used in all intake and application forms across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | Yes | — | Input id |
| `label` | `string` | Yes | — | Visible label |
| `name` | `string` | Yes | — | Input name |
| `mask` | `MaskType \| string` | Yes | — | Mask type or custom mask pattern |
| `value` | `string` | No | — | Controlled raw (unmasked) value |
| `onChange` | `(raw: string, formatted: string) => void` | No | — | Fires with both raw digits and formatted display value |
| `hint` | `string` | No | — | Hint text (auto-generated from mask if omitted) |
| `error` | `string` | No | — | Inline error message |
| `required` | `boolean` | No | `false` | Required field |
| `disabled` | `boolean` | No | `false` | Disables input |
| `className` | `string` | No | — | Additional CSS classes |

### MaskType (built-in presets)
```ts
'phone'    // (___) ___-____ → raw: 10 digits
'phone-ext'// (___) ___-____ ext. ____ → raw: up to 14 digits
'ssn'      // ___-__-____ → raw: 9 digits  
'ssn-last4'// ___-__-#### (last 4 only) → raw: 4 digits
'zip'      // _____ → raw: 5 digits
'zip+4'    // _____-____ → raw: 9 digits
'ein'      // __-_______ → raw: 9 digits
'date'     // MM/DD/YYYY → raw: 8 digits
```

Custom mask: string where `_` = digit, `A` = letter, `*` = alphanumeric, static chars are literals.

## Behavior Specifications

### Rendering
- Full USWDS form field anatomy: label → hint → error → input
- Input shows formatted placeholder based on mask (e.g. `(___) ___-____`)
- As user types, digits inserted into mask positions; non-digit keystrokes ignored
- Static mask characters (parentheses, dashes, spaces) inserted automatically
- Default hint auto-generated from mask if not provided (e.g. "Phone number format: (XXX) XXX-XXXX")

### Inputs
- Digit keypresses: inserted at next available `_` position
- Backspace: removes last entered digit; reformats remaining
- Paste: strips non-digits from paste content; applies mask to resulting digits

### Events
- **`onChange`** `(raw: string, formatted: string) => void`: fires on every change
  - `raw`: digits only (e.g. `"2025551234"` for a phone)
  - `formatted`: display value with mask chars (e.g. `"(202) 555-1234"`)

### Expected Reactions
- User types "2025551234" → input displays "(202) 555-1234"
- User backspaces on "(202) 555-123_" → removes last digit → "(202) 555-12__"
- Paste "202-555-1234" → strips non-digits → "2025551234" → masks as "(202) 555-1234"

### Validation
- Incomplete mask (fewer digits than mask requires): `error` prop should be set by consumer when validation runs
- `onChange` fires for every intermediate state; consumer validates on blur or submit
- SSN mask: component does NOT log SSN values to console; never store or transmit formatted SSN through non-secure channels (document security note)

### Accessibility
- `<input type="text">` with `inputmode="numeric"` for digit-only masks
- `aria-describedby` links to hint and error elements
- `placeholder` shows mask pattern (e.g. `(___) ___-____`) — WCAG 2.1 requires placeholder not to replace label
- When mask is complete: no special announcement; consumer uses `error`/success indication
- `autocomplete` attribute should be set appropriately: `"tel"` for phone, `"postal-code"` for ZIP
- WCAG 1.3.5: autocomplete attribute supports browser autofill

### USWDS Conventions
- Root: `usa-form-group`
- Input: `usa-input usa-input--masked`
- Uses USWDS `usa-masked` CSS utility for monospace display

## Test Scenarios (Given/When/Then)

**Scenario: Phone mask formats input**
- Given: `mask="phone"`; user types "2025551234"
- When: digits entered
- Then: input displays "(202) 555-1234"; `onChange("2025551234", "(202) 555-1234")` fired

**Scenario: Non-digit keystrokes ignored**
- Given: `mask="phone"`; input focused
- When: user types "abc"
- Then: input value unchanged; no `onChange` fired

**Scenario: Backspace removes last digit**
- Given: input value is "(202) 555-1234"; cursor at end
- When: user presses Backspace
- Then: last digit removed; `onChange("202555123", "(202) 555-123_")` fired

**Scenario: Paste strips non-digits**
- Given: `mask="phone"`; user pastes "202-555-1234"
- When: paste event
- Then: non-digits stripped; result "(202) 555-1234" displayed

**Scenario: SSN mask**
- Given: `mask="ssn"`; user types "123456789"
- When: entered
- Then: displays "123-45-6789"; raw value "123456789"

**Scenario: ZIP mask**
- Given: `mask="zip"`; user types "20001"
- When: entered
- Then: displays "20001"; raw value "20001"

**Scenario: Auto-hint from mask**
- Given: `mask="phone"`; no `hint` prop
- When: rendered
- Then: hint text shows expected format (e.g. "Format: (XXX) XXX-XXXX")

**Scenario: Error state**
- Given: `error="Enter a 10-digit phone number"`
- When: rendered
- Then: error message visible below input; input border error color

**Scenario: onChange fires with both raw and formatted**
- Given: `onChange` spy; `mask="zip"`; user types "20001"
- When: `onChange` called
- Then: called with `("20001", "20001")` — zip mask has no reformatting chars

**Scenario: Custom mask**
- Given: `mask="___-AA"` (3 digits + 2 letters)
- When: user types "123ab"
- Then: displays "123-AB" (letters uppercased per mask convention)

## Edge Cases
- `value` pre-populated with raw digits: formatted display automatically
- `value` pre-populated with already-formatted string: strip mask chars before applying → formats correctly
- Mask with no remaining positions: additional keypresses ignored
- Cut operation: treated same as delete; remaining digits re-masked
