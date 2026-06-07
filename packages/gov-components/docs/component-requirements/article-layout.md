# ArticleLayout

## Overview
A full editorial reading container providing consistent structure for government news articles, press releases, policy documents, and long-form content pages. Composes heading, byline, hero image, lead text, body content, tags, and social share into a standardized layout. Sources: Argentina Poncho `article` component, Australia GOLD article patterns.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | Yes | — | Article title |
| `headingLevel` | `1 \| 2` | No | `1` | Heading element level |
| `subheading` | `string` | No | — | Optional subtitle |
| `byline` | `string` | No | — | Author name or agency |
| `publishedDate` | `Date \| string` | No | — | Publication date |
| `updatedDate` | `Date \| string` | No | — | Last updated date |
| `heroImage` | `{src: string, alt: string, caption?: string}` | No | — | Full-width hero image |
| `leadText` | `string` | No | — | Lead paragraph displayed larger |
| `children` | `ReactNode` | Yes | — | Main article body content |
| `tags` | `Array<{label: string, href?: string}>` | No | — | Topic tags |
| `shareOptions` | `Array<'twitter'\|'facebook'\|'linkedin'\|'email'\|'copy'>` | No | — | Social share platforms |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- `<article>` root element
- Optional hero image (full-width) at top, using `Figure` component
- Heading (H1 or H2) + optional subheading
- Meta row: byline + dates
- Optional lead paragraph in larger text
- `children` body (prose content) in `usa-prose` wrapper
- Optional tag list at bottom
- Optional `SocialShare` component at bottom if `shareOptions` provided
- Dates: `<time datetime="ISO-8601">` elements

### Inputs
- `publishedDate` / `updatedDate`: accepts `Date` objects or parseable date strings

### Events
- Share actions delegated to `SocialShare` component
- No custom events from layout itself

### Expected Reactions
- Tag with `href`: navigates to tag page
- Tag without `href`: plain label (non-interactive)
- Share buttons: see `SocialShare` requirements

### Validation
- `heading` must be non-empty
- `publishedDate` / `updatedDate` strings must be parseable by `new Date()`; invalid → omit date display

### Accessibility
- Root: `<article>` — self-contained landmark
- Heading: `<h1>` (if article is the page's primary content) or `<h2>` inside a parent section
- Meta row (`<p>` or `<div>`): visually distinct; dates use `<time>`
- Hero image: `alt` attribute required; caption via `Figure`
- Tags: `<ul>` with `<li>` per tag; links have descriptive accessible names
- WCAG 2.4.6: article heading provides clear page context

### USWDS Conventions
- Root: `usa-article`
- Heading: `usa-article__heading`
- Meta: `usa-article__meta`
- Lead: `usa-article__lead usa-intro`
- Body: `usa-prose`
- Tags: `usa-tag-group`

## Test Scenarios (Given/When/Then)

**Scenario: Basic render**
- Given: `heading="New Grant Program Announced"`, `children=<p>Details here</p>`
- When: rendered
- Then: `<article>` with `<h1>` and body content

**Scenario: Dates render with time elements**
- Given: `publishedDate="2025-06-01"`, `updatedDate="2025-06-15"`
- When: rendered
- Then: `<time datetime="2025-06-01">` and `<time datetime="2025-06-15">` in DOM

**Scenario: Hero image uses Figure component**
- Given: `heroImage={{src:'/img.jpg', alt:'Capitol', caption:'The Capitol building'}}`
- When: rendered
- Then: Figure component rendered with correct src, alt, and caption

**Scenario: Lead text appears larger**
- Given: `leadText="The federal government announced..."` provided
- When: rendered
- Then: lead text in `usa-intro` styling above body content

**Scenario: Tags render**
- Given: `tags=[{label:'Housing', href:'/topics/housing'}, {label:'Policy'}]`
- When: rendered
- Then: "Housing" is a link; "Policy" is plain text; both in tag list

**Scenario: Social share rendered when shareOptions provided**
- Given: `shareOptions={['email','copy']}`
- When: rendered
- Then: SocialShare component rendered at bottom of article

**Scenario: article landmark**
- Given: any ArticleLayout
- When: accessibility tree inspected
- Then: root is `<article>` landmark

**Scenario: Invalid date string omitted gracefully**
- Given: `publishedDate="not-a-date"`
- When: rendered
- Then: no date displayed; no crash

## Edge Cases
- `heading` very long: wraps; does not break layout
- No optional props at all: renders minimal article with just heading and body
- `children` containing nested articles: valid HTML but unusual; no special handling
