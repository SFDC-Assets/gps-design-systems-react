# UtilityList

## Overview
A compact horizontal row of utility navigation links typically placed in the site footer — copyright notice, privacy policy, accessibility statement, site map, Freedom of Information, contact, and similar compliance links. Standardizes the footer utility bar that every government site requires. Sources: NSW Design System `utility-list`. Used in the `Footer` component composition across all 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `links` | `UtilityLink[]` | Yes | — | Utility navigation links |
| `copyright` | `string` | No | — | Copyright text (e.g. "© 2025 Department of Justice") |
| `className` | `string` | No | — | Additional CSS classes |

### UtilityLink type
```ts
{
  label: string;
  href: string;
  external?: boolean;     // Opens in new tab
}
```

## Behavior Specifications

### Rendering
- Optional copyright text + horizontal pipe-separated or spaced link list
- On mobile: links stack vertically (flex-wrap)
- Small/muted styling appropriate for footer context
- `external={true}`: adds `target="_blank" rel="noopener noreferrer"` + sr-only new-tab notice

### Inputs
- `links`: static list; consumer determines order (copyright/privacy/accessibility order is conventional)
- `copyright`: plain text; no markup

### Events
- Link click: standard navigation
- No custom events

### Validation
- `links` empty: renders copyright only (if provided); no empty `<ul>`
- `href` empty string: link still renders; log console.warn

### Accessibility
- Root: `<nav aria-label="Utility navigation">` containing `<ul>`
- Each link: `<li><a>` — standard link semantics
- Copyright text: `<p>` outside the `<nav>` (not navigation)
- External links: `aria-label` includes "(opens in a new tab)"
- WCAG 2.4.1: navigation landmark provided; skip-nav can bypass it

### USWDS Conventions
- Root nav: `usa-footer__utility-nav`
- List: `usa-footer__utility-links`
- Copyright: `usa-footer__copyright`
- Link: `usa-link`
- Separator: CSS `::after` pseudo-element on `<li>` for pipe separators

## Test Scenarios (Given/When/Then)

**Scenario: Links render**
- Given: 3 links (Privacy, Accessibility, Contact)
- When: rendered
- Then: 3 links in `<ul>` inside `<nav>`

**Scenario: Copyright renders outside nav**
- Given: `copyright="© 2025 United States Government"`
- When: rendered
- Then: copyright text in `<p>` element; NOT inside the `<nav>`

**Scenario: External link opens new tab**
- Given: link with `external={true}`
- When: rendered
- Then: `target="_blank"`; sr-only "(opens in a new tab)" in accessible name

**Scenario: nav landmark**
- Given: any UtilityList
- When: accessibility tree inspected
- Then: `<nav aria-label="Utility navigation">` present

**Scenario: Empty links — no nav**
- Given: `links=[]`
- When: rendered
- Then: no `<nav>` or empty `<ul>`; only copyright if provided

**Scenario: Mobile stacking**
- Given: viewport below mobile breakpoint
- When: rendered
- Then: links stack vertically (flex-wrap or flex-column)

## Edge Cases
- Very many links (> 10): horizontal row overflows on desktop; consider splitting into two rows or using mobile-stacked layout regardless
- `copyright` with special characters (©, ®): plain text rendered correctly
