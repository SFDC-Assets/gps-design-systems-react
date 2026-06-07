# SubdomainLanguageSelector

## Overview
A language selector that navigates to dedicated translated subdomains rather than using a client-side translation overlay (like Google Translate). Each language option is a real URL (e.g. `es.ny.gov`, `zh.ny.gov`). This provides better SEO, true translation quality, and avoids the privacy/legal issues of third-party translation tools. Sources: NY.gov (14 language subdomains). Distinct from USWDS `LanguageSelector` which assumes single-domain translation.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `languages` | `Language[]` | Yes | — | Available languages |
| `currentLang` | `string` | Yes | — | BCP 47 language code of the current page (e.g. `'en'`, `'es'`) |
| `triggerLabel` | `string` | No | `'Language'` | Text on the trigger button |
| `disclaimerHref` | `string` | No | — | Link to translation disclaimer page shown at bottom of dropdown |
| `disclaimerText` | `string` | No | `'Translation disclaimer'` | Text for the disclaimer link |
| `className` | `string` | No | — | Additional CSS classes |

### Language type
```ts
{
  code: string;        // BCP 47 code, e.g. 'es'
  label: string;       // English name, e.g. 'Spanish'
  nativeLabel: string; // Native name, e.g. 'Español'
  href: string;        // Full subdomain URL, e.g. 'https://es.example.gov'
}
```

## Behavior Specifications

### Rendering
- Globe icon + `triggerLabel` as a button that opens/closes the dropdown
- Dropdown list of languages, each showing `nativeLabel` (primary) + `label` in parentheses
- Current language shown with a checkmark (✓) or `aria-current="true"`
- Optional disclaimer link at the bottom of the dropdown

### Interactions
- Trigger button toggles dropdown open/closed
- Selecting a language navigates to its `href` (full page navigation to subdomain)
- Current language entry is not a link (or is `aria-disabled`) — no-op on click
- Clicking outside the dropdown closes it
- Disclaimer link opens in same tab (or new tab if offsite — configurable)
- Escape key closes dropdown and returns focus to trigger button

### States
- **Closed**: only trigger button visible
- **Open**: dropdown list visible; trigger has `aria-expanded="true"`
- **Current language**: checkmark indicator; entry not navigable

### Accessibility
- Trigger button: `aria-haspopup="listbox"`, `aria-expanded="true|false"`, `aria-label="Select language, current language: [currentLang label]"`
- Dropdown: `role="listbox"`, `aria-label="Select language"`
- Each option: `role="option"`, `aria-selected="true"` for current language
- Globe icon: `aria-hidden="true"`
- Keyboard: Down/Up arrow keys move through options; Enter selects; Escape closes; Home/End jump to first/last
- Focus: on open, focus moves to current language option (or first option); on close, returns to trigger
- `lang` attribute on each option set to that language's code (so screen readers pronounce natively)
- WCAG 2.1 AA contrast; focus visible

### USWDS Conventions
- Root: `usa-language-selector` with modifier `usa-language-selector--subdomain`
- Trigger: `usa-button usa-button--unstyled usa-language-selector__button`
- Dropdown: `usa-language-selector__options`
- Current item: `usa-language-selector__option--current`

## Test Scenarios (Given/When/Then)

**Scenario: Opens on trigger click**
- Given: selector with 3 languages; `currentLang="en"`
- When: trigger button clicked
- Then: dropdown opens; `aria-expanded="true"` on trigger; all 3 language options visible

**Scenario: Current language has checkmark**
- Given: `currentLang="en"` and English is in languages list
- When: dropdown open
- Then: English entry shows checkmark; `aria-selected="true"`

**Scenario: Selecting a language navigates**
- Given: Spanish option with `href="https://es.example.gov"`
- When: user clicks Spanish option
- Then: navigation to "https://es.example.gov" occurs

**Scenario: Current language is not navigable**
- Given: English is current language
- When: user clicks English option
- Then: no navigation occurs; dropdown may close

**Scenario: Escape closes dropdown**
- Given: dropdown open; focus on an option
- When: user presses Escape
- Then: dropdown closes; focus returns to trigger button; `aria-expanded="false"`

**Scenario: Disclaimer link shown**
- Given: `disclaimerHref="/translation-notice"` provided
- When: dropdown open
- Then: disclaimer link visible at bottom of dropdown

**Scenario: nativeLabel displayed as primary**
- Given: Spanish entry with `nativeLabel="Español"` and `label="Spanish"`
- When: rendered
- Then: "Español" is the primary visible text; "(Spanish)" secondary

**Scenario: lang attributes on options**
- Given: French option with `code="fr"`
- When: rendered
- Then: French option element has `lang="fr"` attribute

**Scenario: Click outside closes dropdown**
- Given: dropdown open
- When: user clicks outside the component
- Then: dropdown closes

**Scenario: Arrow key navigation**
- Given: dropdown open; focus on second option
- When: user presses Up arrow
- Then: focus moves to first option

## Edge Cases
- `currentLang` code not found in `languages` array: no checkmark shown; dropdown still renders all options
- Single language in list: dropdown still renders (consumer should hide selector if only one language)
- Very long `nativeLabel`: must not break dropdown width; use text overflow ellipsis after max-width
