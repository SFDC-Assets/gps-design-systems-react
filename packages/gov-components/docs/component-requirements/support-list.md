# SupportList

## Overview
A curated list of support resources, each with an icon, title, description, and link. Used in "Get help" sections to provide structured access to support channels, documentation, FAQs, and contact options. Sources: NSW Design System `support-list`. Applicable to all 11 gov IDO sites, typically placed at the bottom of service pages or as a help sidebar.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `items` | `SupportItem[]` | Yes | — | Support resource items |
| `heading` | `string` | No | `'Get help'` | Section heading |
| `headingLevel` | `2 \| 3` | No | `3` | Heading element level |
| `layout` | `'list' \| 'grid'` | No | `'list'` | Vertical list or responsive grid |
| `className` | `string` | No | — | Additional CSS classes |

### SupportItem type
```ts
{
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  external?: boolean;     // Opens in new tab; adds "(opens in new tab)" notice
}
```

## Behavior Specifications

### Rendering
- Section heading + list/grid of support items
- Each item: icon + title (as link) + description text
- `external={true}`: link opens in new tab with `target="_blank" rel="noopener noreferrer"`
- `layout="grid"`: responsive 2-column or 3-column grid on wider viewports

### Inputs
- `items`: static list; component does not filter or sort

### Events
- Link click: standard navigation; no custom events

### Validation
- `items` empty: renders heading but no list; consider consumer responsibility to hide entirely
- `icon` missing: item renders without icon slot; layout adjusts

### Accessibility
- Root: `<section aria-labelledby="support-heading">`
- Heading: `id="support-heading"` referenced by `aria-labelledby`
- List: `<ul>` with `<li>` per item
- Item link: `<a href="...">` — title is the link text; descriptive on its own
- External link: `aria-label="{title} (opens in a new tab)"` or adjacent sr-only text
- Icon: `aria-hidden="true"` (decorative)
- WCAG 2.4.4: link text (title) is descriptive without the description

### USWDS Conventions
- Root: `usa-support-list`
- List: `usa-card-group` or `usa-list`
- Item: `usa-support-list__item`
- Icon: `usa-support-list__icon usa-icon` (`aria-hidden="true"`)
- Title: `usa-support-list__title usa-link`
- Description: `usa-support-list__description`

## Test Scenarios (Given/When/Then)

**Scenario: List renders with items**
- Given: 3 support items with icon, title, description, href
- When: rendered
- Then: 3 `<li>` elements; each with title link and description

**Scenario: External item opens new tab**
- Given: item with `external={true}`
- When: rendered
- Then: link has `target="_blank"` and accessible name includes "(opens in a new tab)"

**Scenario: Icon is aria-hidden**
- Given: any SupportList item with icon
- When: accessibility tree inspected
- Then: icon `aria-hidden="true"`

**Scenario: Heading renders**
- Given: `heading="Need help?"`, `headingLevel={2}`
- When: rendered
- Then: `<h2>Need help?</h2>` visible

**Scenario: Grid layout**
- Given: `layout="grid"`
- When: rendered
- Then: items in responsive grid; `usa-card-group` or equivalent grid CSS

**Scenario: Empty items — no list**
- Given: `items=[]`
- When: rendered
- Then: heading rendered; no `<ul>` or empty list

**Scenario: Section landmark**
- Given: any SupportList
- When: accessibility tree inspected
- Then: `<section>` with `aria-labelledby` pointing to heading

## Edge Cases
- Very long `description`: wraps within item; does not overflow container
- Icon as SVG with a title: SVG `<title>` should be removed or set to empty — icon is decorative
- `href` is a `tel:` or `mailto:` link: valid; renders as-is
