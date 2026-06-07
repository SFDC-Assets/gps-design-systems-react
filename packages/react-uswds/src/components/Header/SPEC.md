# Header

## User Story

As a site visitor, I want a consistent top-of-page header with the agency identity and mobile navigation toggle so that I can orient myself and access the navigation on any device.

## Domain Subcomponents

- **Logo/Agency name** — Renders agency identity as either text or an image wrapped in a link to `agencyUrl`.
- **Menu button** — Mobile navigation toggle that controls overlay visibility and communicates expanded state via `aria-expanded`.
- **Overlay** — Semi-transparent backdrop that appears when the mobile nav is open.
- **Desktop breakpoint listener** — Resets `navOpen` state when viewport crosses 1024px, preventing stale aria state after resize.

## Task List

### Rendering

| #   | Task                                                  | Test(s)                                                            |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------ |
| 1   | Renders the header element with `usa-header` class    | `it("renders without crashing")`, `it("has the usa-header class")` |
| 2   | Renders agency name as a link with correct href       | `it("renders the agency name as a link")`                          |
| 3   | Renders a logo image when `agencyLogoSrc` is provided | `it("renders a logo image when agencyLogoSrc is provided")`        |
| 4   | Renders the Menu button                               | `it("renders the Menu button")`                                    |
| 5   | Renders the nav slot content                          | `it("renders the nav slot")`                                       |

### Props / Variants

| #   | Task                                                              | Test(s)                                                     |
| --- | ----------------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | `agencyName` sets link title and aria-label                       | `it("renders the agency name as a link")`                   |
| 2   | `agencyLogoSrc`/`agencyLogoAlt` renders img with correct alt text | `it("renders a logo image when agencyLogoSrc is provided")` |
| 3   | `agencyUrl` sets the logo link href (defaults to `/`)             | `it("renders the agency name as a link")`                   |
| 4   | `nav` ReactNode is rendered inside the nav container              | `it("renders the nav slot")`                                |

### State & Interactions

| #   | Task                                                | Test(s)                                                                                    |
| --- | --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1   | Menu button starts with `aria-expanded="false"`     | `it("Menu button starts with aria-expanded=false")`                                        |
| 2   | Clicking Menu button sets `aria-expanded="true"`    | `it("clicking Menu button sets aria-expanded=true")`                                       |
| 3   | Overlay gains `is-visible` class when nav is open   | `it("overlay div gains is-visible class when nav is open")`                                |
| 4   | Desktop breakpoint crossing resets navOpen to false | -- No test -- the effect uses `window.matchMedia` which is not exercised in the test suite |

### Edge Cases

| #   | Task                                                  | Test(s)                                                                                |
| --- | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 1   | Renders without any props (all defaults)              | `it("renders without crashing")`                                                       |
| 2   | LWS membrane failure in matchMedia is caught silently | -- No test -- defensive try/catch prevents thrown errors but behaviour is not asserted |

### Accessibility

| #   | Task                                               | Test(s)                                                 |
| --- | -------------------------------------------------- | ------------------------------------------------------- |
| 1   | No axe violations in default rendering             | `it("has no axe accessibility violations")`             |
| 2   | Menu button has `aria-controls="usa-nav"`          | -- Tested implicitly via source; no dedicated assertion |
| 3   | Agency link has `aria-label` matching `agencyName` | `it("renders the agency name as a link")`               |

-- Gap marking --

- The desktop breakpoint listener (`matchMedia`) resets `navOpen` on resize crossing 1024px. This is a USWDS requirement to keep aria-expanded in sync. There is no test asserting this behaviour.
