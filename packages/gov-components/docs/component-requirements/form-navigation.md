# FormNavigation

## Overview
A navigation overview of all sections in a multi-step form, showing which sections are complete, in-progress, or not yet available. Allows users to jump to any accessible section. Different from `StepIndicator` (linear, compact, in-form) and `TaskList` (unordered checklist) — FormNavigation is a full sidebar-style section map for complex forms with many named sections. Sources: Netherlands NL Design System `form-navigation`. Used in complex multi-section applications (grant applications, benefit claims, permit applications) across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `sections` | `FormSection[]` | Yes | — | Form sections |
| `currentSectionId` | `string` | Yes | — | ID of the currently active section |
| `onNavigate` | `(sectionId: string) => void` | Yes | — | Called when user clicks a navigable section |
| `heading` | `string` | No | `'Form sections'` | Nav region heading |
| `className` | `string` | No | — | Additional CSS classes |

### FormSection type
```ts
{
  id: string;
  label: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'locked';
  errorCount?: number;            // Shows error badge if > 0
  subsections?: FormSection[];    // Nested sections (max 1 level deep)
}
```

## Behavior Specifications

### Rendering
- `<nav>` with heading + ordered list of sections
- Each section: status icon + label + optional error badge
- Current section: highlighted/active styling
- `completed` sections: check icon; label linked (navigable)
- `in-progress` sections: partial icon; label linked
- `not-started` sections: empty icon; label linked if prior required sections are complete
- `locked` sections: lock icon; `<span>` not a link (not navigable)
- Nested subsections: indented under parent; same status rules

### Inputs
- `currentSectionId`: controls active styling; does not change navigation

### Events
- **`onNavigate`** `(sectionId: string) => void`: fires when user clicks a navigable section link
- NOT fired for locked sections

### Expected Reactions
- Click navigable section → `onNavigate(sectionId)` called; active state updates via parent
- Click locked section → no `onNavigate`; no navigation
- Error badge visible → user knows section has errors to fix

### Validation
- `currentSectionId` not found in sections: log console.warn; no section highlighted
- `locked` section with `errorCount > 0`: unusual but renders (consumer responsible for data consistency)

### Accessibility
- Root: `<nav aria-label="{heading}">`
- Section list: `<ol>` (ordered — form sections have a meaningful order)
- Current section: `aria-current="step"` on its `<li>` or link
- Locked sections: `<span aria-disabled="true">` + `<span class="usa-sr-only">(locked)</span>`
- Error badge: `<span class="usa-sr-only">{errorCount} error{s}</span>` before section label
- Status icons: `aria-hidden="true"` on icon; status communicated via section status (sr-only text)
- Subsections: nested `<ol>` inside parent `<li>`

### USWDS Conventions
- Root nav: `usa-form-nav`
- Section list: `usa-form-nav__list`
- Section item: `usa-form-nav__item`
- Active: `usa-form-nav__item--current`
- Status modifiers: `usa-form-nav__item--completed`, `usa-form-nav__item--locked`
- Error badge: `usa-badge usa-badge--error`

## Test Scenarios (Given/When/Then)

**Scenario: Current section highlighted**
- Given: `currentSectionId="personal-info"`; section with that ID exists
- When: rendered
- Then: personal-info section has active styling; `aria-current="step"`

**Scenario: Completed section is linked**
- Given: section `{id:'contact', status:'completed'}`
- When: rendered
- Then: section label is an `<a>` element; clicking fires `onNavigate('contact')`

**Scenario: Locked section not linked**
- Given: section `{id:'submit', status:'locked'}`
- When: rendered
- Then: section label is `<span>` not `<a>`; no click interaction

**Scenario: Error badge on section with errors**
- Given: section `{id:'income', status:'in-progress', errorCount:2}`
- When: rendered
- Then: error badge showing "2" visible; sr-only text "2 errors"

**Scenario: onNavigate fires on section click**
- Given: `onNavigate` spy; completed section
- When: user clicks section label
- Then: `onNavigate('sectionId')` called

**Scenario: Locked section — onNavigate NOT fired**
- Given: `onNavigate` spy; locked section
- When: user clicks locked section
- Then: `onNavigate` not called

**Scenario: Subsections render indented**
- Given: section with two subsections
- When: rendered
- Then: subsections appear as nested `<ol>` inside parent section `<li>`

**Scenario: nav landmark with label**
- Given: `heading="Application sections"`
- When: accessibility tree inspected
- Then: `<nav aria-label="Application sections">` present

## Edge Cases
- All sections `locked`: nav renders but nothing is navigable — valid initial state before any section is unlocked
- `subsections` more than 1 level deep: only first level of nesting rendered; deeper levels ignored with console.warn
- `not-started` section navigability: component renders link always for not-started; consumer may set `locked` instead to prevent premature navigation
