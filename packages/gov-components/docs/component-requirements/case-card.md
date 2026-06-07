# CaseCard

## Overview
A structured card for displaying government case management information — case number, type, status, parties, and key dates — with navigation to the full case detail. The government-domain equivalent of a generic `Card`. Sources: Netherlands NL Design System `case-card`. Applicable to the Justice Portal, Service Provider Portal, Emergency Response Management, and Constituent Self-Service sites where citizens track their cases.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `caseNumber` | `string` | Yes | — | Case/record identifier |
| `caseType` | `string` | Yes | — | Type of case (e.g. "Permit Application", "Benefit Claim") |
| `status` | `GovStatus` (StatusBadge vocab) | Yes | — | Current case status |
| `submittedDate` | `Date \| string` | Yes | — | Date case was submitted |
| `lastUpdatedDate` | `Date \| string` | No | — | Date of last update |
| `parties` | `Array<{role: string, name: string}>` | No | — | Involved parties (e.g. applicant, agent, reviewer) |
| `href` | `string` | No | — | Link to case detail page |
| `actions` | `Array<{label: string, href?: string, onClick?: () => void}>` | No | — | Max 2 actions (e.g. "Upload document", "View decision") |
| `className` | `string` | No | — | Additional CSS classes on card |

## Behavior Specifications

### Rendering
- Card with: case number (prominent, top) + status badge + case type label + key dates + optional parties + optional actions
- Case number: visually prominent (display or large body text); linked to detail page if `href` provided
- Key dates: `<dl>` with "Submitted: [date]" and optionally "Last updated: [date]"
- Parties: `<dl>` with role + name pairs
- Actions: small action buttons/links at card bottom
- Card surface is NOT a single full-card link (unlike Tile) — only case number is linked

### Interactions
- Case number link: navigates to `href`
- Actions: navigate or fire callbacks

### States
- **Default**: all provided data displayed
- **No actions**: no action row at bottom
- **No parties**: parties section omitted

### Accessibility
- Card: `<article>` (self-contained, meaningful unit) or `<div>` depending on context
- Case number heading: `<h3>` (inside a list of cards) or appropriate level — linked when `href` provided
- Status badge: `StatusBadge` component (includes "Status:" sr-only prefix)
- Dates: `<dl>` with `<dt>`/`<dd>` pairs; `<time>` elements with `datetime` attributes
- Parties: `<dl>` with `<dt>` = role, `<dd>` = name
- Actions: accessible labels that include case number for context (e.g. `aria-describedby` pointing to case number)
- WCAG 2.4.6: case number, type, and status together provide sufficient context without reading entire card

### USWDS Conventions
- Root: `usa-card usa-card--case`
- Header: `usa-card__header`
- Case number: `usa-card__heading`
- Body: `usa-card__body`
- Metadata dl: `usa-case-card__meta`
- Footer: `usa-card__footer`

## Test Scenarios (Given/When/Then)

**Scenario: Case number is prominent and linked**
- Given: `caseNumber="CASE-2025-00456"`, `href="/cases/456"`
- When: rendered
- Then: "CASE-2025-00456" visible prominently; link to "/cases/456"

**Scenario: Status badge shown**
- Given: `status="In Review"`
- When: rendered
- Then: StatusBadge with "In Review" visible; announces "Status: In Review"

**Scenario: Submitted date with time element**
- Given: `submittedDate="2025-05-15"`
- When: rendered
- Then: `<time datetime="2025-05-15">May 15, 2025</time>` present

**Scenario: Last updated shown when provided**
- Given: `lastUpdatedDate="2025-06-01"`
- When: rendered
- Then: "Last updated: June 1, 2025" visible

**Scenario: No last updated — section omitted**
- Given: `lastUpdatedDate` not provided
- When: rendered
- Then: only submitted date shown; no "Last updated" entry

**Scenario: Parties shown**
- Given: `parties=[{role:'Applicant', name:'Jane Smith'}, {role:'Case worker', name:'Bob Jones'}]`
- When: rendered
- Then: both party rows visible with role and name

**Scenario: Actions render at bottom**
- Given: `actions=[{label:'Upload document', href:'/upload'}]`
- When: rendered
- Then: "Upload document" link at card bottom

**Scenario: Max 2 actions enforced**
- Given: `actions` with 3 entries
- When: rendered
- Then: only first 2 actions shown; 3rd omitted; log console.warn

## Edge Cases
- `caseNumber` very long: wraps within card header; does not overflow
- No `href` and no `actions`: read-only card; no interactive elements; entire card is display-only
- `parties` empty array: no parties section rendered
