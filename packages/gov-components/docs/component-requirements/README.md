# Component Requirements Index

**83 component requirement files** for `@gov-ido/gov-components`. All styling and behavior targets USWDS 3.x conventions. Components marked ✅ in the plan are covered by `@sfgps-ds/react-uswds` and are not documented here.

Each file contains: Overview, Props API, Behavior Specifications (Rendering / Interactions / States / Accessibility / USWDS Conventions), Test Scenarios (Given/When/Then, minimum 8 per component), and Edge Cases.

---

## Composition Relationships

Several components are designed to be built by composing simpler ones. Build base components first.

```
NotificationBanner          ← base service banner
  └── MaintenanceBanner     ← composes NotificationBanner + time-formatting logic

CompoundSearch              ← base search form
  └── HeroSearch            ← composes CompoundSearch + hero layout shell

Tile                        ← base navigation tile
  └── PersonaSelector       ← composes Tile (navigate mode) in a managed grid

FiltersPanel  ←──────────── used together on search results pages
ResultsBar    ←────────────
```

> **Renamed:** `SegmentedProgressBar` → **`StepProgressBar`** to avoid confusion with the interactive `SegmentedControl`. Both have "segmented" visual structure but different purposes: `StepProgressBar` is display-only progress; `SegmentedControl` is a user-input toggle.

---

## Page Structure & Chrome

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [gov-banner.md](gov-banner.md) | `GovBanner` | P0 | Expandable "official website" strip |
| [phase-banner.md](phase-banner.md) | `PhaseBanner` | P2 | Alpha/Beta/Live service maturity strip |
| [maintenance-banner.md](maintenance-banner.md) | `MaintenanceBanner` | P1 | Composes `NotificationBanner` |
| [cookie-banner.md](cookie-banner.md) | `CookieBanner` | P1 | Full consent management |
| [masthead.md](masthead.md) | `Masthead` | P2 | Gov branding bar above functional header |

## Navigation

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [on-this-page.md](on-this-page.md) | `OnThisPage` | P2 | Auto-generates jump links from H2s |
| [back-link.md](back-link.md) | `BackLink` | P2 | Single back nav; integrates browser history |
| [login-link.md](login-link.md) | `LoginLink` | P1 | Identity provider selection list |
| [subdomain-language-selector.md](subdomain-language-selector.md) | `SubdomainLanguageSelector` | P2 | Navigates to translated subdomains (not Google Translate) |
| [accessibility-control-panel.md](accessibility-control-panel.md) | `AccessibilityControlPanel` | P3 | Text size / contrast / dark mode / chatbot toggles |

## Content Display

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [tile.md](tile.md) | `Tile` | P1 | Full-surface nav tile; base for `PersonaSelector` |
| [persona-selector.md](persona-selector.md) | `PersonaSelector` | P2 | Composes `Tile`; adds grid + expand + filter mode |
| [service-list-item.md](service-list-item.md) | `ServiceListItem` | P1 | Authenticated citizen dashboard card |
| [case-card.md](case-card.md) | `CaseCard` | P2 | Case management record card |
| [stat-tile.md](stat-tile.md) | `StatTile` | P1 | Prominent metric display; replaces `keyMetric` LWC |
| [summary-list.md](summary-list.md) | `SummaryList` | P1 | "Check your answers" key-value list |
| [callout.md](callout.md) | `Callout` | P1 | Persistent editorial highlight box |
| [download.md](download.md) | `Download` | P1 | File download link with type/size metadata |
| [segmented-control.md](segmented-control.md) | `SegmentedControl` | P2 | User-input view toggle (list/grid/map) |
| [application-status-timeline.md](application-status-timeline.md) | `ApplicationStatusTimeline` | P1 | Workflow state tracker for submitted records |

## Notifications & Feedback

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [status-badge.md](status-badge.md) | `StatusBadge` | P0 | 11-status government vocabulary with semantic colors |
| [notification-banner.md](notification-banner.md) | `NotificationBanner` | P1 | Base service-level banner; composed by `MaintenanceBanner` |
| [toast.md](toast.md) | `Toast` | P2 | Auto-dismissing API feedback; portal-rendered |
| [expandable-alert.md](expandable-alert.md) | `ExpandableAlert` | P2 | Alert with collapsible detail section |
| [critical-alert.md](critical-alert.md) | `CriticalAlert` | P1 | Non-dismissible safety-critical alert |
| [confirmation-panel.md](confirmation-panel.md) | `ConfirmationPanel` | P1 | Post-submission success panel with reference number |
| [drawer.md](drawer.md) | `Drawer` | P2 | Side panel with focus trap |
| [page-feedback.md](page-feedback.md) | `PageFeedback` | P3 | Thumbs/rating widget + optional follow-up |
| [external-link-modal.md](external-link-modal.md) | `ExternalLinkModal` | P2 | Interstitial warning before off-site navigation |

