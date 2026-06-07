# ResponsiveMedia

## Overview
An aspect-ratio preserving wrapper for embedded video iframes and `<video>` elements. Prevents layout shift by maintaining the correct proportions at any container width. Sources: Australia GOLD `responsive-media`, Argentina Poncho `responsive-embed`. Used internally by `VideoEmbed` and `YouTubeEmbed` and available for direct use.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `ratio` | `'16x9' \| '4x3' \| '1x1' \| '3x2' \| '9x16'` | No | `'16x9'` | Aspect ratio to maintain |
| `children` | `ReactNode` | Yes | — | The `<iframe>`, `<video>`, or other media element |
| `className` | `string` | No | — | Additional CSS classes on wrapper |

## Behavior Specifications

### Rendering
- `<div>` wrapper with `aspect-ratio` CSS property set to the chosen ratio
- Child element stretched to fill wrapper 100% via `position: absolute; inset: 0; width: 100%; height: 100%`
- Wrapper is `position: relative; overflow: hidden`

### Inputs
- `ratio`: determines the CSS `aspect-ratio` value (e.g. `16x9` → `aspect-ratio: 16/9`)
- `children`: should be a single media element

### Events
- None — layout component only

### Validation
- `children` should be a single element; multiple children render but may behave unexpectedly — log console.warn in dev

### Accessibility
- No additional ARIA; child element is responsible for its own accessibility
- `overflow: hidden` on wrapper prevents child from expanding beyond bounds

### USWDS Conventions
- Root: `usa-responsive-media`
- Ratio modifiers: `usa-responsive-media--16x9`, `usa-responsive-media--4x3`, etc.
- Uses CSS `aspect-ratio` property (supported in all modern browsers); no padding-bottom hack needed

## Test Scenarios (Given/When/Then)

**Scenario: 16x9 ratio wraps iframe**
- Given: `<ResponsiveMedia><iframe src="..." /></ResponsiveMedia>`
- When: rendered
- Then: wrapper has `aspect-ratio: 16/9`; iframe fills wrapper 100%

**Scenario: 4x3 ratio applied**
- Given: `ratio="4x3"`
- When: rendered
- Then: wrapper has `aspect-ratio: 4/3`

**Scenario: Child fills wrapper**
- Given: any ResponsiveMedia
- When: rendered
- Then: child element has `width: 100%; height: 100%; position: absolute`

**Scenario: No overflow**
- Given: any ResponsiveMedia
- When: rendered
- Then: wrapper has `overflow: hidden`; child cannot expand beyond bounds

**Scenario: Responsive at any container width**
- Given: wrapper inside a 300px column
- When: rendered
- Then: maintains correct ratio at 300px wide without distortion

**Scenario: 1x1 ratio**
- Given: `ratio="1x1"`
- When: rendered
- Then: wrapper is square at any width

## Edge Cases
- `children` is null/undefined: renders empty wrapper; no crash
- Container width is 0: wrapper collapses to 0×0; child is hidden (expected behavior)
