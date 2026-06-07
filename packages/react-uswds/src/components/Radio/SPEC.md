# Radio

## User Story

As a form user, I want a single radio button within a group with optional tile styling and description text so that I can make a mutually exclusive selection from a set of options.

## Domain Subcomponents

- **Controlled value / onChange pattern** — The component is fully controlled: `checked` is rendered from props and `onChange` fires with `{ value, checked: true }` when selected.
- **Label association (htmlFor / input id)** — A `<label>` with `htmlFor` pointing to a generated unique radio `id` ensures assistive technology can announce the option name.
- **Help text (hint) and aria-describedby linkage** — Optional `helpText` renders a `.usa-radio__label-description` span inside the label element (USWDS pattern for radio descriptions). No `aria-describedby` linkage is used; the description is within the label itself.
- **Validation API: checkValidity, reportValidity, setCustomValidity via forwardRef** — Not implemented. Radio is a simple functional component without forwardRef. Validation is expected at the radio group level.
- **Error state: error message display, aria-invalid, usa-input--error class** — Not implemented on individual radios; error handling belongs to the enclosing radio group / fieldset.
- **Disabled state** — The `disabled` prop is forwarded to the native `<input type="radio">` element, disabling user interaction.
- **Tile variant** — The `tile` prop adds USWDS tile classes (`usa-radio--tile`, `usa-radio__input--tile`) for the card-style presentation.

## Task List

### Rendering

| #   | Task                                     | Test(s)                                             |
| --- | ---------------------------------------- | --------------------------------------------------- |
| 1   | Renders a native radio with role="radio" | `it("renders without crashing with minimal props")` |
| 2   | Renders the controlled checked state     | `it("renders controlled checked state")`            |

### Props / Variants

| #   | Task                                                         | Test(s)                                                                          |
| --- | ------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 1   | `tile` prop applies tile wrapper and input classes           | -- No test -- implementation adds `usa-radio--tile` and `usa-radio__input--tile` |
| 2   | `helpText` prop renders a description span inside the label  | `it("renders helpText as a label description span")`                             |
| 3   | `value` prop is set on the native input element              | -- No test -- implementation passes `value` to native input                      |
| 4   | `fieldName` prop is set as the `name` attribute for grouping | -- No test -- implementation passes `fieldName` as `name`                        |

### State & Interactions

| #   | Task                                                        | Test(s)                                                           |
| --- | ----------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Fires onChange with `{ value, checked: true }` when clicked | `it("fires onChange with { value, checked: true } when clicked")` |

### Event Callbacks

| #   | Task                                                          | Test(s)                                                           |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Calls `onChange` with `{ value, checked: true }` on selection | `it("fires onChange with { value, checked: true } when clicked")` |

### Validation / Error Handling

| #   | Task                                      | Test(s)                                            |
| --- | ----------------------------------------- | -------------------------------------------------- |
| 1   | No validation API exposed (no forwardRef) | N/A -- by design, validation belongs to RadioGroup |

### Edge Cases

| #   | Task                                                                             | Test(s)                                                           |
| --- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Radio always fires `checked: true` (radios can only be selected, not deselected) | `it("fires onChange with { value, checked: true } when clicked")` |

### Accessibility

| #   | Task                                                | Test(s)                                                             |
| --- | --------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Label is associated to radio via `htmlFor`/`id`     | `it("renders label text and links it to the radio via htmlFor/id")` |
| 2   | Disabled prop disables the native radio             | `it("disabled prop makes the native radio disabled")`               |
| 3   | No axe violations (tested within a fieldset/legend) | `it("has no axe accessibility violations")`                         |
| 4   | Help text is accessible inside the label element    | `it("renders helpText as a label description span")`                |

### Gaps

- Tile variant visual classes: no test asserts the `usa-radio--tile` class is applied. `-- No test -- [assert wrapper has class usa-radio--tile when tile=true]`
- `fieldName` grouping: no test asserts that the `name` attribute groups radios correctly. `-- No test -- [assert multiple radios with same fieldName share the same name attribute]`
- Keyboard navigation within a radio group: USWDS expects arrow keys to cycle between radios in a group. This is native browser behavior via shared `name`, not component logic, but worth verifying. `-- No test -- [assert arrow key navigation cycles between grouped radios]`
- `aria-invalid` / error state: USWDS radio groups use a fieldset-level error message with `role="alert"`. Individual Radio has no error handling. `-- No test -- [assert RadioGroup wrapper shows error and aria-invalid on the group when validation fails]`
- Required group validation: no `required` prop or validation exists. `-- No test -- [assert a RadioGroup with required constraint fails validation when nothing is selected]`