## Forms

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [error-summary.md](error-summary.md) | `ErrorSummary` | P1 | Page-top aggregate form error list with field links |
| [password-input.md](password-input.md) | `PasswordInput` | P1 | Password field with show/hide toggle |
| [step-progress-bar.md](step-progress-bar.md) | `StepProgressBar` | P2 | Slim multi-step bar; *renamed from SegmentedProgressBar* |
| [task-list.md](task-list.md) | `TaskList` | P1 | Multi-session task checklist (non-linear) |
| [save-in-progress.md](save-in-progress.md) | `SaveInProgressNotice` | P1 | Autosave status with timestamp + "Finish later" |
| [prefill-notice.md](prefill-notice.md) | `PrefillNotice` | P1 | Notice that fields were auto-filled from a data source |
| [statement-of-truth.md](statement-of-truth.md) | `StatementOfTruth` | P1 | Legal attestation: typed name + certification checkbox |
| [hint-expander.md](hint-expander.md) | `HintExpander` | P2 | Inline expandable help within a form field |
| [compound-search.md](compound-search.md) | `CompoundSearch` | P1 | Dual-field search form; base for `HeroSearch` |
| [hero-search.md](hero-search.md) | `HeroSearch` | P1 | Hero section composing `CompoundSearch` |
| [filters-panel.md](filters-panel.md) | `FiltersPanel` | P1 | Filter input panel; used with `ResultsBar` |
| [results-bar.md](results-bar.md) | `ResultsBar` | P2 | Result count + sort + view toggle; used with `FiltersPanel` |

## Government-Specific

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [exit-this-page.md](exit-this-page.md) | `ExitThisPage` | P2 | Escape button for sensitive services; keyboard shortcut |
| [multi-channel-contact.md](multi-channel-contact.md) | `MultiChannelContact` | P1 | Phone/TTY/online/in-person channel block |
| [phone-number.md](phone-number.md) | `PhoneNumber` | P1 | Tel/TTY/SMS/extension typed display |
| [eligibility-filter.md](eligibility-filter.md) | `EligibilityFilter` | P1 | Self-ID eligibility categories before filtering |
| [service-finder-wizard.md](service-finder-wizard.md) | `ServiceFinderWizard` | P2 | Multi-step routing wizard to correct service |
| [virtual-queue-entry.md](virtual-queue-entry.md) | `VirtualQueueEntry` | P3 | Join virtual queue for in-person services |
| [contact-timeline.md](contact-timeline.md) | `ContactTimeline` | P2 | Chronological case contact history |
| [interactive-map.md](interactive-map.md) | `InteractiveMap` | P2 | Leaflet map with markers, regions; replaces `ps2BaseMap` LWC |
| [event-calendar.md](event-calendar.md) | `EventCalendar` | P3 | Calendar/list view of government events |
| [data-charts.md](data-charts.md) | `DataCharts` | P3 | Bar/Line/Pie chart wrappers with accessible table fallback |
| [spinner.md](spinner.md) | `Spinner` | P1 | Loading animation; replaces `myLoadingScreen` LWC |

## Content (Media, Editorial, Legal)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [figure.md](figure.md) | `Figure` | P2 | Image + caption semantic unit |
| [responsive-media.md](responsive-media.md) | `ResponsiveMedia` | P2 | Aspect-ratio wrapper for video/iframes |
| [video-embed.md](video-embed.md) | `VideoEmbed` | P2 | HTML5 video player; replaces `basicMp4Player` LWC |
| [youtube-embed.md](youtube-embed.md) | `YouTubeEmbed` | P2 | Privacy-enhanced facade YouTube embed; replaces `basicYouTubePlayer` LWC |
| [article-layout.md](article-layout.md) | `ArticleLayout` | P2 | Editorial article container with heading, dates, tags, share |
| [highlight.md](highlight.md) | `Highlight` | P3 | Large left-bordered typographic emphasis block |
| [quote.md](quote.md) | `Quote` | P3 | Pull-quote with attribution and source link |
| [content-block.md](content-block.md) | `ContentBlock` | P2 | Reading-mode prose container with max-width constraint |
| [legal-regulation-display.md](legal-regulation-display.md) | `LegalRegulationDisplay` | P3 | Regulation number, dates, bulletin citations |
| [card-carousel.md](card-carousel.md) | `CardCarousel` | P3 | Horizontal scrolling card row with prev/next |

