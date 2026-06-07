# SiteAlert

## User Story

As a site visitor, I want to see a prominent site-wide alert at the top of the page so that I am immediately aware of emergencies, planned outages, or other important information affecting all users.

## Domain Subcomponents

- **SiteAlertVariant** — Encodes three severity levels (info, warning, emergency) that control CSS modifiers and ARIA live-region roles.
- **Dismiss behavior** — Manages a dismissed/visible boolean state; on dismiss, focus is moved to the section element before removal to prevent focus loss.
- **Sanitized body** — Accepts pre-rendered HTML and sanitizes through DOMPurify before DOM injection to prevent XSS.

## Task List

### Rendering

| #   | Task                                                    | Test(s)                                                                     |
| --- | ------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | Renders a section with `usa-site-alert` root class      | `it("renders without crashing")`, `it("has the usa-site-alert root class")` |
| 2   | Renders heading text inside h3.usa-alert\_\_heading     | `it("renders heading text")`                                                |
| 3   | Renders sanitized body HTML via dangerouslySetInnerHTML | `it("renders body HTML via dangerouslySetInnerHTML")`                       |
| 4   | Renders children inside the alert body                  | `it("renders children")`                                                    |
| 5   | Body text renders inside `<p class="usa-alert__text">`  | `it("[ALT-1] body renders as p.usa-alert__text")`                           |

### Props / Variants

| #   | Task                                                          | Test(s)                                                     |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | Defaults to info variant (usa-site-alert--info)               | `it("defaults to info variant")`                            |
| 2   | Applies warning variant class                                 | `it("applies warning variant class")`                       |
| 3   | Does not show dismiss button when dismissible=false (default) | `it("does not show dismiss button when dismissible=false")` |
| 4   | Shows dismiss button when dismissible=true                    | `it("shows dismiss button when dismissible=true")`          |
| 5   | Emergency variant class applied                               | (no dedicated test for emergency class)                     |
| 6   | slim and noIcon modifier classes applied                      | (no dedicated test for slim/noIcon)                         |

### State & Interactions

| #   | Task                                                 | Test(s)                                           |
| --- | ---------------------------------------------------- | ------------------------------------------------- |
| 1   | Clicking close button removes the alert from the DOM | `it("dismisses the alert on close button click")` |
| 2   | Alert remains visible until explicitly dismissed     | `it("renders without crashing")`                  |

### Event Callbacks

| #   | Task                                             | Test(s)                                     |
| --- | ------------------------------------------------ | ------------------------------------------- |
| 1   | Fires onUswdsdismiss when the alert is dismissed | `it("fires onUswdsdismiss when dismissed")` |

### Validation / Error Handling

| #   | Task                                                              | Test(s)                                            |
| --- | ----------------------------------------------------------------- | -------------------------------------------------- |
| 1   | Strips `<script>` tags from body content (DOMPurify sanitization) | `it("strips <script> tags from body (DOMPurify)")` |

### Edge Cases

| #   | Task                                                                    | Test(s)                                             |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------- |
| 1   | Falls back to "info" for invalid variant values                         | (implicit in source validation, no dedicated test)  |
| 2   | Focus moves to section element on dismiss to prevent focus loss to body | (no dedicated test for focus management on dismiss) |

### Accessibility

| #   | Task                                                                                            | Test(s)                                                 |
| --- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Uses role=alert for warning and emergency variants (assertive)                                  | `it("uses role=alert for warning variant (assertive)")` |
| 2   | Uses role=status for info variant (polite)                                                      | `it("uses role=status for info variant (polite)")`      |
| 3   | Outer live-region div is always in the DOM so screen readers register it before content appears | (architectural decision; no dedicated test)             |
| 4   | Close button has aria-label="Close alert"                                                       | `it("shows dismiss button when dismissible=true")`      |
| 5   | No axe violations                                                                               | `it("has no axe accessibility violations")`             |
| 6   | Focus restored to section ref on dismiss before DOM removal                                     | (no dedicated test for focus restore on dismiss)        |

## Spec Conformance

- **ALT-1**: Body text is wrapped in `<p class="usa-alert__text">` rather than a `<div>`, matching the USWDS HTML pattern. The `<p>` element preserves correct block-level semantics expected by USWDS styles and screen readers.
