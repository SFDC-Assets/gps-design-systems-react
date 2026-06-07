# Figure

## Overview
A semantic image container pairing an `<img>` with an optional `<figcaption>`. Ensures images are accompanied by captions and attribution when needed, and enforces correct HTML semantics (`<figure>`/`<figcaption>`). Sources: Netherlands NL Design System, Australia GOLD. Used throughout all gov IDO sites for photos, diagrams, and charts in content pages.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `src` | `string` | Yes | — | Image URL |
| `alt` | `string` | Yes | — | Alt text; use `""` for decorative images |
| `caption` | `string \| ReactNode` | No | — | Caption text below image |
| `credit` | `string` | No | — | Attribution/source line (smaller text below caption) |
| `width` | `string \| number` | No | — | Image width attribute |
| `height` | `string \| number` | No | — | Image height attribute |
| `loading` | `'lazy' \| 'eager'` | No | `'lazy'` | Native image loading strategy |
| `className` | `string` | No | — | Additional CSS classes on `<figure>` |

## Behavior Specifications

### Rendering
- Renders `<figure>` wrapping `<img>` and optional `<figcaption>`
- `<figcaption>` contains caption + optional credit line below in smaller/muted text
- If neither `caption` nor `credit` provided: renders `<figure><img /></figure>` without `<figcaption>`
- Image fills available width by default; constrained by parent

### Inputs
- `alt=""` (empty string): valid for decorative images; no screen reader announcement
- `alt` non-empty: descriptive text read by screen readers

### Events
- None — display only

### Validation
- `alt` prop is required (enforced by TypeScript); component must not render without it
- If `src` results in a broken image, browser shows native broken-image treatment; component does not manage image error state

### Accessibility
- `<figure>` has no landmark role (correct — it is a content element)
- `<figcaption>` is automatically associated with `<figure>` by HTML spec
- Decorative images (`alt=""`): no additional ARIA needed
- Informational images: `alt` must describe the image content meaningfully
- `credit` text: muted styling only; no special ARIA role
- WCAG 1.1.1: all non-decorative images have descriptive `alt` text

### USWDS Conventions
- Root `<figure>`: `usa-figure`
- Image: `usa-figure__img` — `max-width: 100%; height: auto`
- Caption: `usa-figure__caption`
- Credit: `usa-figure__credit` — smaller, muted text

## Test Scenarios (Given/When/Then)

**Scenario: Image with caption renders**
- Given: `src="/photo.jpg"`, `alt="Aerial view of Capitol"`, `caption="The US Capitol building, June 2025"`
- When: rendered
- Then: `<figure>` contains `<img alt="Aerial view of Capitol">` and `<figcaption>` with caption text

**Scenario: Decorative image — no figcaption**
- Given: `src="/divider.png"`, `alt=""`, no caption
- When: rendered
- Then: `<figure><img alt=""></figure>` — no `<figcaption>`

**Scenario: Credit renders below caption**
- Given: `caption="Mountain view"`, `credit="Photo: USFS"`
- When: rendered
- Then: "Mountain view" and "Photo: USFS" both in `<figcaption>`; credit in smaller text

**Scenario: No caption, no credit — no figcaption**
- Given: only `src` and `alt` provided
- When: rendered
- Then: no `<figcaption>` element in DOM

**Scenario: lazy loading default**
- Given: Figure component with no `loading` prop
- When: rendered
- Then: `<img loading="lazy">` attribute present

**Scenario: width and height set**
- Given: `width={800}`, `height={600}`
- When: rendered
- Then: `<img width="800" height="600">` (prevents layout shift)

**Scenario: Decorative image not announced**
- Given: `alt=""` (empty string)
- When: screen reader encounters image
- Then: no announcement made for the image

**Scenario: ReactNode caption**
- Given: `caption={<span>See <a href="/report">full report</a></span>}`
- When: rendered
- Then: `<figcaption>` contains link; renders correctly

## Edge Cases
- `src` is a data URL: renders correctly; no special handling needed
- Very long caption: wraps within figcaption; does not overflow figure container
- Image fails to load: browser default broken-image; no crash
