# LoginLink

## Overview
A pre-authentication routing component that presents available identity provider options for signing in. Displays a list of sign-in methods (e.g. Login.gov, ID.me) each as a prominent link/button, directing users to the correct authentication flow. Sources: Netherlands NL Design System `login-link` component. Directly relevant to all authenticated sections of the 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `providers` | `LoginProvider[]` | Yes | — | Available identity providers |
| `heading` | `string` | No | `'Sign in'` | Section heading |
| `description` | `string` | No | — | Optional introductory text above provider list |
| `returnTo` | `string` | No | — | URL to redirect after successful login; appended as `?returnTo=` query param |
| `className` | `string` | No | — | Additional CSS classes |

### LoginProvider type
```ts
{
  id: string;
  label: string;              // e.g. "Login.gov"
  href: string;               // Auth redirect URL
  iconSrc?: string;           // Provider logo
  iconAlt?: string;           // Alt text for logo (empty if label is adjacent)
  description?: string;       // e.g. "Recommended – use your existing Login.gov account"
  recommended?: boolean;      // Shows "Recommended" badge
}
```

## Behavior Specifications

### Rendering
- Optional heading + optional description text
- Vertically stacked list of provider entries
- Each provider entry: optional icon + label + optional description + chevron-right
- Full-width interactive surface (styled as large link button)
- `returnTo` appended to each provider's `href` as a query parameter

### Interactions
- Each provider entry navigates to its `href` on click
- No JS-only behavior — standard link navigation
- If `returnTo` provided, the URL is URL-encoded before appending

### States
- **Default**: list of available providers
- **Single provider**: renders same as multiple (no special single-item layout)
- **Recommended**: provider with `recommended={true}` shows a "Recommended" badge

### Accessibility
- List rendered as `<ul>` with `<li>` per provider
- Each entry is an `<a>` element (not a button) — navigation, not action
- Provider icon: `alt=""` when label text is adjacent; `alt={iconAlt}` when icon is standalone
- Heading: appropriate heading level based on page context (configurable via `headingLevel` prop)
- Recommended badge: `aria-label` on the entry includes "Recommended" context
- WCAG 2.1 AA: each link must have an accessible name; focus ring visible

### USWDS Conventions
- Root: `usa-login-link`
- Provider list: `usa-login-link__providers` (unstyled `<ul>`)
- Provider item: `usa-login-link__provider` — full-width, styled like `usa-button usa-button--outline` with left icon slot
- Recommended badge: `usa-tag`

## Test Scenarios (Given/When/Then)

**Scenario: Renders provider list**
- Given: two providers: Login.gov and ID.me
- When: rendered
- Then: two link entries visible with correct labels and hrefs

**Scenario: returnTo appended to hrefs**
- Given: `returnTo="/dashboard"`; provider href is "/auth/logingov"
- When: rendered
- Then: link href is "/auth/logingov?returnTo=%2Fdashboard"

**Scenario: Recommended badge shown**
- Given: Login.gov provider has `recommended: true`
- When: rendered
- Then: "Recommended" tag visible on that entry

**Scenario: Description text renders**
- Given: `description="Choose how you'd like to sign in."`
- When: rendered
- Then: description appears above provider list

**Scenario: Provider icon alt is empty when label adjacent**
- Given: provider with `iconSrc` and `label="Login.gov"`
- When: accessibility tree inspected
- Then: img element has `alt=""` (label provides accessible name for the link)

**Scenario: Single provider renders identically**
- Given: single provider in array
- When: rendered
- Then: one entry rendered; no special single-item layout change

**Scenario: No heading when not provided**
- Given: `heading` not provided
- When: rendered
- Then: default "Sign in" heading shown

**Scenario: Keyboard navigation between providers**
- Given: multiple providers
- When: user presses Tab
- Then: focus moves through each provider link in order

## Edge Cases
- `returnTo` containing special characters (spaces, slashes) must be URL-encoded before appending
- Empty `providers` array: renders heading + description but no list (no empty `<ul>`)
- Provider with no icon: layout does not leave an empty icon slot; text aligns to left edge
