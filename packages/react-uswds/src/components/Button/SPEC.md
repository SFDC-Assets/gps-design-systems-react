# Button

## User Story

As a site visitor, I want clearly styled interactive elements so that I can take actions or navigate to other pages with confidence about what will happen.

## Domain Subcomponents

- **VariantResolver** — normalizes the `variant` prop against a whitelist and falls back to `"default"` for unknown values
- **LinkButton** — renders an `<a>` element styled as a button when `href` is provided, using `aria-disabled` instead of the native `disabled` attribute
- **NativeButton** — renders a `<button>` element with the native `disabled` attribute and configurable `type`

## Task List

### Rendering

| #   | Task                                             | Test(s)                                      |
| --- | ------------------------------------------------ | -------------------------------------------- |
| 1   | Renders a DOM node with `usa-button` class       | `it("renders without crashing")`             |
| 2   | Default element is a `<button>`                  | `it("renders a <button> by default")`        |
| 3   | Applies the base `usa-button` class              | `it("has the usa-button class")`             |
| 4   | Renders an `<a>` element when `href` is provided | `it("renders an <a> when href is provided")` |
| 5   | Renders children nodes inside the element        | `it("renders children")`                     |

### Props / Variants

| #   | Task                                                      | Test(s)                                                            |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------ |
| 1   | Applies `usa-button--secondary` for `variant="secondary"` | `it("applies secondary variant class")`                            |
| 2   | Applies `usa-button--big` for `size="big"`                | `it("applies big size class")`                                     |
| 3   | Falls back to `"default"` for invalid variant values      | No explicit test -- verified implicitly via variant resolver logic |
| 4   | Falls back to `""` for invalid size values                | No explicit test -- verified implicitly via size resolver logic    |

### State & Interactions

| #   | Task                                                                        | Test(s)                                                                       |
| --- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | Native button is disabled via the `disabled` attribute                      | `it("disables the button when disabled=true")`                                |
| 2   | Disabled native button does not fire onClick                                | `it("does not fire onClick when button is disabled")`                         |
| 3   | Disabled link button uses `aria-disabled="true"` and calls `preventDefault` | No explicit assertion on `preventDefault`; link disabled behavior is implicit |

### Event Callbacks

| #   | Task                             | Test(s)                            |
| --- | -------------------------------- | ---------------------------------- |
| 1   | Fires `onClick` handler on click | `it("fires onClick when clicked")` |

### Edge Cases

| #   | Task                                                      | Test(s)                                                        |
| --- | --------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Renders with no props (empty label, no crash)             | `it("renders without crashing")`                               |
| 2   | Invalid variant string does not produce a malformed class | No explicit invalid-variant test -- logic covered by Set guard |

### Accessibility

| #   | Task                                                                                                    | Test(s)                                                                   |
| --- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | `ariaLabel` overrides the accessible name                                                               | `it("uses ariaLabel when provided")`                                      |
| 2   | No axe violations for a standard button                                                                 | `it("has no axe accessibility violations")`                               |
| 3   | Link button uses `aria-disabled` instead of native disabled                                             | Covered implicitly by link rendering path                                 |
| 4   | `aria-label` is omitted (not empty string) when not provided                                            | No explicit test -- logic uses `ariaLabel \|\| undefined`                 |
| 5   | `focusable="false"` is not needed for buttons but link buttons should remain in tab order when disabled | No explicit test -- USWDS pattern relies on `aria-disabled` keeping focus |
