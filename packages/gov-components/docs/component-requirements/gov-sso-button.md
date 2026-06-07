# GovSSOButton

## Overview
A branded sign-in button for government identity federation providers (Login.gov, ID.me, CAC/PIV). Provides consistent, recognizable branding for each identity provider while following USWDS button conventions. Maps to France DSFR `FranceConnectButton`, `AgentConnectButton`, and `MonCompteProButton` patterns. Used in all authenticated sections of the 11 gov IDO sites and as the building block for `LoginLink`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `provider` | `'logingov' \| 'idme' \| 'cacpiv' \| 'custom'` | Yes | — | Identity provider type |
| `href` | `string` | Yes | — | Authentication redirect URL |
| `label` | `string` | No | — | Custom label; defaults to "Sign in with {providerName}" |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Button size |
| `fullWidth` | `boolean` | No | `false` | Button fills container width |
| `logoSrc` | `string` | No | — | Custom logo for `provider="custom"` |
| `logoAlt` | `string` | No | — | Alt text for custom logo |
| `onClick` | `(e: MouseEvent) => void` | No | — | Optional click handler before navigation |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- `<a>` element (navigation, not form action) styled as a USWDS button
- Provider logo on left + button label text
- Known providers (`logingov`, `idme`, `cacpiv`): built-in logos and default labels
- `provider="custom"`: uses `logoSrc`/`logoAlt` and required `label`
- `fullWidth={true}`: `width: 100%`; commonly used in `LoginLink`

### Inputs
- `href`: authentication redirect URL; may include `?returnTo=` parameter

### Events
- **`onClick`** `(e: MouseEvent) => void`: optional pre-navigation callback (e.g. analytics)
- Standard link click navigation to `href`

### Expected Reactions
- Click: `onClick` fires first (if provided), then navigation to `href`
- `onClick` calling `e.preventDefault()`: prevents navigation

### Validation
- `provider="custom"` without `logoSrc` + `label`: log console.warn; renders without logo
- `href` empty: renders non-functional button; log console.warn

### Accessibility
- `<a>` with `href`: standard link semantics
- Accessible name: label text (e.g. "Sign in with Login.gov"); logo is `aria-hidden`
- `fullWidth` does not change accessibility
- Focus ring visible; meets contrast requirements

### USWDS Conventions
- Root: `usa-gov-sso-button`
- Link styled as: `usa-button usa-button--outline usa-gov-sso-button--{provider}`
- Provider logo: `usa-gov-sso-button__logo` (`aria-hidden="true"`)
- Label: `usa-gov-sso-button__label`
- Full-width: `usa-button--full-width`

## Test Scenarios (Given/When/Then)

**Scenario: Login.gov button renders**
- Given: `provider="logingov"`, `href="/auth/logingov"`
- When: rendered
- Then: Login.gov logo visible; "Sign in with Login.gov" text; link to "/auth/logingov"

**Scenario: ID.me button renders**
- Given: `provider="idme"`, `href="/auth/idme"`
- When: rendered
- Then: ID.me logo visible; "Sign in with ID.me" text

**Scenario: Custom provider**
- Given: `provider="custom"`, `logoSrc="/logos/myid.png"`, `logoAlt="MyID"`, `label="Sign in with MyID"`
- When: rendered
- Then: custom logo visible; custom label text

**Scenario: Logo is aria-hidden**
- Given: any GovSSOButton
- When: accessibility tree inspected
- Then: logo image has `aria-hidden="true"`; label provides accessible name

**Scenario: onClick fires before navigation**
- Given: `onClick` spy
- When: user clicks button
- Then: `onClick` called; navigation follows

**Scenario: onClick prevents navigation**
- Given: `onClick` calls `e.preventDefault()`
- When: clicked
- Then: no navigation occurs

**Scenario: fullWidth applies**
- Given: `fullWidth={true}`
- When: rendered
- Then: button has `usa-button--full-width` class; stretches to container

**Scenario: Custom label overrides default**
- Given: `provider="logingov"`, `label="Continue with Login.gov"`
- When: rendered
- Then: "Continue with Login.gov" shown (not "Sign in with Login.gov")

## Edge Cases
- Unknown `provider` value: renders as `provider="custom"` with generic appearance; console.warn
- `href` containing unsanitized user input: caller is responsible for URL safety; component does not sanitize
