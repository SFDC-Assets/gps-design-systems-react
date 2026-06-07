# StatTile

## Overview
A display-only component for showing a single prominent numeric or text metric with a descriptive label and optional trend indicator. Used on dashboards, home pages, and performance transparency pages to surface key service metrics (e.g. "69.8 days — Average days to complete claims"). Sources: VA.gov "Average days" component, USAJOBS job count displays, Argentina Poncho `Destacados`. Replaces the `keyMetric` and `keyMetrics` LWC components in the GOV_IDO_AI_TEST org.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `value` | `string \| number` | Yes | — | The prominent metric value (e.g. `"69.8"`, `"1,247"`, `"94%"`) |
| `label` | `string` | Yes | — | Descriptive sub-label (e.g. "Average days to complete claims") |
| `context` | `string` | No | — | Supplementary context line (e.g. "As of June 2025") |
| `trend` | `'up' \| 'down' \| 'neutral'` | No | — | Direction indicator |
| `trendValue` | `string` | No | — | Trend magnitude text (e.g. "+3.2 days") |
| `trendLabel` | `string` | No | — | Screen-reader text for trend (e.g. "increased by 3.2 days") |
| `trendPositive` | `boolean` | No | — | Whether the trend direction is good (up=green) or bad (up=red); if omitted, trend is neutral gray |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Controls value font size |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Large `value` text (display font size: sm=2rem, md=3rem, lg=4rem)
- `label` below value in body text size
- Optional `context` below label in muted small text
- Optional trend indicator: directional arrow icon + `trendValue` text, colored per `trendPositive`
- No link, no interactive elements — purely display
- Renders as a `<div>` with appropriate ARIA structure

### Interactions
- None — this is a read-only display component

### States
- **Default**: value + label
- **With trend up / positive**: green upward arrow + trendValue
- **With trend up / negative** (e.g. claims taking longer): red upward arrow
- **With trend down / positive** (e.g. wait time decreasing): green downward arrow
- **With context**: muted third line below label
- **Loading**: consumer wraps in Spinner; no internal loading state

### Accessibility
- Root: `<div>` — not a landmark; not interactive
- `value` and `label` together form a meaningful unit: rendered in a `<dl>` (`<dt>` = label, `<dd>` = value) OR a `<figure>` (`<figcaption>` = label)
- Trend arrow icon: `aria-hidden="true"` on icon; `trendLabel` rendered as `<span class="usa-sr-only">` for screen reader announcement
- `context` text in `<p>` with muted styling
- Sufficient color contrast on all text including muted context
- Do not use color alone to convey trend direction — icon + text required

### USWDS Conventions
- Root: `usa-stat-tile`
- Value: `usa-stat-tile__value` (large display text)
- Label: `usa-stat-tile__label`
- Context: `usa-stat-tile__context` (muted, small)
- Trend: `usa-stat-tile__trend`, `usa-stat-tile__trend--up`, `usa-stat-tile__trend--down`
- Positive trend: `color: $theme-color-success`; negative: `color: $theme-color-error`
- Typically rendered in a `usa-card__container` or within a grid for `StatTileGroup`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `value="69.8"`, `label="Average days to complete claims"`
- When: rendered
- Then: "69.8" in large text; "Average days to complete claims" below it

**Scenario: Context line renders**
- Given: `context="As of June 2025"` provided
- When: rendered
- Then: muted "As of June 2025" text below label

**Scenario: Trend up positive (green)**
- Given: `trend="up"`, `trendValue="+5%"`, `trendPositive={true}`
- When: rendered
- Then: upward arrow icon + "+5%" in green color

**Scenario: Trend up negative (red)**
- Given: `trend="up"`, `trendValue="+3.2 days"`, `trendPositive={false}`
- When: rendered
- Then: upward arrow + "+3.2 days" in red (this is bad — taking longer)

**Scenario: Trend arrow is aria-hidden, trendLabel announced**
- Given: `trend="down"`, `trendLabel="decreased by 5 days"`
- When: accessibility tree inspected
- Then: arrow icon has `aria-hidden="true"`; "decreased by 5 days" in a screen-reader-only span

**Scenario: No trend — no arrow rendered**
- Given: `trend` prop not provided
- When: rendered
- Then: no arrow icon or trend text in DOM

**Scenario: Size prop changes value font size**
- Given: `size="lg"`
- When: rendered
- Then: `usa-stat-tile__value` has large display size class

**Scenario: No interactive elements**
- Given: any StatTile
- When: tab key pressed while component is on screen
- Then: no element within StatTile receives focus (purely display)

## Edge Cases
- `value` as a number: formatted with `toLocaleString()` for locale-appropriate thousands separators
- Very long `label` (> 80 chars): wraps gracefully; does not overflow container
- `trendValue` without `trend` prop: trendValue text still renders (no icon) — or omit if trend is not set (document behavior)
- Multiple StatTiles in a grid: each is independent; no shared state
