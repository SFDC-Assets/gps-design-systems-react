# Alert

## User Story

As a user, I want to be notified of important system status, warnings, errors, or confirmations so that I can take appropriate action or gain confidence that an action completed successfully.

## Domain Subcomponents

- **AlertVariant** — Maps five severity levels (info, warning, error, success, emergency) to CSS modifier classes and ARIA live-region roles.
- **HeadingLevel** — Allows the heading tag (h2-h6) to be configured to maintain proper document outline hierarchy.
- **Sanitized body** — Accepts pre-rendered HTML and runs it through DOMPurify before injecting into the DOM, preventing XSS while supporting rich admin-authored content.

## Task List

### Rendering

| #   | Task                                                    | Test(s)                                                                |
| --- | ------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Renders a container with `usa-alert` root class         | `it("renders without crashing")`, `it("has the usa-alert root class")` |
| 2   | Renders heading text inside `usa-alert__heading`        | `it("renders heading text")`                                           |
| 3   | Renders sanitized body HTML via dangerouslySetInnerHTML | `it("renders body HTML via dangerouslySetInnerHTML")`                  |
| 4   | Renders children inside the alert body                  | `it("renders children")`                                               |
| 5   | Body text renders inside `<p class="usa-alert__text">`  | `it("[ALT-1] body renders as p.usa-alert__text")`                      |

### Props / Variants

| #   | Task                                                    | Test(s)                                                |
| --- | ------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Defaults to info variant (usa-alert--info)              | `it("defaults to info variant")`                       |
| 2   | Applies the correct variant class for each variant      | `it("applies the correct variant class")`              |
| 3   | Adds usa-alert--slim class when slim=true               | `it("adds usa-alert--slim class when slim=true")`      |
| 4   | Adds usa-alert--no-icon class when noIcon=true          | `it("adds usa-alert--no-icon class when noIcon=true")` |
| 5   | Uses the specified headingLevel (e.g., h3)              | `it("uses the specified headingLevel")`                |
| 6   | Falls back to "info" variant for invalid variant values | (implicit in source validation, no dedicated test)     |
| 7   | Falls back to "h4" for invalid headingLevel values      | (implicit in source validation, no dedicated test)     |

### Validation / Error Handling

| #   | Task                                                              | Test(s)                                            |
| --- | ----------------------------------------------------------------- | -------------------------------------------------- |
| 1   | Strips `<script>` tags from body content (DOMPurify sanitization) | `it("strips <script> tags from body (DOMPurify)")` |

### Edge Cases

| #   | Task                                                  | Test(s)                                       |
| --- | ----------------------------------------------------- | --------------------------------------------- |
| 1   | Renders correctly with no props at all (all defaults) | `it("renders without crashing")`              |
| 2   | Omits heading element when heading prop is empty      | (implicit in source logic, no dedicated test) |
| 3   | Omits body element when body prop is empty            | (implicit in source logic, no dedicated test) |

### Accessibility

| #   | Task                                                                           | Test(s)                                     |
| --- | ------------------------------------------------------------------------------ | ------------------------------------------- |
| 1   | Uses role=alert for error and emergency variants (assertive announcement)      | `it("uses role=alert for error variant")`   |
| 2   | Uses role=status for info, warning, and success variants (polite announcement) | `it("uses role=status for info variant")`   |
| 3   | No axe violations                                                              | `it("has no axe accessibility violations")` |
| 4   | Warning variant uses role=status (polite)                                      | (source uses role=status for warning)       |
| 5   | Emergency variant uses role=alert (assertive)                                  | (no dedicated test for emergency role)      |

## Spec Conformance

- **ALT-1**: Body text is wrapped in `<p class="usa-alert__text">` rather than a `<div>`, matching the USWDS HTML pattern. The `<p>` element preserves correct block-level semantics expected by USWDS styles and screen readers.
