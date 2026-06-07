# InteractiveMap

## Overview
A map component for displaying geographic data with clickable regions, data layers, and optional user location features. Built on Leaflet.js. Used for service location finders, emergency response area maps, permit jurisdiction maps, and provider directory maps. Sources: Argentina Poncho `poncho-map` (choropleth), CA DMV (office locator map). Replaces the `ps2BaseMap` LWC from the GOV_IDO_AI_TEST org. Applicable to Emergency Response Management, Service Provider Portal, and GPS ERM sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `center` | `[number, number]` | No | `[38.9, -77.0]` | Initial map center [lat, lng] |
| `zoom` | `number` | No | `10` | Initial zoom level |
| `markers` | `MapMarker[]` | No | `[]` | Point markers to display |
| `regions` | `MapRegion[]` | No | `[]` | Polygon regions (choropleth) |
| `onMarkerClick` | `(marker: MapMarker) => void` | No | — | Called when marker clicked |
| `onRegionClick` | `(region: MapRegion) => void` | No | — | Called when region clicked |
| `showSearch` | `boolean` | No | `false` | Show address search input above map |
| `onSearch` | `(query: string) => void` | No | — | Called when address searched |
| `showUserLocation` | `boolean` | No | `false` | Show "Use my location" button |
| `height` | `string` | No | `'400px'` | Map container height |
| `className` | `string` | No | — | Additional CSS classes |

### MapMarker type
```ts
{
  id: string;
  lat: number;
  lng: number;
  label: string;
  description?: string;
  popupContent?: ReactNode;
  icon?: 'default' | 'service' | 'office' | 'alert';
}
```

### MapRegion type
```ts
{
  id: string;
  label: string;
  coordinates: [number, number][];     // GeoJSON-style polygon
  fillColor?: string;
  fillOpacity?: number;
  description?: string;
}
```

## Behavior Specifications

### Rendering
- Leaflet.js map tile layer (OpenStreetMap default)
- Marker pins at each `markers` coordinate
- Polygon fills for each `regions` entry
- Optional address search bar above map (`showSearch={true}`)
- Optional "Use my location" button (`showUserLocation={true}`)
- Each marker: click opens popup with `label` and `popupContent`
- Each region: click fires `onRegionClick`

### Inputs
- Address search input: user types address, presses Enter → `onSearch(query)` fires
- "Use my location": requests browser geolocation → passes coords to `onSearch` or pans map

### Events
- **`onMarkerClick`** `(marker)`: fires when marker or its popup is activated
- **`onRegionClick`** `(region)`: fires when polygon region is clicked
- **`onSearch`** `(query: string)`: fires on address search submission

### Expected Reactions
- Click marker → popup opens with `label` and `popupContent`; `onMarkerClick` fired
- Click region → `onRegionClick` fired; region may highlight
- Search submitted → `onSearch(query)` called; consumer handles geocoding and map pan
- "Use my location" → browser prompts for permission; on grant, calls `onSearch` with coords or pans map

### Validation
- `center` must be valid lat/lng: lat -90 to 90; lng -180 to 180; invalid values log console.warn and use defaults
- `markers` with duplicate ids: all rendered; id uniqueness is consumer's responsibility

### Accessibility
- Map container: `<div role="application" aria-label="Interactive map">` — map interactions are custom
- Keyboard: arrow keys pan map; `+`/`-` zoom
- All markers must have accessible alternatives: a text-based list of locations below the map (or in a separate panel) for users who cannot use the map
- "Use my location" button: `<button type="button">` with clear label
- Popups: accessible — popup content reads naturally when keyboard-activated
- WCAG 1.1.1: map is not the sole means of conveying information — text list required alongside
- Map tiles: attribution text must be visible per Leaflet/OSM license

### USWDS Conventions
- Container: `usa-interactive-map`
- Search bar: uses `CompoundSearch` single-field variant
- Location button: `usa-button--outline usa-button--icon`
- Marker popups: `usa-card--compact`
- Height: configurable; min-height 200px

## Test Scenarios (Given/When/Then)

**Scenario: Map renders with markers**
- Given: 3 markers with valid coordinates
- When: rendered
- Then: map container visible; 3 marker elements in Leaflet layer

**Scenario: Marker click fires onMarkerClick**
- Given: `onMarkerClick` spy; marker at valid coordinate
- When: user clicks marker
- Then: `onMarkerClick(marker)` called

**Scenario: Popup opens on marker click**
- Given: marker with `label="DMV Office"` and `popupContent`
- When: marker clicked
- Then: popup visible with label and content

**Scenario: Region click fires onRegionClick**
- Given: region polygon; `onRegionClick` spy
- When: user clicks region
- Then: `onRegionClick(region)` called

**Scenario: Search fires onSearch**
- Given: `showSearch={true}`, `onSearch` spy; user types "1600 Pennsylvania Ave" and presses Enter
- When: search submitted
- Then: `onSearch("1600 Pennsylvania Ave")` called

**Scenario: "Use my location" shown**
- Given: `showUserLocation={true}`
- When: rendered
- Then: "Use my location" button visible above or on map

**Scenario: role="application" on map**
- Given: any InteractiveMap
- When: accessibility tree inspected
- Then: map container has `role="application"` and `aria-label="Interactive map"`

**Scenario: Text list alternative exists**
- Given: markers with labels provided
- When: rendered
- Then: visually-hidden or visible list of location names present for screen readers

## Edge Cases
- `showUserLocation={true}` + user denies geolocation: show "Location access denied" message; no crash
- Empty `markers` + empty `regions`: renders empty map at center/zoom; valid state
- Very many markers (> 500): consider clustering (Leaflet.markercluster); document performance note
- Map on server-side render: Leaflet requires browser DOM; must be lazily imported with `dynamic(() => import(...), {ssr:false})` in Next.js
