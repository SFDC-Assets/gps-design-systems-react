# DataCharts

## Overview
Accessible data visualization wrappers for common chart types (bar, line, pie/donut) used in government performance dashboards and transparency pages. Wraps a charting library (Recharts or Chart.js) with USWDS design tokens and required accessibility patterns — accessible table fallback, color-blind safe palettes, and reduced-motion support. Sources: Argentina Poncho `poncho-charts`. Applicable to dashboards in the LPI, Grantmaking, and Emergency Response Management sites.

## Props API

Three named exports: `BarChart`, `LineChart`, `PieChart`.

### Shared props (all chart types)
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | Yes | — | Chart title (visible heading + aria-label) |
| `data` | `ChartDataset[]` | Yes | — | Data series |
| `xAxisLabel` | `string` | No | — | X-axis label |
| `yAxisLabel` | `string` | No | — | Y-axis label |
| `showLegend` | `boolean` | No | `true` | Show series legend |
| `showTable` | `boolean` | No | `true` | Show accessible data table below chart |
| `height` | `number` | No | `300` | Chart height in px |
| `loading` | `boolean` | No | `false` | Show skeleton |
| `className` | `string` | No | — | Additional CSS classes |

### ChartDataset type
```ts
{
  label: string;
  data: Array<{ x: string | number; y: number }>;
  color?: string;                // Defaults to USWDS palette token
}
```

## Behavior Specifications

### Rendering
- `<figure>` container with `<figcaption>` heading
- SVG/Canvas chart (via Recharts) above an optional accessible `<table>`
- `showTable={true}` (default): renders a visually-hidden-by-default but keyboard-accessible data table with the same data as the chart
- A "Show data table" button toggles table visibility
- Color palette: USWDS design tokens; color-blind safe (never relies on red/green alone)

### Inputs
- `data`: array of series; each series has label and x/y point array

### Events
- **`onDataPointClick`** `(series: string, x: string | number, y: number) => void` (optional): fires when a data point is clicked
- No other custom events

### Expected Reactions
- `loading={true}`: skeleton chart placeholder
- Click "Show data table": table expands; button text becomes "Hide data table"
- Click data point: `onDataPointClick` fires

### Validation
- Empty `data` array: renders empty chart with "No data available" message
- `data` series with empty points array: series not rendered; console.warn

### Accessibility
- Root `<figure>` with `<figcaption>` = title
- Chart SVG: `role="img"` with `aria-label="{title}"`; SVG `<title>` element also present
- Data table: `<table>` with `<caption>` = title; column headers = series labels; row headers = x-axis values
- "Show data table" button: `aria-expanded` reflecting table state; `aria-controls` pointing to table id
- Tooltip on hover: also accessible on keyboard focus (data point tab-focusable)
- `prefers-reduced-motion`: disable chart entry animations
- WCAG 1.4.1: color alone not used to distinguish data series — also uses line styles (dashed/solid) and/or point shapes
- WCAG 1.1.1: accessible table provides text alternative to the chart

### USWDS Conventions
- Root: `usa-data-chart`
- Title: `usa-data-chart__title`
- Chart area: `usa-data-chart__chart`
- Table toggle: `usa-button--unstyled usa-data-chart__table-toggle`
- Table: `usa-table usa-data-chart__table`

## Test Scenarios (Given/When/Then)

**Scenario: BarChart renders**
- Given: `<BarChart title="Applications by month" data={[{label:'2025', data:[{x:'Jan',y:45},{x:'Feb',y:67}]}]} />`
- When: rendered
- Then: chart visible; "Applications by month" heading shown

**Scenario: Accessible table present**
- Given: `showTable={true}` (default)
- When: rendered
- Then: "Show data table" button visible; table present (hidden or visible)

**Scenario: Show/hide table toggle**
- Given: table hidden by default
- When: user clicks "Show data table"
- Then: table becomes visible; button text changes to "Hide data table"

**Scenario: SVG has role=img and aria-label**
- Given: any chart
- When: accessibility tree inspected
- Then: SVG element has `role="img"` and `aria-label` matching chart title

**Scenario: Empty data shows message**
- Given: `data=[]`
- When: rendered
- Then: "No data available" message in chart area

**Scenario: Loading skeleton**
- Given: `loading={true}`
- When: rendered
- Then: skeleton chart placeholder; no real data rendered

**Scenario: Reduced motion disables animation**
- Given: `prefers-reduced-motion: reduce` active
- When: chart renders
- Then: no entry animation; chart appears immediately at final state

**Scenario: onDataPointClick fires**
- Given: `onDataPointClick` spy; BarChart
- When: user clicks a bar
- Then: `onDataPointClick(series, x, y)` called

## Edge Cases
- Single data point: chart renders; not a useful visualization but no crash
- Very many data points (> 1000): chart still renders; may be slow — document performance note; recommend sampling
- PieChart with >8 slices: consider grouping "Other" category; too many colors fail accessibility
