# PhoneNumber

## Overview
A standardized phone number display component that handles multiple variants: standard telephone links, TTY numbers, numbers with extensions, SMS deep links, international numbers, and vanity numbers. Section 508 requires TTY information be provided whenever a standard phone is listed. Wraps each number in a `tel:` link for native dialer support on mobile. Sources: VA.gov (fully documented component), CA DMV, NY.gov agency contact blocks.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `number` | `string` | Yes | — | The phone number (digits and formatting chars) |
| `type` | `'tel' \| 'tty' \| 'sms' \| 'international' \| 'vanity'` | No | `'tel'` | Phone number type |
| `extension` | `string` | No | — | Extension number (displayed but not in href) |
| `label` | `string` | No | — | Override the visible label text |
| `hours` | `string` | No | — | Operating hours (e.g. "Monday–Friday, 8am–8pm ET") |
| `clickable` | `boolean` | No | `true` | Whether to render as a `tel:` link |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- `tel` type: renders as `<a href="tel:{digitsOnly}">` with formatted display number
- `tty` type: renders as `<a href="tel:{digitsOnly}">` prefixed with "TTY: " in display and `aria-label`
- `sms` type: `<a href="sms:{digitsOnly}">` for SMS apps
- `international` type: includes country code in display; `href` includes "+"
- `vanity` type: displays vanity text (e.g. "1-800-BENEFITS"); `href` uses digit equivalent
- Extension: displayed as `, ext. {ext}` after number; NOT included in `href`
- `hours`: muted text below the phone number link
- `clickable={false}`: renders as `<span>` not `<a>`

### Inputs
- `number`: accepts formatted strings ("(202) 555-1234") or raw digits; component normalizes for `href`

### Events
- Standard `<a>` click — triggers native dialer
- No custom events

### Expected Reactions
- Mobile click: native phone app opens with number pre-dialed
- Desktop click: behavior depends on OS (may open Facetime, Skype, etc., or do nothing)
- `clickable={false}`: no click behavior; number displayed as plain text

### Validation
- `type="tty"` without a paired standard `tel` elsewhere: log console.warn (accessibility best practice is to pair TTY with standard)
- Empty `number`: log console.warn; render nothing

### Accessibility
- `tel` type: `<a href="tel:...">` — standard link semantics; screen reader announces number naturally
- `tty` type: `aria-label` must include "TTY" spoken as a word, not letters: `aria-label="T.T.Y.: (202) 555-1234"` — some screen readers spell out "TTY" as letters; spacing/punctuation can help
- Extension in display: `, ext. {ext}` appended to visible text; not in href (extensions are spoken digits after connection)
- `hours`: associated with phone number via proximity; `<p>` following the link
- WCAG 1.3.1: phone type and hours are structurally associated with the number

### USWDS Conventions
- Root: `usa-phone`
- Link: `usa-phone__link usa-link`
- Type modifier: `usa-phone--tty`, `usa-phone--sms`
- Hours: `usa-phone__hours usa-hint`
- Extension: `usa-phone__extension`

## Test Scenarios (Given/When/Then)

**Scenario: Standard tel link**
- Given: `number="(202) 555-1234"`, `type="tel"`
- When: rendered
- Then: `<a href="tel:2025551234">(202) 555-1234</a>`

**Scenario: TTY number has TTY prefix**
- Given: `number="711"`, `type="tty"`
- When: rendered
- Then: displayed as "TTY: 711"; aria-label includes "TTY"

**Scenario: Extension displayed but not in href**
- Given: `number="(202) 555-1234"`, `extension="567"`
- When: rendered
- Then: displays "(202) 555-1234, ext. 567"; href is `tel:2025551234` without extension

**Scenario: SMS link**
- Given: `number="55555"`, `type="sms"`
- When: rendered
- Then: `<a href="sms:55555">` link

**Scenario: Not clickable**
- Given: `clickable={false}`
- When: rendered
- Then: `<span>` not `<a>`; no href

**Scenario: Hours rendered below number**
- Given: `hours="Mon–Fri, 8am–8pm ET"`
- When: rendered
- Then: hours text visible below phone link

**Scenario: Custom label**
- Given: `label="Benefits hotline"`, `number="1-800-555-0000"`
- When: rendered
- Then: "Benefits hotline" displayed instead of raw number

**Scenario: Digits-only href for formatted number**
- Given: `number="(202) 555-1234"`
- When: rendered
- Then: href `tel:2025551234` (stripped of formatting)

## Edge Cases
- `number` with country code "(+1) 202-555-1234": strip `+`, `(`, `)`, `-`, ` ` for href; keep in display
- Vanity number "1-800-HELPNOW": display as-is; href uses digit equivalent "1-800-435-7669"; document conversion table or require consumer to provide `href` separately
- `number` empty: renders nothing; console.warn
