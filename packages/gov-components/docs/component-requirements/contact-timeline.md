# ContactTimeline

## Overview
A chronological list of past contact moments between a citizen and a government agency — phone calls, emails, in-person visits, case notes. Each entry is expandable to reveal full details. Used in case management portals where citizens or caseworkers need to review the history of interactions. Sources: Netherlands NL Design System `contact-timeline`. Applicable to Justice Portal, Service Provider Portal, and Emergency Response Management sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `entries` | `ContactEntry[]` | Yes | — | Ordered contact history (newest first by convention) |
| `heading` | `string` | No | `'Contact history'` | Section heading |
| `maxVisible` | `number` | No | — | Show only N most recent; "Show all" expands rest |
| `loading` | `boolean` | No | `false` | Show skeleton loading state |
| `className` | `string` | No | — | Additional CSS classes |

### ContactEntry type
```ts
{
  id: string;
  date: Date | string;
  time?: string;                        // Optional time of contact
  channel: 'phone' | 'email' | 'inperson' | 'mail' | 'online' | 'other';
  summary: string;                      // Short one-line summary
  detail?: string | ReactNode;          // Full detail content (shown when expanded)
  agentName?: string;                   // Staff member who handled
  reference?: string;                   // Reference number
  defaultOpen?: boolean;                // Expanded by default
}
```

## Behavior Specifications

### Rendering
- Section heading + list of entries newest-first
- Each entry: channel icon + date/time + summary + optional "Show details" expand toggle
- Expanded: reveals `detail` content, `agentName`, and `reference` number
- `maxVisible` applied: shows N entries + "Show all {total} contacts" button
- `loading={true}`: skeleton rows

### Inputs
- `entries` ordered by consumer (newest first is conventional)
- `maxVisible`: limits initial display; expand shows all

### Events
- **`onExpandEntry`** `(entryId: string) => void` (optional prop): fired when entry expanded
- No events for "Show all" — handled internally

### Expected Reactions
- Click "Show details": entry expands; detail content visible
- Click "Hide details": entry collapses
- Click "Show all": all entries visible; button becomes "Show fewer"
- `defaultOpen={true}` entry: expanded on mount

### Validation
- `date` invalid string: renders "Unknown date" in entry header; no crash
- `entries` empty + `loading={false}`: "No contact history available" message

### Accessibility
- List: `<ol>` (newest-first order is meaningful)
- Each entry: `<li>` containing toggle button + content
- Toggle button: `aria-expanded="true|false"` + `aria-controls` pointing to detail panel id
- Detail panel: `id` matching `aria-controls`; hidden when collapsed
- Date: `<time datetime="ISO-8601">` element
- Channel icon: `aria-hidden="true"` — channel type communicated by summary text
- "Show all" button: `aria-label="Show all {count} contacts"`
- Focus: when entry expands, focus remains on toggle button

### USWDS Conventions
- Root: `usa-contact-timeline`
- Entry: `usa-contact-timeline__entry`
- Header (toggle): `usa-contact-timeline__header usa-button--unstyled`
- Detail: `usa-contact-timeline__detail`
- Channel icon: `usa-contact-timeline__icon usa-icon`
- "Show all": `usa-button--outline`

## Test Scenarios (Given/When/Then)

**Scenario: Default render — all visible**
- Given: 3 entries, no `maxVisible`
- When: rendered
- Then: all 3 entries visible; no "Show all" button

**Scenario: maxVisible limits initial display**
- Given: 10 entries, `maxVisible={3}`
- When: rendered
- Then: 3 entries shown; "Show all 10 contacts" button visible

**Scenario: Show all expands**
- Given: `maxVisible={3}`; 10 entries; "Show all" clicked
- When: button clicked
- Then: all 10 entries visible; button text changes to "Show fewer"

**Scenario: Entry expands on toggle**
- Given: entry with `detail="Agent called back. Issue resolved."` 
- When: user clicks "Show details"
- Then: detail content visible; `aria-expanded="true"`

**Scenario: defaultOpen entry is expanded on mount**
- Given: entry with `defaultOpen={true}`
- When: rendered
- Then: detail content visible without user interaction

**Scenario: Date in time element**
- Given: entry with `date="2025-06-01"`
- When: rendered
- Then: `<time datetime="2025-06-01">June 1, 2025</time>` in entry header

**Scenario: Empty entries with message**
- Given: `entries=[]`, `loading={false}`
- When: rendered
- Then: "No contact history available" message shown

**Scenario: Loading skeleton**
- Given: `loading={true}`
- When: rendered
- Then: skeleton placeholder rows visible; no real entries

**Scenario: Channel icon aria-hidden**
- Given: entry with `channel="phone"`
- When: accessibility tree inspected
- Then: phone icon has `aria-hidden="true"`

## Edge Cases
- `detail` as ReactNode with links: rendered inside expanded panel; links keyboard-accessible
- Very long `summary`: wraps within entry header; does not overflow
- Reference number: displayed in small text within expanded detail; optionally copyable
