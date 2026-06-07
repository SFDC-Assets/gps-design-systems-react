# Quote

## Overview
A pull-quote component for displaying a prominent quotation with optional attribution and source. Used in editorial content, testimonials, and policy documents to visually elevate important statements. Distinct from HTML `<blockquote>` styling — `Quote` is designed for prominent display within article content, often styled with large quotation marks. Sources: France DSFR `Quote` component.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | The quote text |
| `attribution` | `string` | No | — | Who said/wrote it (name, title) |
| `source` | `string` | No | — | Publication, document, or event |
| `sourceHref` | `string` | No | — | Link to the source document |
| `lang` | `string` | No | — | Language code if quote is in a different language than the page |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Quote text size |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- `<figure>` containing `<blockquote>` + `<figcaption>`
- `<blockquote>`: quote text, optionally in a different language (`lang` attribute)
- `<figcaption>`: attribution name + optional source (plain text or link)
- Large decorative opening quotation mark (CSS `::before` on blockquote)
- `sm`: body text size; `md`: 1.25×; `lg`: 1.5× (appropriate for hero quotes)

### Inputs
- `children`: quote text; typically a single paragraph but ReactNode accepted
- `attribution` + `source`: assembled into figcaption

### Events
- `sourceHref` link click: standard navigation
- No other events

### Validation
- `children` non-empty required
- `attribution` without `source`: valid; attribution renders alone

### Accessibility
- `<figure>` + `<blockquote>` + `<figcaption>`: correct HTML5 semantics for a quotation with attribution
- `<figcaption>` is automatically associated with the `<figure>` by HTML spec
- `lang` attribute on `<blockquote>` when quote language differs from page
- Decorative quotation mark: CSS `::before` — no additional ARIA
- Source link: standard `<a>` with descriptive text
- WCAG 1.3.1: attribution and source are structurally associated with the quote

### USWDS Conventions
- Root: `usa-quote`
- Blockquote: `usa-quote__text`
- Attribution: `usa-quote__attribution`
- Source: `usa-quote__source`
- Quotation mark: CSS `::before` on `usa-quote__text`

## Test Scenarios (Given/When/Then)

**Scenario: Basic quote**
- Given: `<Quote attribution="Jane Smith">The program has transformed our community.</Quote>`
- When: rendered
- Then: `<blockquote>` with text; `<figcaption>` with "Jane Smith"

**Scenario: Source link renders**
- Given: `source="Annual Report 2025"`, `sourceHref="/reports/2025"`
- When: rendered
- Then: `<a href="/reports/2025">Annual Report 2025</a>` in figcaption

**Scenario: Source without link**
- Given: `source="Presidential Memorandum"`, no `sourceHref`
- When: rendered
- Then: "Presidential Memorandum" as plain text in figcaption

**Scenario: lang attribute on blockquote**
- Given: `lang="es"` (Spanish quote on English page)
- When: rendered
- Then: `<blockquote lang="es">` in DOM; screen reader switches language pronunciation

**Scenario: No attribution — no figcaption**
- Given: no `attribution`, no `source`
- When: rendered
- Then: no `<figcaption>` element; quote text only

**Scenario: figure + blockquote structure**
- Given: any Quote
- When: DOM inspected
- Then: `<figure><blockquote>...</blockquote><figcaption>...</figcaption></figure>`

**Scenario: Large size**
- Given: `size="lg"`
- When: rendered
- Then: larger font size applied to blockquote text

## Edge Cases
- Very long attribution + source: figcaption wraps; does not overflow figure
- Quote as ReactNode (multiple paragraphs): all within `<blockquote>`; each paragraph styled
- `attribution` empty string: no figcaption rendered (same as omitted)
