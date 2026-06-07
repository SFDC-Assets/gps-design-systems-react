# ContentBlock

## Overview
A structured reading container that constrains content to a comfortable line length, applies consistent vertical rhythm to prose elements, and optionally provides a heading + intro paragraph. Used for policy documents, guidance pages, FAQ content, and any long-form text that should be displayed in "reading mode." Sources: NSW Design System `content-block`. Used across all 11 gov IDO sites for content pages.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | Body content |
| `maxWidth` | `'prose' \| 'wide' \| 'full'` | No | `'prose'` | Reading width constraint |
| `spacing` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Vertical spacing between block elements |
| `heading` | `string` | No | — | Optional section heading |
| `headingLevel` | `2 \| 3 \| 4` | No | `2` | Heading element level |
| `intro` | `string` | No | — | Lead paragraph in slightly larger text |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- `<div class="usa-content-block">` wrapper
- Optional `<h{headingLevel}>` heading
- Optional `<p class="usa-intro">` intro paragraph
- `children` wrapped in `<div class="usa-prose">` for automatic spacing on headings, paragraphs, lists, and blockquotes
- `maxWidth` controls max-width CSS:
  - `prose`: ~65ch (ideal reading width for body text)
  - `wide`: ~90ch (tables, code blocks)
  - `full`: no max-width constraint

### Inputs
- `children`: any React content; `usa-prose` CSS applies typographic styles
- `maxWidth` / `spacing`: CSS tokens only; no behavioral difference

### Events
- None — layout/presentation component only

### Validation
- `heading` empty string: not rendered; no empty heading element
- `intro` with `heading` omitted: valid; intro renders without heading

### Accessibility
- Optional heading: correct element level for page hierarchy (consumer sets via `headingLevel`)
- `usa-prose` container: standard prose typography; no additional ARIA needed
- WCAG 1.4.8: text not justified (USWDS prose uses left-aligned text)
- WCAG 1.4.12: text spacing does not break layout

### USWDS Conventions
- Root: `usa-content-block`
- Max-width: `usa-content-block--prose` (~65ch), `usa-content-block--wide` (~90ch)
- Heading: `usa-content-block__heading`
- Intro: `usa-intro`
- Body: `usa-prose`
- Spacing modifiers: `usa-content-block--spacing-sm`, `--spacing-lg`

## Test Scenarios (Given/When/Then)

**Scenario: Basic prose content**
- Given: `<ContentBlock><p>Policy text here.</p></ContentBlock>`
- When: rendered
- Then: paragraph inside `usa-prose` container; prose typography applied

**Scenario: Heading renders**
- Given: `heading="Eligibility Requirements"`, `headingLevel={3}`
- When: rendered
- Then: `<h3>Eligibility Requirements</h3>` above content

**Scenario: Intro paragraph**
- Given: `intro="This guidance applies to all federal contractors."`
- When: rendered
- Then: intro text visible in `usa-intro` styling (slightly larger than body)

**Scenario: prose max-width applied**
- Given: `maxWidth="prose"` (default)
- When: rendered
- Then: container has `usa-content-block--prose` class; max-width ~65ch

**Scenario: wide max-width**
- Given: `maxWidth="wide"`
- When: rendered
- Then: container has `usa-content-block--wide` class; wider content area

**Scenario: full width**
- Given: `maxWidth="full"`
- When: rendered
- Then: no max-width constraint on container

**Scenario: No heading — no heading element**
- Given: no `heading` prop
- When: rendered
- Then: no `<h>` element in ContentBlock; no empty heading

**Scenario: Children contain list**
- Given: `<ContentBlock><ul><li>Item</li></ul></ContentBlock>`
- When: rendered
- Then: list inside `usa-prose`; USWDS prose list styles applied

## Edge Cases
- `children` is null: renders empty container; no error
- Very wide content (e.g. table) inside `maxWidth="prose"`: table may overflow prose width; `maxWidth="wide"` recommended for tables
- Heading + no intro + no children: renders just the heading; valid but unusual
