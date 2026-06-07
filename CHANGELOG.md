# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

> **Note:** Entries prior to the June 2026 architecture change reference a React-to-LWC bridge (`packages/react-bridge`, `sfGpsDsReactMount`, `loadScript`/`loadStyle` patterns). That approach was replaced by Salesforce's native React developer experience (UIBundle). Those entries are preserved as historical record.

---

## [Unreleased]

### Added

- `Tabs` component with WCAG-compliant tablist/tabpanel roles, aria-selected, keyboard navigation (Arrow keys, Home, End), and automatic activation pattern
- **`Form`** (`packages/react-uswds`) — thin `usa-form` wrapper with `noValidate` defaulting to true; standalone export for custom layouts.
- **`FormGroup`** (`packages/react-uswds`) — `usa-form-group` wrapper with `error` boolean for error-state modifier; standalone counterpart to the inline label/hint/error wiring built into field components.
- **`Label`** (`packages/react-uswds`) — standalone `usa-label` with optional required-marker `<abbr>` and `error` modifier.
- **`GridContainer`** (`packages/react-uswds`) — React wrapper for `grid-container` with `default`, `widescreen`, and `narrow` variant props.
- **`Grid`** (`packages/react-uswds`) — responsive grid column wrapper with `col`, `tablet`, `desktop` breakpoint props and `gap` support.
- **`ValidationChecklist`** (`packages/react-uswds`) — `usa-checklist` component for progressive validation feedback (password strength, requirement lists); props: `items: { id, label, valid }[]`.
- **`Link`** (`packages/react-uswds`) — accessible `usa-link` anchor with built-in `sanitizeHref()`, `external` prop (adds `target="_blank"`, `rel="noreferrer noopener"`, and screen-reader "opens in a new tab" announcement), and `externalIndicator` prop.
- **`docs/ADR-001-react-uswds-vs-trussworks.md`** — architectural decision record documenting nine deliberate deviations from TrussWorks `react-uswds` (D1: controlled inputs, D2: string callbacks, D3: JSON string props, D4: HTML sanitization, D5: Constraint Validation API refs, D6: LWS-safe focus management, D7: `headingLevel` props, D8: composed single-component API, D9: i18n/RTL), consequences, and gap remediation status.

### Security

- **Link sanitization — SEC-HREF-1 through SEC-HREF-7**: Seven `<a href>` props that accepted external/prop input now pass through `sanitizeHref()` to block `javascript:` and `data:` URI injection:
  - `ButtonGroup` (`btn.href`)
  - `Header` (`agencyUrl`)
  - `Hero` (`buttonHref`)
  - `Skipnav` (`href`)
  - `MultiChannelContact` (`ch.primary.href`, `ch.secondary.href`)
  - `PhoneNumber` (constructed `tel:`/`sms:` href)
  - `SocialShare` (`url` prop — sanitized once at component top, used throughout)
- **`sanitizeHref` — `sms:` protocol added to allowlist** (`gov-components`): `PhoneNumber`'s `sms:` hrefs are a legitimate government use case; `sms:` added to `SAFE_PROTOCOLS` set alongside `https:`, `http:`, `mailto:`, `tel:`
- **26 new `[SEC-4G]` tests** covering all seven sanitization sites: each verifies `javascript:` is blocked (returns `'#'`), `data:` is blocked, and the intended safe scheme passes through

### Changed — Build & Lint Enforcement

- **ESLint SB-1 — LWC virtual module ban**: `no-restricted-imports` rule added to all React source files (`.tsx`/`.ts`) blocking `@salesforce/apex/*`, `@salesforce/label/*`, `@salesforce/schema/*`, `@salesforce/user/*`, `@salesforce/client/*`, `@salesforce/featureFlag/*`, `@salesforce/customPermission/*`, `@salesforce/resourceUrl/*`, and `@salesforce/messageChannel/*` — these are LWC compile-time virtual modules that cannot be resolved by npm/bundler. Build fails on any import. `@salesforce/agentforce-conversation-client` is a real npm package and is not restricted.
- **ESLint PB-1 — react-bridge package boundary**: `packages/react-bridge/**` files are banned from importing `@sfgps-ds/react-uswds` or `@gov-ido/gov-components`. The platform adapter layer must remain design-system-agnostic.
- **ESLint SER-2 — JSON roundtrip ban**: `no-restricted-syntax` rule bans `JSON.parse(JSON.stringify(` calls in `react-bridge`; use `stripProxy()` instead, which correctly handles `Date`, `Map`, `Set`, and `BigInt` across the LWS proxy membrane.

### Fixed — State Management Integrity

- **Gateway cache key completeness** (`showcase/DataPage.tsx`): `currentPage` was tracked in state and wired to `<Pagination>` but absent from the TanStack Query key, causing stale cache hits on page navigation. Fixed: `['candidates', cycle, agency, currentPage]` key and `{ cycle, agency, page: currentPage }` params are now in sync.
- **Platform event handler purity** (`showcase/DataPage.tsx`): `onEvent` callback for `FecSyncComplete__e` contained a ternary branch and string-formatting logic, violating the pure-dispatcher contract. Refactored: `onEvent` now only calls `setLastSyncEvent(payload)` and `queryClient.invalidateQueries({ queryKey: ['candidates'] })`. Presentation logic (status message formatting) moved to a derived `const empMessage` in the render path. Raw event payload is now stored as `FecSyncCompletePayload | null` instead of a pre-formatted string.

