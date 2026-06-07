# DateModified

## Overview
A standardized "last updated" timestamp displayed at the bottom of content pages to indicate content freshness. A government-specific metadata requirement — many agencies must publish the date content was last reviewed or updated. Sources: Canada GC Design System (`date-modified` component), Australia GOLD. Used on all content/guidance pages across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `date` | `Date \| string` | Yes | — | The last-modified date |
| `label` | `string` | No | `'Date modified'` | Label text |
| `showTime` | `boolean` | No | `false` | Whether to include time in addition to date |
| `format` | `string` | No | — | Optional date format string; defaults to locale long date |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Renders as `<dl>` with `<dt>` (label) + `<dd>` containing a `<time>` element
- Default format: locale-aware long date (e.g. "June 15, 2025")
- `showTime={true}`: appends time to the formatted date
- Positioned at the bottom of page content, above the footer

### Inputs
- `date`: `Date` object or ISO 8601 string or any parseable date string

### Events
- None — display only

### Validation
- Invalid `date` string: renders fallback em-dash "—" in `<dd>`; no crash

### Accessibility
- `<time datetime="ISO-8601-value">` — machine-readable datetime attribute for search engines and assistive tech
- `<dl>` provides semantic label–value relationship
- WCAG 1.3.1: label and date are structurally associated via `<dl>`

### USWDS Conventions
- Root: `usa-date-modified`
- Label: `<dt class="usa-date-modified__label">`
- Value: `<dd><time class="usa-date-modified__date">`
- Positioned in page flow with `margin-top` separator

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `date="2025-06-15"`
- When: rendered
- Then: "Date modified" label + "June 15, 2025" in `<time>` element

**Scenario: ISO datetime attribute**
- Given: `date="2025-06-15T14:30:00Z"`
- When: rendered
- Then: `<time datetime="2025-06-15T14:30:00Z">` present with human-readable text

**Scenario: Custom label**
- Given: `label="Last reviewed"`
- When: rendered
- Then: `<dt>` reads "Last reviewed"

**Scenario: showTime adds time**
- Given: `date=new Date('2025-06-15T14:30:00')`, `showTime={true}`
- When: rendered
- Then: displayed text includes both date and time

**Scenario: Invalid date shows fallback**
- Given: `date="not-a-date"`
- When: rendered
- Then: `<dd>` shows "—" (em-dash); no crash

**Scenario: Date object input**
- Given: `date={new Date('2025-06-15')}`
- When: rendered
- Then: formatted correctly same as string input

**Scenario: dl structure**
- Given: any DateModified
- When: DOM inspected
- Then: `<dl>` with `<dt>` + `<dd>` structure

## Edge Cases
- `date` as a number (Unix timestamp): pass through `new Date(date)` — documents this as supported
- Future date: renders as-is (consumer responsible for meaningful content)
