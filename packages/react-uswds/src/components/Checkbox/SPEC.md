# Checkbox

## User Story

As a form user, I want a single boolean checkbox with optional tile styling and indeterminate state so that I can make binary selections with clear visual and programmatic feedback.

## Domain Subcomponents

- **Controlled value / onChange pattern** — The component is fully controlled: `checked` is rendered from props and `onChange` fires with `{ value, checked }` on every toggle.
- **Label association (htmlFor / input id)** — A `<label>` with `htmlFor` pointing to a generated unique checkbox `id` ensures assistive technology can announce the field name.
- **Help text (hint) and aria-describedby linkage** — Not implemented for Checkbox; USWDS checkbox uses label description within the label element instead of a separate hint div.
- **Validation API: checkValidity, reportValidity, setCustomValidity via forwardRef** — The imperative handle exposes stub validation methods (always returns true) since a single checkbox typically has no required constraint.
- **Error state: error message display, aria-invalid, usa-input--error class** — Not implemented; the component has no error rendering path. Validation is deferred to the parent form or checkbox group.
- **Disabled state** — The `disabled` prop is forwarded to the native `<input type="checkbox">` element, disabling user interaction.
- **Tile variant** — The `tile` prop adds USWDS tile classes (`usa-checkbox--tile`, `usa-checkbox__input--tile`) for the card-style presentation.
- **Indeterminate state** — The `indeterminate` prop sets the DOM `indeterminate` property imperatively via a ref, since it has no HTML attribute equivalent.

## Task List

### Rendering

| #   | Task                                           | Test(s)                                             |
| --- | ---------------------------------------------- | --------------------------------------------------- |
| 1   | Renders a native checkbox with role="checkbox" | `it("renders without crashing with minimal props")` |
| 2   | Renders the controlled checked state           | `it("renders controlled checked state")`            |

### Props / Variants

| #   | Task                                                 | Test(s)                                                                                |
| --- | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 1   | `tile` prop applies tile wrapper and input classes   | -- No test -- implementation adds `usa-checkbox--tile` and `usa-checkbox__input--tile` |
| 2   | `indeterminate` prop sets DOM indeterminate property | `it("indeterminate prop sets the indeterminate property on the native input")`         |
| 3   | `value` prop is set on the native input element      | -- No test -- implementation passes `value` to native input                            |
| 4   | `fieldName` prop is set as the `name` attribute      | -- No test -- implementation passes `fieldName` as `name`                              |

### State & Interactions

| #   | Task                                                                                | Test(s)                                                           |
| --- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Fires onChange with `{ value, checked: true }` when clicked (unchecked to checked)  | `it("fires onChange with { value, checked: true } when clicked")` |
| 2   | Fires onChange with `{ value, checked: false }` when clicked (checked to unchecked) | `it("fires onChange with checked: false when unchecking")`        |

### Event Callbacks

| #   | Task                                                 | Test(s)                                                           |
| --- | ---------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Calls `onChange` with `{ value, checked }` on change | `it("fires onChange with { value, checked: true } when clicked")` |

### Validation / Error Handling

| #   | Task                                 | Test(s)                                                  |
| --- | ------------------------------------ | -------------------------------------------------------- |
| 1   | `checkValidity` always returns true  | `it("checkValidity always returns true")`                |
| 2   | `reportValidity` always returns true | `it("reportValidity always returns true")`               |
| 3   | `setCustomValidity` is a no-op       | -- No dedicated test -- implementation is empty function |

### Edge Cases

| #   | Task                                                              | Test(s)                                                                       |
| --- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1   | Toggling `indeterminate` prop on and off updates the DOM property | -- No test -- implementation uses useEffect with `[indeterminate]` dependency |

### Accessibility

| #   | Task                                                   | Test(s)                                                                        |
| --- | ------------------------------------------------------ | ------------------------------------------------------------------------------ |
| 1   | Label is associated to checkbox via `htmlFor`/`id`     | `it("renders label text and links it to the checkbox via htmlFor/id")`         |
| 2   | Disabled prop disables the native checkbox             | `it("disabled prop makes the native checkbox disabled")`                       |
| 3   | No axe violations                                      | `it("has no axe accessibility violations")`                                    |
| 4   | Indeterminate state is exposed to assistive technology | `it("indeterminate prop sets the indeterminate property on the native input")` |

### Gaps

- Tile variant visual classes: no test asserts the `usa-checkbox--tile` class is applied. `-- No test -- [assert wrapper has class usa-checkbox--tile when tile=true]`
- `aria-invalid` is not implemented on the checkbox; USWDS does not require it for standalone checkboxes, but a checkbox group with a required constraint would need error handling at the group level.
- Required checkbox validation: USWDS supports required checkboxes (e.g., "Accept terms") but the current implementation always returns true from validation. `-- No test -- [assert required checkbox that is unchecked fails validation]`
- Help text / description: USWDS supports a `usa-checkbox__label-description` span for tile checkboxes but this component does not expose a `helpText` prop. `-- No test -- [assert tile checkbox can render a description span]`
