# TrendingServices

## Overview
A dynamically ranked list of popular services surfaced by usage or editorial curation. Different from a standard link list — provides visual rank indicators and a loading skeleton state for data-driven content. Sources: Utah.gov "Trending" pattern, CA DMV popular services section. Used on portal homepages across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `items` | `TrendingItem[]` | Yes | — | Ranked service items |
| `heading` | `string` | No | `'Trending'` | Section heading |
| `headingLevel` | `2 \| 3` | No | `2` | Heading element level |
| `showRanks` | `boolean` | No | `false` | Show numeric rank badges (1, 2, 3...) |
| `maxItems` | `number` | No | `8` | Maximum items to display |
| `loading` | `boolean` | No | `false` | Show skeleton loading state |
| `className` | `string` | No | — | Additional CSS classes |

### TrendingItem type
```ts
{
  label: string;
  href: string;
  rank?: number;
  description?: string;
}
```

## Behavior Specifications

### Rendering
- Section heading + ordered list of service links
- Each item: optional rank badge + service name link + optional description
- Truncated to `maxItems`; remaining items not rendered
- `loading={true}`: renders `maxItems` skeleton placeholder rows (animated shimmer)
- `showRanks={true}`: displays rank badge (1-indexed, sequential) to left of link

### Inputs
- `items` sorted by consumer (component does not re-sort)
- `maxItems` applied by slicing the `items` array

### Events
- Individual link click: standard `<a>` navigation
- No custom events

### Expected Reactions
- `loading={true}` → skeletons shown; `loading={false}` → real items shown
- Item count > `maxItems` → excess items silently hidden

### Validation
- `items` empty array + `loading={false}`: renders heading but no list; no empty `<ul>`
- `href` empty string: link still renders but goes nowhere; log console.warn

### Accessibility
- Root: `<section aria-labelledby="trending-heading">`
- Heading: `id="trending-heading"` referenced by `aria-labelledby`
- List: `<ol>` (ordered — rank/trending order is meaningful)
- Loading state: `aria-busy="true"` on list; skeleton items have `aria-hidden="true"` (not readable)
- Rank badge: `<span class="usa-sr-only">Rank {n}: </span>` before link text — so screen reader reads "Rank 1: Renew your license"
- WCAG 2.4.4: each link text descriptive on its own

### USWDS Conventions
- Root: `usa-trending-services`
- List: `usa-trending-services__list`
- Item: `usa-trending-services__item`
- Rank badge: `usa-trending-services__rank usa-tag`
- Skeleton: `usa-trending-services__skeleton`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: 5 items with labels and hrefs
- When: rendered
- Then: `<ol>` with 5 `<li>` elements; each containing a link

**Scenario: maxItems truncates**
- Given: 10 items; `maxItems={5}`
- When: rendered
- Then: only first 5 items rendered

**Scenario: Rank badges shown**
- Given: `showRanks={true}`; 3 items
- When: rendered
- Then: "1", "2", "3" rank badges visible; sr-only "Rank 1: " prefix before first link

**Scenario: Loading skeleton**
- Given: `loading={true}`, `maxItems={5}`
- When: rendered
- Then: 5 skeleton placeholder rows with shimmer animation; `aria-busy="true"`

**Scenario: Loading false shows real items**
- Given: loading transitions from true to false; items provided
- When: props updated
- Then: skeleton replaced by real item links

**Scenario: Ordered list structure**
- Given: any TrendingServices
- When: DOM inspected
- Then: `<ol>` used (order is meaningful)

**Scenario: Empty items array**
- Given: `items=[]`, `loading={false}`
- When: rendered
- Then: heading rendered; no `<ol>` or empty list

**Scenario: Description rendered**
- Given: item with `description="Renew in under 5 minutes"`
- When: rendered
- Then: description text visible below link

## Edge Cases
- `items` array has fewer items than `maxItems`: all items shown; no padding with empties
- `rank` property provided on items: display `rank` value if `showRanks` and rank exists; otherwise use position index + 1
- `heading` empty string: heading element not rendered; no empty `<h2>`
