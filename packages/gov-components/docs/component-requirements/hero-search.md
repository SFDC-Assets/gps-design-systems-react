# HeroSearch

## Overview
A hero section where search is the primary interaction — a large, visually prominent search input with submit button is the dominant element, typically with a background image or color fill and a headline. Common on portal homepages where the user's primary goal is finding a service, location, or record. Sources: NSW Design System `hero-search` component. Directly applicable to Constituent Self-Service, LPI, and Service Provider Portal homepages.

> **Composition note:** `HeroSearch` is a **page-section layout component** that composes `CompoundSearch` internally for its search form logic. `HeroSearch` owns the hero shell (background, heading, popular searches). `CompoundSearch` owns form state, field rendering, autocomplete, and submission. The `SearchField` type is defined once in `CompoundSearch` and re-exported for use in `HeroSearch`'s `searchField` prop. Do not re-implement search logic in `HeroSearch`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | Yes | — | Main headline (e.g. "Find a service") |
| `subheading` | `string` | No | — | Optional supporting text below heading |
| `searchField` | `SearchField` (see CompoundSearch) | Yes | — | Search input configuration |
| `onSearch` | `(query: string) => void` | Yes | — | Called on submit |
| `backgroundImage` | `string` | No | — | URL for background image |
| `backgroundColorToken` | `string` | No | `'primary'` | USWDS color token for background when no image |
| `overlayOpacity` | `number` | No | `0.5` | Background image overlay opacity (0–1) |
| `popularSearches` | `Array<{label: string, href: string}>` | No | — | Quick-links for common searches |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Vertical height and type size |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full-width container with background image or color
- Centered content column (max-width: grid container)
- Heading (H1 or H2 depending on page context) + optional subheading
- Large search input + submit button (`<form role="search">`)
- Optional `popularSearches` links below the input: "Popular: [link1], [link2], [link3]"
- Background image: `object-fit: cover`; overlay `<div>` at `overlayOpacity` for readability
- When no background image: `backgroundColorToken` applied as background

### Interactions
- Pressing Enter in search input OR clicking search button: fires `onSearch(query)`
- Popular search links: navigate directly to their `href` (do not pre-fill and submit — navigate)
- No autocomplete within the hero component itself (use CompoundSearch if needed)

### States
- **Default**: heading + empty input + submit
- **With popular searches**: link chips below input
- **With background image**: image with overlay; text must be white or have sufficient contrast over overlay
- **Mobile**: single-column; input full-width; smaller heading

### Accessibility
- Background image: `role="img"` on background container with `aria-label` of heading if used as a landmark — or simply decorative with `aria-hidden="true"` (consumer decision)
- Heading level: configurable via `headingLevel` prop (default `2` — assumes H1 exists above); or `1` if this is the page's main heading
- Search form: `role="search"`, `aria-label="Site search"` or contextual label
- Input: labeled via visible `<label>` (not placeholder-only)
- Overlay: `aria-hidden="true"` (purely decorative)
- Text contrast: white text on dark overlay must meet 4.5:1 against the darkest likely overlay result
- Popular searches: `<nav aria-label="Popular searches">` wrapping the link list
- WCAG 1.4.3: text must be readable over the background at all contrast levels

### USWDS Conventions
- Root: `usa-hero usa-hero--search`
- Background: `usa-hero__background` with `background-image` inline style
- Overlay: `usa-hero__overlay`
- Content: `usa-hero__body`
- Heading: `usa-hero__heading` (display-size type)
- Search form: `usa-search usa-search--big`
- Popular searches: `usa-hero__popular-searches`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `heading="Find a service"`, basic searchField config, `onSearch` callback
- When: rendered
- Then: heading visible; search input and submit button visible; no popular searches

**Scenario: Search submits on button click**
- Given: user types "building permit" in input
- When: Submit button clicked
- Then: `onSearch("building permit")` called

**Scenario: Search submits on Enter**
- Given: user types "driver license" in input; input focused
- When: user presses Enter
- Then: `onSearch("driver license")` called

**Scenario: Popular searches render**
- Given: `popularSearches=[{label:'Renew license', href:'/renew'}]`
- When: rendered
- Then: "Renew license" link visible below input

**Scenario: Popular search navigates without submitting search**
- Given: user clicks "Renew license" popular search link
- When: click occurs
- Then: navigation to "/renew"; `onSearch` is NOT called

**Scenario: Background image rendered**
- Given: `backgroundImage="/hero.jpg"`
- When: rendered
- Then: background-image CSS applied to hero container

**Scenario: Text contrast with overlay**
- Given: `backgroundImage` + `overlayOpacity={0.5}`
- When: contrast measured on heading text vs overlay
- Then: ≥ 4.5:1 contrast ratio

**Scenario: Form has role="search"**
- Given: rendered
- When: accessibility tree inspected
- Then: form element has `role="search"` and descriptive `aria-label`

**Scenario: Mobile layout — input full width**
- Given: viewport below mobile breakpoint
- When: rendered
- Then: input is full width; heading smaller; single-column layout

## Edge Cases
- `heading` as the page's only H1: set `headingLevel={1}` — do not create a page with no H1
- `backgroundImage` 404: background falls back to `backgroundColorToken`; no crash
- Empty `popularSearches` array: no popular searches section rendered
- `overlayOpacity={0}`: no overlay; text must have high contrast against the image directly — document this limitation
