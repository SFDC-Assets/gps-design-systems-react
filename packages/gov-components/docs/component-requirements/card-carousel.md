# CardCarousel

## Overview
A horizontally scrolling carousel for displaying a row of Card components with previous/next navigation controls and touch/swipe support. Used for featured content rows on homepages — promoted services, news highlights, or event announcements. Sources: NSW Design System `card-carousel`. Applicable to Access Benefits, Grantmaking, and Emergency Response Management homepage sections.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | Card components to display |
| `heading` | `string` | No | — | Section heading above carousel |
| `headingLevel` | `2 \| 3` | No | `2` | Heading element level |
| `visibleCount` | `number` | No | `3` | Cards visible simultaneously on desktop |
| `gap` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Gap between cards |
| `showControls` | `boolean` | No | `true` | Show prev/next arrow buttons |
| `loop` | `boolean` | No | `false` | Wrap around from last to first |
| `autoPlay` | `boolean` | No | `false` | Auto-advance slides |
| `autoPlayInterval` | `number` | No | `5000` | Auto-advance interval in ms |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Scrollable container (CSS scroll-snap) + optional prev/next buttons + optional dots indicator
- Desktop: `visibleCount` cards visible; tablet: 2; mobile: 1
- Prev/next buttons: left/right arrows; disabled at boundaries when `loop={false}`
- `autoPlay={false}` by default — never autoplay unless explicitly enabled (WCAG 2.2.2)

### Inputs
- `children`: Card components; any number
- `autoPlay={true}` + `autoPlayInterval`: auto-advances every N ms; pauses on hover or focus

### Events
- **`onSlideChange`** `(currentIndex: number) => void` (optional): fires when active slide changes

### Expected Reactions
- Click next: scroll to next card; `onSlideChange` fires
- Click prev: scroll to previous card
- At last card + `loop={false}`: next button disabled; no scroll
- At last card + `loop={true}`: next wraps to first
- Swipe left: advance; swipe right: go back
- Arrow key left/right (when focused within carousel): advance/go back
- `autoPlay={true}` + mouse hover: auto-advance pauses; resumes on leave

### Validation
- `visibleCount` > number of children: shows all children; no carousel needed — render as static row
- `autoPlay={true}` alone is sufficient; `autoPlayInterval` optional

### Accessibility
- Root: `<section aria-label="Featured content"` if heading provided; `aria-roledescription="carousel"` on scroll container
- Each slide: `role="group"` + `aria-roledescription="slide"` + `aria-label="Slide {n} of {total}"`
- Prev/next: `<button>` with `aria-label="Previous slide"` / `aria-label="Next slide"`; `aria-disabled="true"` at boundaries
- Auto-play: `<button aria-label="Pause auto-play">` visible when `autoPlay={true}`; pauses on activation
- Keyboard: arrow keys navigate slides when carousel has focus; Tab exits to next element
- WCAG 2.2.2: auto-advancing content must be pausable, stoppable, or hideable
- WCAG 2.1.1: all carousel functionality operable via keyboard
- `prefers-reduced-motion`: disable auto-play and slide animations

### USWDS Conventions
- Root: `usa-carousel`
- Scroll container: `usa-carousel__track`
- Slide: `usa-carousel__slide`
- Controls: `usa-carousel__controls`
- Prev: `usa-carousel__prev usa-button--unstyled`
- Next: `usa-carousel__next usa-button--unstyled`

## Test Scenarios (Given/When/Then)

**Scenario: Cards render**
- Given: 5 Card children; `visibleCount={3}`
- When: rendered
- Then: scroll track with 5 cards; 3 visible at once on desktop

**Scenario: Next button advances**
- Given: at slide 1; `onSlideChange` spy
- When: next button clicked
- Then: scroll advances; `onSlideChange(1)` called (0-indexed)

**Scenario: Prev disabled at start**
- Given: `loop={false}`; at first slide
- When: rendered
- Then: prev button `aria-disabled="true"` (or `disabled`)

**Scenario: Next disabled at end**
- Given: `loop={false}`; at last slide
- When: rendered
- Then: next button `aria-disabled="true"`

**Scenario: Loop wraps from last to first**
- Given: `loop={true}`; at last slide; next clicked
- When: click
- Then: scroll wraps to first card

**Scenario: Auto-play pauses on hover**
- Given: `autoPlay={true}`
- When: user hovers over carousel
- Then: auto-advance paused; restarts on mouse leave

**Scenario: Keyboard arrow navigation**
- Given: focus inside carousel
- When: right arrow pressed
- Then: next slide shown

**Scenario: Slide role and label**
- Given: 3 cards in carousel
- When: accessibility tree inspected
- Then: each slide has `role="group"`, `aria-roledescription="slide"`, `aria-label="Slide N of 3"`

**Scenario: prefers-reduced-motion disables auto-play**
- Given: `autoPlay={true}`; `prefers-reduced-motion: reduce`
- When: rendered
- Then: auto-play does not start; slides static

**Scenario: Too few cards — static row**
- Given: 2 children; `visibleCount={3}`
- When: rendered
- Then: both cards shown statically; no carousel controls needed

## Edge Cases
- Single child: no controls; no auto-play; renders as static single card
- `children` of unequal heights: carousel track height = tallest card; shorter cards do not stretch
- Touch swipe: `touchstart`/`touchmove`/`touchend` implemented; threshold ~50px to trigger slide change
