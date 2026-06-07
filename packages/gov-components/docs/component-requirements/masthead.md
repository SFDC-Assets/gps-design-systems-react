# Masthead

## Overview
A government branding bar displayed above the functional header. Contains the official agency logo/wordmark, an agency identifier, and optionally utility links (e.g. accessibility, language). Distinct from the functional `Header` (which contains navigation and search). Sources: NSW Design System `masthead` component. Relevant to all 11 gov IDO sites as the top-most branding element.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `logoSrc` | `string` | Yes | — | URL of the agency logo/seal image |
| `logoAlt` | `string` | Yes | — | Alt text for logo (empty string if decorative + adjacent wordmark) |
| `agencyName` | `string` | Yes | — | Agency wordmark text (e.g. "Department of Justice") |
| `agencyHref` | `string` | No | `'/'` | Link destination for logo + agency name |
| `tagline` | `string` | No | — | Optional secondary tagline below agency name |
| `utilityLinks` | `Array<{label: string, href: string, icon?: ReactNode}>` | No | `[]` | Utility navigation links (e.g. Accessibility, Language) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full-width bar above the `<Header>`
- Left: logo image + agency name as a linked unit (`<a>` wrapping both)
- Right: optional utility links as a horizontal list
- `tagline` renders below agency name in smaller text
- On mobile (below `tablet` breakpoint): utility links collapse into an overflow menu or are hidden; logo only

### Interactions
- Logo + agency name link navigates to `agencyHref`
- Utility links are standard navigation links
- No expand/collapse; always visible

### States
- **Default**: logo + name + optional tagline + optional utility links
- **Mobile**: simplified; utility links hidden or collapsed

### Accessibility
- Wrapped in `<div role="banner">` only if no `<header>` element follows immediately (avoid duplicate banner landmarks)
- If masthead and header are adjacent, masthead uses no landmark role — it's a decorative/branding zone
- Logo link: if `logoAlt` is empty string, `aria-label` on the `<a>` must equal `agencyName` to provide an accessible name
- Combined logo+name link must not produce redundant announcement: use `aria-label` on `<a>` = `agencyName + " home"` and set `alt=""` on the `<img>` when text is adjacent
- Utility links: `<nav aria-label="Utility navigation">` wrapping the list

### USWDS Conventions
- Root: `usa-masthead`
- Logo: `usa-masthead__logo`
- Agency name: `usa-masthead__agency-name`
- Utility nav: `usa-masthead__utility-nav`
- Background: white or `$theme-color-primary-darker` variant
- Max-width constrained to site grid container

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `<Masthead logoSrc="/logo.png" logoAlt="" agencyName="DOJ" agencyHref="/" />`
- When: rendered
- Then: image and "DOJ" text are inside a link pointing to "/"; link has `aria-label="DOJ home"`

**Scenario: Tagline renders below agency name**
- Given: `tagline="Justice for All"` provided
- When: rendered
- Then: tagline visible below agency name in smaller text

**Scenario: Utility links render**
- Given: `utilityLinks={[{label:'Accessibility', href:'/accessibility'}]}`
- When: rendered
- Then: link to "/accessibility" with text "Accessibility" is present inside a `<nav>`

**Scenario: Mobile — utility links hidden**
- Given: viewport width below tablet breakpoint
- When: rendered
- Then: utility links not visible (display:none or hidden); logo and agency name still visible

**Scenario: Empty logoAlt + agencyName accessible name**
- Given: `logoAlt=""` and `agencyName="DOJ"`
- When: screen reader reads the link
- Then: link announced as "DOJ home" — no redundant "image" announcement

**Scenario: Agency name link navigation**
- Given: `agencyHref="/home"`
- When: user clicks logo or agency name
- Then: navigation to "/home" occurs

**Scenario: No utility links**
- Given: `utilityLinks` not provided
- When: rendered
- Then: no `<nav>` utility section rendered; no empty `<ul>` in DOM

**Scenario: No duplicate banner landmark**
- Given: Masthead followed immediately by a `<Header>` with `role="banner"`
- When: accessibility tree inspected
- Then: only one banner landmark exists

## Edge Cases
- Very long `agencyName` (> 40 chars): must wrap or truncate without breaking layout
- `logoSrc` 404: `<img>` renders alt text gracefully; does not break masthead layout
- `utilityLinks` with icons: icons are `aria-hidden="true"` so only the text label is announced