### Added — Internationalization (react-i18next)

- **`packages/react-uswds`** — full `react-i18next` integration: isolated `i18next.createInstance()` with `NAMESPACE = 'react-uswds'`, `useI18n()` hook, `UswdsI18nProvider` with automatic locale wiring from `SfGpsDsUsGovContext.userLocale` (strips subtag: `'en-US'` → `'en'`)
- **`packages/gov-components`** — same pattern: `NAMESPACE = 'gov-components'`, `GovI18nProvider` with `locale` prop; wired from `?locale=` URL param in component-lab
- **26 components updated** with the `prop ?? t('key')` prop-override pattern — consumer props always win:
  - `react-uswds`: Alert, CharacterCount, Collection, Pagination, LanguageSelector, Input, InputMask, InputPrefixSuffix, PasswordToggle, Textarea, ComboBox, Select, FileInput, RangeInput, SiteAlert, Nav
  - `gov-components`: CookieBanner, PasswordInput, SubdomainLanguageSelector, YouTubeEmbed, GovBanner, IntakeFlyout, ExternalLinkModal, PrefillNotice
- **24 new `*.i18n.test.tsx` files** — one per updated component; each verifies French locale fixture strings render and that prop overrides win over translations
- `packages/react-uswds/src/locales/en.json` — canonical English strings for all i18n-updated components
- `packages/gov-components/src/locales/en.json` — same for gov-components (cookieBanner, passwordInput, subdomainLanguageSelector, youtubeEmbed, govBanner, intakeFlyout, externalLinkModal, prefillNotice)
- `apps/component-lab/src/main.tsx` — `?locale=<code>` URL param wires locale to both providers; e.g. `?locale=fr` for testing French strings

### Fixed — Accessibility (WCAG 2.2 Level A)

- **DatePicker** — `aria-haspopup` changed from `"true"` (which maps to `"menu"`) to `"dialog"` on the calendar toggle button (SC 4.1.2 Value)
- **DatePicker** — Month/year picker gridcells now carry `aria-selected` on the `<td role="gridcell">` element; `aria-pressed` on the child button removed (SC 4.1.2 Value)
- **Table** — Scrollable container gains `role="region"` and `aria-label` derived from the `caption` prop; falls back to "Scrollable table" (SC 4.1.2 Name)

### Fixed — Section 508 / i18n

- **DatePicker** — Reads `userLocale` from `AppConfigProvider` context; placeholder and calendar month headings are now locale-appropriate via `Intl.DateTimeFormat` (WCAG 3.3.2, 3.1.2)
- **ErrorSummary** — `ErrorItem` gains optional `lang` field; rendered as `lang` attribute on each error link; container `lang` derived when all errors share a language (WCAG 3.1.2 Language of Parts)
- **LanguageSelector** — New `dir` prop; `ArrowLeft`/`ArrowRight` key mapping inverted when `dir="rtl"` (WCAG 2.1.1 Keyboard)
- **StepIndicator** — New `dir` prop propagated to wrapper div and `<ol>` (WCAG 1.3.2 Meaningful Sequence)
- **ComboBox** — New `dir` prop propagated to root form-group and listbox `<ul>` (WCAG 1.3.2 Meaningful Sequence)

### Added

- 51 new tests: 6 WCAG a11y regression tests, 21 i18n/RTL gap tests (existing), 24 new component-level `*.i18n.test.tsx` files; react-uswds total 1,149 / gov-components total 1,755

### Docs

- README: third-party dependency table added for legal review — all runtime deps with exact version, SPDX license, role, and how each ships to end-users; license notes for `@uswds/uswds` multi-license structure, DOMPurify dual-license election, and Agentforce client proprietary terms
- README: all document-map links corrected from `./FOO.md` to `./docs/FOO.md` (were 404ing)
- `docs/CONTRIBUTING.md` removed (ghost duplicate of root `CONTRIBUTING.md`)
- `StrategicPlan.md` moved from repo root to `docs/STRATEGIC_PLAN.md` and committed
- `docs/BACKLOG.md` merged into `docs/STRATEGIC_PLAN.md` (known limitations section + updated backlog summary table); `BACKLOG.md` deleted
- `docs/SALESFORCE_LWR_SETUP.md` merged into `QUICKSTART.md` (IIFE/ESM callout, LWR CDN path note, `loadStyle` vs Head Markup explanation); `SALESFORCE_LWR_SETUP.md` deleted
- `docs/QUICKSTART.md`: stale component count (51 → 54), dead `packages/react-uswds/README.md` link removed from Next Steps
- `docs/12_FACTOR_ENABLEMENT_KIT_TRD.md`: external-audience orientation header added
- `docs/12_FACTOR_ENABLEMENT_KIT_TDD_GUIDE.md`: external-audience orientation header added
- `docs/ACC_SDK_INTEGRATION_PLAN.md` status header added noting all Priority 1 items shipped in v1.0.0
- `docs/STRATEGIC_PLAN.md`: backlog summary table updated (P0, P1-2 marked DONE; P3-1/P3-4 updated; DOC-1/DOC-2 rows added)

