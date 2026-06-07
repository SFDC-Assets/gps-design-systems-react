# MultiChannelContact

## Overview
A structured contact block presenting multiple service channels (phone, online, in-person, mail, TTY) for a single government service or agency. Ensures citizens can reach services via accessible alternatives. Section 508 requires TTY information be provided alongside standard phone numbers. Sources: VA.gov (Call / Message / Get updates / Follow us sections), CA DMV (phone + in-person + online + kiosk), NY.gov (agency contact blocks).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | No | `'Contact us'` | Section heading |
| `headingLevel` | `2 \| 3 \| 4` | No | `3` | Heading level |
| `channels` | `ContactChannel[]` | Yes | — | Available contact channels |
| `className` | `string` | No | — | Additional CSS classes |

### ContactChannel type
```ts
{
  type: 'phone' | 'tty' | 'online' | 'inperson' | 'mail' | 'chat' | 'email';
  label: string;              // Channel name, e.g. "Call us"
  icon?: ReactNode;           // Channel icon
  primary: ContactDetail;     // Primary contact detail
  secondary?: ContactDetail;  // Optional secondary detail (e.g. after-hours line)
  hours?: string;             // Operating hours string
  notes?: string[];           // Additional notes (e.g. "Free from US landlines")
}

type ContactDetail = {
  value: string;              // Phone number, URL, address, etc.
  label?: string;             // Display label if different from value
  href?: string;              // tel:, mailto:, or URL
  type?: 'tel' | 'email' | 'url' | 'text';
}
```

## Behavior Specifications

### Rendering
- Heading above channel list
- Channels displayed as a definition list or card-like sections; one section per channel
- Each channel: icon + label heading + primary detail + optional secondary + optional hours + optional notes
- Phone/TTY: rendered as `<a href="tel:...">` (clickable dial link)
- Email: rendered as `<a href="mailto:...">` 
- Online/Chat: rendered as `<a href="...">` 
- In-person: address rendered as text; optionally linkable to a map
- Hours: distinct styling; muted text

### Interactions
- Phone/TTY links: trigger native dialer on mobile
- Email links: open mail client
- Online/Chat links: navigate to service page
- In-person address with map link: opens mapping app

### States
- **Default**: all provided channels displayed
- **Single channel**: renders same structure with one channel
- **No hours**: channel renders without hours block

### Accessibility
- Root: `<section aria-labelledby="contact-heading">`
- Heading: `id="contact-heading"` matching `aria-labelledby`
- Phone numbers: `<a href="tel:...">` — ensures dial functionality and proper semantics
- TTY: `aria-label="TTY: [number]"` — "TTY" must be spoken, not spelled out as letters
- All phone/email/URL links: descriptive accessible names (not just the raw number/address)
- Hours: associated with their channel via proximity or `aria-describedby`
- Icon: `aria-hidden="true"`
- WCAG 1.3.1: relationship between channel type, detail, and hours conveyed structurally

### USWDS Conventions
- Root: `usa-contact usa-prose`
- Channel section: `usa-contact__channel`
- Channel heading: `usa-contact__channel-label`
- Detail: `usa-contact__detail`
- Hours: `usa-contact__hours`
- Phone links: `usa-link` styled inline

## Test Scenarios (Given/When/Then)

**Scenario: Phone channel renders as tel link**
- Given: channel `{type:'phone', label:'Call us', primary:{value:'1-800-555-1234', href:'tel:18005551234'}}`
- When: rendered
- Then: `<a href="tel:18005551234">1-800-555-1234</a>` visible

**Scenario: TTY channel has accessible label**
- Given: channel `{type:'tty', label:'TTY', primary:{value:'711'}}`
- When: accessibility tree inspected
- Then: link or text has accessible name that begins with "TTY"

**Scenario: Hours displayed per channel**
- Given: phone channel with `hours="Monday–Friday, 8 a.m.–8 p.m. ET"`
- When: rendered
- Then: hours text visible below phone number

**Scenario: Email channel renders as mailto link**
- Given: channel `{type:'email', primary:{value:'help@agency.gov', href:'mailto:help@agency.gov'}}`
- When: rendered
- Then: `<a href="mailto:help@agency.gov">` rendered

**Scenario: Multiple channels rendered**
- Given: three channels (phone, TTY, online)
- When: rendered
- Then: three channel sections visible; each with label and details

**Scenario: Section is a landmark**
- Given: component with default heading
- When: accessibility tree inspected
- Then: `<section>` with `aria-labelledby` pointing to heading ID

**Scenario: No hours — no hours block**
- Given: channel without `hours`
- When: rendered
- Then: no hours text or empty element in DOM

**Scenario: Notes render below hours**
- Given: channel with `notes=["Free from US landlines", "International rates may apply"]`
- When: rendered
- Then: both notes visible below hours in the channel section

## Edge Cases
- Phone number with extension: rendered as "1-800-555-1234, ext. 456" — extension not part of `tel:` href (include in display only or use pause characters `,,`)
- In-person channel with no map link: address renders as plain text
- `channels` empty array: heading renders but no channel sections; or renders null entirely — document behavior