## Forms (Additional)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [number-input.md](number-input.md) | `NumberInput` | P2 | Numeric input with optional stepper buttons |
| [input-mask.md](input-mask.md) | `InputMask` | P1 | Phone/SSN/ZIP/EIN/date formatting masks |
| [toggle-switch.md](toggle-switch.md) | `ToggleSwitch` | P1 | Immediate-effect on/off toggle (settings) |
| [progress-circle.md](progress-circle.md) | `ProgressCircle` | P3 | Circular progress indicator |
| [form-navigation.md](form-navigation.md) | `FormNavigation` | P2 | Sidebar section map for complex multi-section forms |
| [privacy-agreement.md](privacy-agreement.md) | `PrivacyAgreement` | P1 | Privacy Act checkbox (legally required) |
| [eligibility-filter.md](eligibility-filter.md) | `EligibilityFilter` | P1 | (see Government-Specific above) |

## Notifications (Additional)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [popover.md](popover.md) | `Popover` | P2 | Click-triggered contextual overlay |
| [toggletip.md](toggletip.md) | `Toggletip` | P2 | Button-triggered info overlay; accessible Tooltip alternative |

## Navigation (Additional)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [direction-links.md](direction-links.md) | `DirectionLinks` | P2 | Prev/Next/Up/Down page navigation pair |
| [gov-sso-button.md](gov-sso-button.md) | `GovSSOButton` | P1 | Login.gov / ID.me / CAC branded sign-in button |

## Data Display (Additional)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [dot-badge.md](dot-badge.md) | `DotBadge` / `NumberBadge` | P2 | Notification dot/count overlay on nav items |
| [avatar.md](avatar.md) | `Avatar` | P2 | User identity: photo or initials fallback |
| [trending-services.md](trending-services.md) | `TrendingServices` | P3 | Popularity-ranked service link list |
| [date-modified.md](date-modified.md) | `DateModified` | P2 | "Last updated" timestamp at page bottom |
| [social-share.md](social-share.md) | `SocialShare` | P3 | Share buttons: Twitter/Facebook/LinkedIn/email/copy |

## From LWC Org (Specific Replacements)

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [signature-capture.md](signature-capture.md) | `SignatureCapture` | P2 | Canvas signature; replaces `captureSignature` LWC |
| [intake-flyout.md](intake-flyout.md) | `IntakeFlyout` | P2 | Multi-step account/contact creation flyout; replaces `cfCreate*` LWC family |
| [participant-display.md](participant-display.md) | `ParticipantDisplay` | P2 | Case participant table; replaces `displayCaseParticipants` LWC |

## Utilities / Composition

| File | Component | Priority | Notes |
|------|-----------|----------|-------|
| [support-list.md](support-list.md) | `SupportList` | P2 | "Get help" resource list |
| [utility-list.md](utility-list.md) | `UtilityList` | P2 | Footer utility navigation (privacy, accessibility, etc.) |
| [follow.md](follow.md) | `Follow` | P3 | Newsletter signup + social media follow block |

---

## Build Order (dependency-aware)

Build base components before components that compose them:

1. `StatusBadge` — used by ServiceListItem, CaseCard, TaskList, ApplicationStatusTimeline
2. `NotificationBanner` — composed by MaintenanceBanner
3. `CompoundSearch` — composed by HeroSearch; exports `SearchField` type
4. `Tile` — composed by PersonaSelector
5. `Spinner` — used by CompoundSearch, SaveInProgressNotice, Toast
6. All remaining P1 components in parallel
7. All P2 components

---

## Testing Requirements

Each requirement file specifies minimum 8 Given/When/Then test scenarios. Framework: **Vitest** + **@testing-library/react** + **jest-axe**. Every component must:

1. Pass all documented test scenarios
2. Pass `axe(container)` with zero violations
3. Pass keyboard-only navigation (Tab, Enter, Space, Escape, arrow keys as applicable)
4. Render correctly at 400% browser zoom
5. Respect `prefers-reduced-motion` for animated components: `Spinner`, `Toast`, `Drawer`