---

## [1.0.0] — 2026-06-10

### Added

**Platform & Bridge**
- `packages/react-bridge` — new dedicated package for design-system-agnostic LWC infrastructure
  - `sfGpsDsReactMount` — generic LWC that owns the `lwc:dom="manual"` React mount point
  - `lwcReactConfigLoader` — abstract base class coordinating `loadScript`/`loadStyle`/`@wire(getConfig)` with four abstract getters (`_bundleUrl`, `_assetsUrl`, `_bundleGlobalName`, `_assetsStylePath`)
  - `lwcConfigUtils` — `stripProxy`, `normalizeApexError`, `createFrontdoorScheduler`
- `stripProxy()` serializer replacing `JSON.parse(JSON.stringify())` — correctly handles `Date`, `Map`, `Set`, `BigInt`, and circular references across the LWS proxy membrane
- `BasePlatformConfigSchema` — design-system-agnostic Zod base schema; `AppConfigSchema` extends it with `agentforceAgentId`
- `useGatewayMutation` `idField` parameter — configurable record ID key (default `'id'`) for patch/delete operations
- `AgentforceWidget` sub-path export (`@sfgps-ds/react-uswds/agentforce`) — keeps ACC SDK out of the main bundle graph

**USWDS Components** (51 total)
- Tier 1: `Banner`, `Header`, `Footer`, `Hero`, `Section`, `Skipnav`
- Navigation: `Nav`, `Breadcrumb`, `Sidenav`, `InPageNav`, `Pagination`, `StepIndicator`
- Alerts: `Alert`, `SiteAlert`
- Content: `Card`, `CardGroup`, `Accordion`, `Modal`, `Table`, `Collection`, `MediaBlock`, `ProseBlock`, `SummaryBox`, `ProcessList`, `IconList`, `ErrorSummary`
- Atoms: `Button`, `ButtonGroup`, `Tag`, `Icon`, `Tooltip`, `Identifier`, `Search`
- Forms: `Input`, `Select`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Textarea`, `FileInput`, `RangeInput`, `CharacterCount`, `PasswordToggle`, `InputMask`, `InputPrefixSuffix`, `ComboBox`, `DatePicker`, `DateRangePicker`, `TimePicker`, `MemorableDate`
- Overlay: `LanguageSelector`, `SidePanel`
- Agentforce: `AgentforceWidget`

**Security**
- `safeHtml` — DOMPurify lazy initialization (LWS-safe), `FORCE_BODY` mXSS protection, prototype-pollution–resistant frozen config, `afterSanitizeAttributes` hook blocking `data:` URIs (SEC-1D)
- `sanitizeHref` — allowlist-based href sanitizer blocking `javascript:`, `data:`, null-byte prefix attacks
- `useAccStyleTokens` — USWDS CSS custom property → ACC SDK `StyleTokens` bridge

**Testing**
- 1128 Vitest unit tests across `react-uswds` (≥80% coverage enforced)
- 60 Vitest tests in `react-bridge` (bridge state machine, `stripProxy`, `createFrontdoorScheduler`)
- Playwright E2E suite — 57 local fixture specs + 130 live-org LWR specs

**Developer Experience**
- `AGENTS.md` — root + package-level AI agent guidance
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` — community health files
- Three reference examples (`examples/01-read-only-record`, `02-create-record-form`, `03-multi-step-wizard`)
- `npm run dev` — local Vite dev server, no org required

### Changed

- Monorepo restructure: single-package `@sfgps-ds/usgov-react` → `packages/react-bridge` + `packages/react-uswds`
- `lwcReactConfigLoader` now fully abstract — `_assetsStylePath` added as fourth required getter
- `dompurify` moved from `dependencies` to `peerDependencies`; externalized from tsup bundle
- `useUniqueId` migrated from `Math.random()` to `React.useId()` (SSR-safe, axe-core snapshot–safe)
- Error code default renamed `APEX_ERROR` → `GATEWAY_ERROR` in `normalizeApexError`
- `SidePanel` focus management: `document.activeElement` → explicit trigger ref (LWS-safe)
- `ComboBox` blur guard: `relatedTarget.closest()` → boolean `isSelectingRef` flag (LWS-safe)
- Repository renamed `ps-uswds-react` → `gps-design-systems-react`

### Fixed

- `ApexFrontdoorService` — `Auth.SessionManagement` now bypassed via `@TestVisible testSessionId` in test context; 100% Apex test pass rate restored
- `ExternalCaseControllerTest` — `AuraHandledException.getMessage()` `Script-thrown exception` guard applied
- 12 PMD violations resolved (empty catch blocks, missing ApexDoc, missing braces, suppressed intentional design complexity)
- Org-wide Apex coverage: 75% → 79%

---

## [0.1.0] — 2026-05-01

Initial internal release. Single-package USWDS 3.x component library for Salesforce Experience Cloud LWR.
