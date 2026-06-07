# OnThisPage

## Overview
An auto-generated in-page jump navigation component that builds a list of anchor links from the H2 headings on the page. Allows users to quickly scan and navigate long content pages without scrolling. Typically rendered near the top of the main content column on policy, guidance, and detail pages. Sources: VA.gov (fully documented "On this page" component), Australia GOLD `inpage-nav`, NSW `in-page-nav`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `headings` | `Array<{id: string, text: string}>` | No | — | Manual heading list; if omitted, auto-discovers H2s in the page |
| `contentSelector` | `string` | No | `'main'` | CSS selector for the container to scan for H2s when auto-discovering |
| `title` | `string` | No | `'On this page'` | Label above the jump link list |
| `minHeadings` | `number` | No | `2` | Minimum H2 count required to render; renders nothing if below threshold |
| `showTopLinks` | `boolean` | No | `false` | If true, appends "Back to top" link after each section's content (rendered separately — this prop controls the flag) |
| `lang` | `string` | No | `'en'` | Language code for built-in i18n strings (title default) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Renders a `<nav>` with heading `<h2>` (or configurable level) + ordered list of anchor links
- Each list item links to `#[heading-id]` on the page
- If the H2s in the DOM do not already have `id` attributes, the component auto-generates slug IDs from the heading text and adds them to the DOM
- Renders nothing (null) when discovered/provided heading count < `minHeadings`
- When `headings` prop provided, uses that list exactly (no DOM scanning)

### Interactions
- Clicking a link smooth-scrolls to the target heading
- Target heading receives focus after scroll (programmatic `focus()` on the heading element)
- Active link highlighted as user scrolls through sections (IntersectionObserver on each H2)
- "Back to top" links (when enabled via `showTopLinks`) scroll to `#top` / page top

### States
- **Default**: static list of jump links
- **Active section**: current section's link is highlighted (aria-current="true" + visual indicator)
- **Not rendered**: fewer than `minHeadings` H2s present

### Accessibility
- Root element: `<nav aria-label="On this page">`
- Title rendered as `<h2>` (or as a `<p>` if using an `<h2>` heading level would skip levels — consumer configures via headingLevel prop)
- List is `<ol>` (ordered, reflecting page order)
- Active link: `aria-current="location"` or `aria-current="true"`
- After programmatic scroll + focus, the target H2 must have `tabIndex={-1}` to accept focus without being in the natural tab order
- Screen readers: the nav landmark provides skip-to-section capability
- WCAG 2.1: focus visible on all links; active state distinguishable from color alone

### USWDS Conventions
- Root nav: `usa-in-page-nav`
- Title: `usa-in-page-nav__heading`
- List: `usa-in-page-nav__list`
- List item: `usa-in-page-nav__item`
- Active item: `usa-in-page-nav__item--active`
- Positioned as an aside in a two-column layout (sticky on desktop, inline above content on mobile)

## Test Scenarios (Given/When/Then)

**Scenario: Renders from auto-discovered H2s**
- Given: page with 3 H2 elements, no `headings` prop
- When: `<OnThisPage />` renders
- Then: list contains 3 links matching H2 text; H2s have `id` attributes added

**Scenario: Does not render below minHeadings**
- Given: page with 1 H2; `minHeadings={2}` (default)
- When: rendered
- Then: component renders null; no nav element in DOM

**Scenario: Manual headings prop bypasses DOM scan**
- Given: `headings={[{id:'section-1', text:'Overview'}]}`; minHeadings=1
- When: rendered
- Then: exactly one link "Overview" pointing to "#section-1"

**Scenario: Clicking link focuses target heading**
- Given: component rendered with valid headings
- When: user clicks first jump link
- Then: page scrolls to target H2; that H2 element receives focus

**Scenario: Active link updates on scroll**
- Given: page with multiple H2s; component rendered
- When: user scrolls so the second H2 enters the viewport
- Then: second link gets `aria-current="location"` and active CSS class; first link loses it

**Scenario: Nav landmark label**
- Given: component rendered
- When: accessibility tree inspected
- Then: `<nav>` has `aria-label="On this page"`

**Scenario: Custom title**
- Given: `title="Contents"`
- When: rendered
- Then: heading reads "Contents" not "On this page"

**Scenario: H2s without IDs get IDs generated**
- Given: H2 with text "Eligibility Requirements" and no id attribute
- When: component mounts and scans DOM
- Then: H2 has `id="eligibility-requirements"` added; link href is "#eligibility-requirements"

**Scenario: Duplicate heading text**
- Given: two H2s with identical text "Overview"
- When: IDs generated
- Then: second H2 gets `id="overview-2"` (deduplicated); both links distinct

## Edge Cases
- H2 text containing special characters (ampersands, quotes, emoji): slugified ID must be valid HTML
- If target heading is removed from DOM after mount (SPA navigation), links pointing to it should be removed or render as disabled
- Very long heading text: link text should match full heading text without truncation (truncation handled by CSS overflow if needed)
- `contentSelector` matches no element: fall back to `document.body` scan
