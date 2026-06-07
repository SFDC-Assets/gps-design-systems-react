# ServiceListItem

## Overview
A structured card representing an authenticated citizen's active or available government service or benefit. The primary pattern for citizen dashboards showing "Your cases," "Your applications," "Your benefits." Always rendered as a list item inside a `<ul>`. Sources: VA.gov (fully documented component), USAJOBS job card pattern, Netherlands NL `case-card`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | Yes | — | Service/benefit name |
| `titleHref` | `string` | No | — | If provided, title renders as a link |
| `status` | `StatusBadge status string` | No | — | Benefit/application status |
| `details` | `Array<{label: string, value: string \| ReactNode}>` | No | `[]` | Key-value metadata pairs (max 5) |
| `primaryAction` | `{label: string, href?: string, onClick?: () => void}` | No | — | Primary CTA button |
| `secondaryAction` | `{label: string, href?: string, onClick?: () => void}` | No | — | Secondary text link |
| `criticalMessage` | `string` | No | — | Urgent callout message rendered above actions |
| `icon` | `ReactNode` | No | — | Optional benefit category icon |
| `className` | `string` | No | — | Additional CSS classes on the `<li>` element |

## Behavior Specifications

### Rendering
- Renders as `<li>` — must be placed inside `<ul>`
- Layout: optional icon (left) | title + status badge | detail pairs | optional critical message | action buttons
- Title with `titleHref`: `<a>` with chevron-right icon after text
- Detail pairs: `<dl>` with `<dt>` (label, muted) + `<dd>` (value) in a two-column grid, max 5 pairs
- `criticalMessage`: renders in a `usa-alert--error` inline block above action buttons
- Max 3 total interactive elements: `primaryAction` + `secondaryAction` + any link inside `criticalMessage`

### Interactions
- `titleHref` link: navigates to service detail
- `primaryAction`: fires `onClick` or navigates to `href`
- `secondaryAction`: fires `onClick` or navigates to `href`
- No expand/collapse; all content visible at once

### States
- **Default**: title + status + details + actions
- **No status**: title and details without badge
- **Critical**: `criticalMessage` present, rendered in red callout above actions
- **No actions**: content only, no button row

### Accessibility
- `<li>` has no additional role (inherits list item semantics from parent `<ul>`)
- Title link has descriptive text (service name is self-describing)
- `<dl>` pairs: `<dt>` and `<dd>` relationship provides semantic key-value structure
- `criticalMessage`: rendered with `role="alert"` to announce urgently to screen readers
- Icon: `aria-hidden="true"` (decorative)
- Status badge provides screen-reader-only "Status:" prefix (see StatusBadge requirements)
- Action buttons: labels must be unique within the page OR have `aria-describedby` pointing to the service title
- WCAG 2.1 AA: sufficient color contrast on all text; focus ring on all interactive elements

### USWDS Conventions
- Root `<li>`: `usa-service-list__item`
- Card container inside `<li>`: `usa-card__container`
- Title: `usa-service-list__title`
- Detail list: `usa-service-list__details` (custom `<dl>` styling)
- Critical message: `usa-alert usa-alert--error usa-alert--slim`
- Action area: `usa-card__footer`

## Test Scenarios (Given/When/Then)

**Scenario: Basic render without actions**
- Given: `title="Disability Benefits"`, `status="In Review"`, one detail pair
- When: rendered inside `<ul>`
- Then: `<li>` with title, "In Review" status badge, and one detail row visible; no action buttons

**Scenario: Title link renders with chevron**
- Given: `titleHref="/benefits/123"` provided
- When: rendered
- Then: title is an `<a href="/benefits/123">` with chevron-right icon after text

**Scenario: Primary action button**
- Given: `primaryAction={{label: 'View details', href: '/case/1'}}`
- When: rendered
- Then: "View details" button visible; clicking navigates to `/case/1`

**Scenario: Critical message renders with alert role**
- Given: `criticalMessage="Action required: Upload missing document by June 30"`
- When: rendered
- Then: message in red callout above actions; element has `role="alert"`

**Scenario: Max 5 detail pairs**
- Given: `details` array with 6 entries
- When: rendered
- Then: only first 5 detail pairs rendered; 6th is not shown

**Scenario: No status badge when status omitted**
- Given: `status` prop not provided
- When: rendered
- Then: no status badge in DOM

**Scenario: Icon is aria-hidden**
- Given: `icon` prop provided
- When: accessibility tree inspected
- Then: icon element has `aria-hidden="true"`

**Scenario: Action labels include service context**
- Given: `primaryAction={{label:'Check status'}}` and `title="Housing Assistance"`
- When: accessibility tree inspected
- Then: button has accessible name "Check status" — and ideally `aria-describedby` pointing to title element

**Scenario: Renders correctly inside ul**
- Given: `<ul><ServiceListItem ... /></ul>`
- When: rendered
- Then: HTML structure is valid `<ul><li>...</li></ul>` with no intervening block elements

## Edge Cases
- `details` value as `ReactNode` (not plain string): ReactNode renders inside `<dd>` without issues
- `criticalMessage` and `primaryAction` both present: critical message renders above button row, not replacing it
- Empty `details` array: no `<dl>` element in DOM
- `title` with special characters (ampersand, angle brackets): HTML-escaped correctly
