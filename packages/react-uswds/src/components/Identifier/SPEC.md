# Identifier

## User Story

As a government site visitor, I want to see standardized agency identity information including the parent agency, domain, and required regulatory links so that I can verify the site's official status and access mandated government resources.

## Domain Subcomponents

- **Masthead section** — Displays the parent agency logo and link, establishing visual identity.
- **Identity section** — Shows the site domain and a disclaimer linking to the parent agency.
- **Required links nav** — Navigation list of government-mandated links (e.g., accessibility, FOIA, privacy).
- **USA.gov section** — Optional footer linking to USA.gov for cross-government resource discovery.

## Task List

### Rendering

| #   | Task                                                       | Test(s)                                                                |
| --- | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | Renders the identifier wrapper with `usa-identifier` class | `it("renders without crashing")`, `it("has the usa-identifier class")` |
| 2   | Renders domain text                                        | `it("renders domain text")`                                            |
| 3   | Renders parent agency name as a link                       | `it("renders parent agency name")`                                     |
| 4   | Renders required links as list items with correct hrefs    | `it("renders required links")`                                         |
| 5   | Renders the USA.gov section by default                     | `it("renders the USA.gov section by default (showUsagov=true)")`       |

### Props / Variants

| #   | Task                                                                           | Test(s)                                                                |
| --- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| 1   | `parentAgencyLogoSrc` renders logo image with alt text from `parentAgencyName` | `it("renders agency logo image when parentAgencyLogoSrc is provided")` |
| 2   | Logo is hidden when `parentAgencyLogoSrc` is omitted                           | `it("does not render logo when parentAgencyLogoSrc is omitted")`       |
| 3   | `showUsagov=false` hides the USA.gov section                                   | `it("hides the USA.gov section when showUsagov=false")`                |
| 4   | `usagovLinkLabel` customises the USA.gov link text                             | `it("uses custom usagovLinkLabel")`                                    |
| 5   | `requiredLinks` array renders one list item per entry                          | `it("renders required links")`                                         |

### Edge Cases

| #   | Task                                                        | Test(s)                                                 |
| --- | ----------------------------------------------------------- | ------------------------------------------------------- |
| 1   | Renders without any props (all defaults, empty links array) | `it("renders without crashing")`                        |
| 2   | Empty `requiredLinks` array renders an empty `<ul>`         | -- Implied by default rendering; no dedicated assertion |

### Accessibility

| #   | Task                                                                 | Test(s)                                                   |
| --- | -------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | Masthead section has `aria-label` (defaults to "Agency identifier")  | -- Set in source; no dedicated assertion beyond axe check |
| 2   | Identity section has `aria-label` (defaults to "Agency description") | -- Set in source; no dedicated assertion beyond axe check |
| 3   | Required links nav has `aria-label` (defaults to "Important links")  | -- Set in source; no dedicated assertion beyond axe check |
| 4   | USA.gov section has `aria-label`                                     | -- Set in source; no dedicated assertion beyond axe check |
| 5   | No axe violations with domain and agency name provided               | `it("has no axe accessibility violations")`               |

-- Gap marking --

- No test asserts the custom `mastheadAriaLabel`, `identityAriaLabel`, `requiredLinksAriaLabel`, or `usagovAriaLabel` props override the default aria-label values on their respective sections.
- No test asserts the `identityPrefix` prop customises the disclaimer text.
- No test asserts the `usagovDescription` prop customises the description text.
- No test asserts the `usagovLinkUrl` prop customises the USA.gov link href.
