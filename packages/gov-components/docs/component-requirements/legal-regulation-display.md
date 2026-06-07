# LegalRegulationDisplay

## Overview
A compact metadata display for legal documents, regulations, and official notices. Shows publication dates, official bulletin references, regulation numbers, and statutory authority in a structured inline format. Sources: Argentina Poncho `normativa` component. Used in Justice Portal, Grantmaking (notice of funding availability), and LPI (regulatory references) sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `regulationNumber` | `string` | No | — | Official regulation or rule number |
| `title` | `string` | No | — | Official title of the regulation |
| `publishedDate` | `Date \| string` | No | — | Date published in official register |
| `effectiveDate` | `Date \| string` | No | — | Date regulation became/becomes effective |
| `expirationDate` | `Date \| string` | No | — | Expiration date (for time-limited rules) |
| `bulletinReference` | `string` | No | — | Official gazette/bulletin citation |
| `authority` | `string` | No | — | Statutory authority (e.g. "42 U.S.C. § 7521") |
| `href` | `string` | No | — | Link to full official text |
| `status` | `'active' \| 'proposed' \| 'expired' \| 'superseded'` | No | — | Regulation status |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Compact `<dl>` of label/value pairs — only renders pairs where the value is provided
- Optional regulation number and title as a heading at the top
- Status badge if `status` provided
- `href`: regulation number or title rendered as a link to full text
- Date values: `<time datetime="ISO-8601">` elements

### Inputs
- All props optional; renders nothing if all props are omitted — but that's invalid usage

### Events
- `href` click: standard link navigation to full regulation text
- No custom events

### Expected Reactions
- `href` provided + `regulationNumber` provided: regulation number rendered as link
- `expirationDate` in the past: may be styled as expired (consumer controls via `status="expired"`)

### Validation
- At least one data prop should be provided; component renders empty dl if all omitted — log console.warn
- Date strings must be parseable

### Accessibility
- Root: `<section aria-labelledby>` if title provided; otherwise `<div>`
- Title: heading element `<h3>` (configurable) if `title` provided
- `<dl>` with `<dt>` labels + `<dd>` values for semantic key-value
- Date values: `<time datetime="ISO-8601">` in every `<dd>` containing a date
- Status badge: `StatusBadge` component
- Link: descriptive — "View full text of [title or regulationNumber]"

### USWDS Conventions
- Root: `usa-legal-display`
- Metadata list: `usa-summary-list` variant (compact)
- Status: `StatusBadge`
- Link: `usa-link`
- Date: `<time>` with USWDS date formatting

## Test Scenarios (Given/When/Then)

**Scenario: Regulation number and title**
- Given: `regulationNumber="40 CFR Part 60"`, `title="Standards of Performance for New Sources"`
- When: rendered
- Then: regulation number and title visible

**Scenario: Published date with time element**
- Given: `publishedDate="2025-04-01"`
- When: rendered
- Then: `<time datetime="2025-04-01">April 1, 2025</time>` in dt/dd pair

**Scenario: Effective date shown**
- Given: `effectiveDate="2025-07-01"`
- When: rendered
- Then: "Effective date" label + "July 1, 2025"

**Scenario: href makes title a link**
- Given: `href="/regulations/40-cfr-60"`, `regulationNumber="40 CFR Part 60"`
- When: rendered
- Then: regulation number renders as `<a href="/regulations/40-cfr-60">`

**Scenario: Status badge shown**
- Given: `status="proposed"`
- When: rendered
- Then: StatusBadge with "Proposed" visible

**Scenario: Only provided props rendered**
- Given: only `regulationNumber` and `publishedDate` provided
- When: rendered
- Then: only those two pairs in dl; no empty dt/dd pairs

**Scenario: dl structure**
- Given: any LegalRegulationDisplay with data
- When: DOM inspected
- Then: `<dl>` with `<dt>` + `<dd>` pairs

**Scenario: Authority text shown**
- Given: `authority="42 U.S.C. § 7521(a)(1)"`
- When: rendered
- Then: "Authority" label + statutory citation text visible

## Edge Cases
- All props omitted: empty component; console.warn; renders null
- `expirationDate` without `effectiveDate`: shows expiration only; valid
- Very long `authority` text: wraps within dd; no overflow
