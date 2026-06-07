import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import { SfGpsDsUsGovProvider, UswdsI18nProvider } from '@sfgps-ds/react-uswds';
import { GovI18nProvider } from '@gov-ido/gov-components';
import '@uswds/uswds/css/uswds.min.css';
import './shell.css';
import Shell, { WelcomePage } from './Shell';
import DemoShell from './DemoShell';

// ── USWDS pages ─────────────────────────────────────────────────────────────
const AccordionPage = lazy(() => import('./pages/uswds/AccordionPage'));
const AgentforceWidgetPage = lazy(() => import('./pages/uswds/AgentforceWidgetPage'));
const AlertPage = lazy(() => import('./pages/uswds/AlertPage'));
const BannerPage = lazy(() => import('./pages/uswds/BannerPage'));
const BreadcrumbPage = lazy(() => import('./pages/uswds/BreadcrumbPage'));
const ButtonPage = lazy(() => import('./pages/uswds/ButtonPage'));
const ButtonGroupPage = lazy(() => import('./pages/uswds/ButtonGroupPage'));
const CardPage = lazy(() => import('./pages/uswds/CardPage'));
const CharacterCountPage = lazy(() => import('./pages/uswds/CharacterCountPage'));
const CheckboxPage = lazy(() => import('./pages/uswds/CheckboxPage'));
const CollectionPage = lazy(() => import('./pages/uswds/CollectionPage'));
const ComboBoxPage = lazy(() => import('./pages/uswds/ComboBoxPage'));
const DatePickerPage = lazy(() => import('./pages/uswds/DatePickerPage'));
const DateRangePickerPage = lazy(() => import('./pages/uswds/DateRangePickerPage'));
const ErrorSummaryPage = lazy(() => import('./pages/uswds/ErrorSummaryPage'));
const FileInputPage = lazy(() => import('./pages/uswds/FileInputPage'));
const FooterPage = lazy(() => import('./pages/uswds/FooterPage'));
const HeaderPage = lazy(() => import('./pages/uswds/HeaderPage'));
const HeroPage = lazy(() => import('./pages/uswds/HeroPage'));
const IconPage = lazy(() => import('./pages/uswds/IconPage'));
const IconListPage = lazy(() => import('./pages/uswds/IconListPage'));
const IdentifierPage = lazy(() => import('./pages/uswds/IdentifierPage'));
const InPageNavPage = lazy(() => import('./pages/uswds/InPageNavPage'));
const InputPage = lazy(() => import('./pages/uswds/InputPage'));
const InputMaskPage = lazy(() => import('./pages/uswds/InputMaskPage'));
const InputPrefixSuffixPage = lazy(() => import('./pages/uswds/InputPrefixSuffixPage'));
const LanguageSelectorPage = lazy(() => import('./pages/uswds/LanguageSelectorPage'));
const MediaBlockPage = lazy(() => import('./pages/uswds/MediaBlockPage'));
const MemorableDatePage = lazy(() => import('./pages/uswds/MemorableDatePage'));
const ModalPage = lazy(() => import('./pages/uswds/ModalPage'));
const NavPage = lazy(() => import('./pages/uswds/NavPage'));
const PaginationPage = lazy(() => import('./pages/uswds/PaginationPage'));
const PasswordTogglePage = lazy(() => import('./pages/uswds/PasswordTogglePage'));
const ProcessListPage = lazy(() => import('./pages/uswds/ProcessListPage'));
const ProseBlockPage = lazy(() => import('./pages/uswds/ProseBlockPage'));
const RadioPage = lazy(() => import('./pages/uswds/RadioPage'));
const RangeInputPage = lazy(() => import('./pages/uswds/RangeInputPage'));
const SearchPage = lazy(() => import('./pages/uswds/SearchPage'));
const SectionPage = lazy(() => import('./pages/uswds/SectionPage'));
const SelectPage = lazy(() => import('./pages/uswds/SelectPage'));
const SidePanelPage = lazy(() => import('./pages/uswds/SidePanelPage'));
const SidenavPage = lazy(() => import('./pages/uswds/SidenavPage'));
const SiteAlertPage = lazy(() => import('./pages/uswds/SiteAlertPage'));
const SkipNavPage = lazy(() => import('./pages/uswds/SkipNavPage'));
const StepIndicatorPage = lazy(() => import('./pages/uswds/StepIndicatorPage'));
const SummaryBoxPage = lazy(() => import('./pages/uswds/SummaryBoxPage'));
const TablePage = lazy(() => import('./pages/uswds/TablePage'));
const TagPage = lazy(() => import('./pages/uswds/TagPage'));
const TextareaPage = lazy(() => import('./pages/uswds/TextareaPage'));
const TimepickerPage = lazy(() => import('./pages/uswds/TimepickerPage'));
const TooltipPage = lazy(() => import('./pages/uswds/TooltipPage'));

// ── Gov pages ────────────────────────────────────────────────────────────────
const AccessibilityControlPanelPage = lazy(() => import('./pages/gov/AccessibilityControlPanelPage'));
const ApplicationStatusTimelinePage = lazy(() => import('./pages/gov/ApplicationStatusTimelinePage'));
const ArticleLayoutPage = lazy(() => import('./pages/gov/ArticleLayoutPage'));
const AvatarPage = lazy(() => import('./pages/gov/AvatarPage'));
const BackLinkPage = lazy(() => import('./pages/gov/BackLinkPage'));
const BarChartPage = lazy(() => import('./pages/gov/BarChartPage'));
const CalloutPage = lazy(() => import('./pages/gov/CalloutPage'));
const CardCarouselPage = lazy(() => import('./pages/gov/CardCarouselPage'));
const CaseCardPage = lazy(() => import('./pages/gov/CaseCardPage'));
const CompoundSearchPage = lazy(() => import('./pages/gov/CompoundSearchPage'));
const ConfirmationPanelPage = lazy(() => import('./pages/gov/ConfirmationPanelPage'));
const ContactTimelinePage = lazy(() => import('./pages/gov/ContactTimelinePage'));
const ContentBlockPage = lazy(() => import('./pages/gov/ContentBlockPage'));
const CookieBannerPage = lazy(() => import('./pages/gov/CookieBannerPage'));
const CriticalAlertPage = lazy(() => import('./pages/gov/CriticalAlertPage'));
const DateModifiedPage = lazy(() => import('./pages/gov/DateModifiedPage'));
const DirectionLinksPage = lazy(() => import('./pages/gov/DirectionLinksPage'));
const DotBadgePage = lazy(() => import('./pages/gov/DotBadgePage'));
const DownloadPage = lazy(() => import('./pages/gov/DownloadPage'));
const DrawerPage = lazy(() => import('./pages/gov/DrawerPage'));
const EligibilityFilterPage = lazy(() => import('./pages/gov/EligibilityFilterPage'));
const EventCalendarPage = lazy(() => import('./pages/gov/EventCalendarPage'));
const ExitThisPagePage = lazy(() => import('./pages/gov/ExitThisPagePage'));
const ExpandableAlertPage = lazy(() => import('./pages/gov/ExpandableAlertPage'));
const ExternalLinkModalPage = lazy(() => import('./pages/gov/ExternalLinkModalPage'));
const FigurePage = lazy(() => import('./pages/gov/FigurePage'));
const FiltersPanelPage = lazy(() => import('./pages/gov/FiltersPanelPage'));
const FollowPage = lazy(() => import('./pages/gov/FollowPage'));
const FormNavigationPage = lazy(() => import('./pages/gov/FormNavigationPage'));
const GovBannerPage = lazy(() => import('./pages/gov/GovBannerPage'));
const GovSsoButtonPage = lazy(() => import('./pages/gov/GovSsoButtonPage'));
const HeroSearchPage = lazy(() => import('./pages/gov/HeroSearchPage'));
const HighlightPage = lazy(() => import('./pages/gov/HighlightPage'));
const HintExpanderPage = lazy(() => import('./pages/gov/HintExpanderPage'));
const InputMaskGovPage = lazy(() => import('./pages/gov/InputMaskGovPage'));
const IntakeFlyoutPage = lazy(() => import('./pages/gov/IntakeFlyoutPage'));
const InteractiveMapPage = lazy(() => import('./pages/gov/InteractiveMapPage'));
const LegalRegulationDisplayPage = lazy(() => import('./pages/gov/LegalRegulationDisplayPage'));
const LineChartPage = lazy(() => import('./pages/gov/LineChartPage'));
const LoginLinkPage = lazy(() => import('./pages/gov/LoginLinkPage'));
const MaintenanceBannerPage = lazy(() => import('./pages/gov/MaintenanceBannerPage'));
const MastheadPage = lazy(() => import('./pages/gov/MastheadPage'));
const MultiChannelContactPage = lazy(() => import('./pages/gov/MultiChannelContactPage'));
const NotificationBannerPage = lazy(() => import('./pages/gov/NotificationBannerPage'));
const NumberInputPage = lazy(() => import('./pages/gov/NumberInputPage'));
const OnThisPagePage = lazy(() => import('./pages/gov/OnThisPagePage'));
const PageFeedbackPage = lazy(() => import('./pages/gov/PageFeedbackPage'));
const ParticipantDisplayPage = lazy(() => import('./pages/gov/ParticipantDisplayPage'));
const PasswordInputPage = lazy(() => import('./pages/gov/PasswordInputPage'));
const PersonaSelectorPage = lazy(() => import('./pages/gov/PersonaSelectorPage'));
const PhaseBannerPage = lazy(() => import('./pages/gov/PhaseBannerPage'));
const PhoneNumberPage = lazy(() => import('./pages/gov/PhoneNumberPage'));
const PieChartPage = lazy(() => import('./pages/gov/PieChartPage'));
const PopoverPage = lazy(() => import('./pages/gov/PopoverPage'));
const PrefillNoticePage = lazy(() => import('./pages/gov/PrefillNoticePage'));
const PrivacyAgreementPage = lazy(() => import('./pages/gov/PrivacyAgreementPage'));
const ProgressCirclePage = lazy(() => import('./pages/gov/ProgressCirclePage'));
const QuotePage = lazy(() => import('./pages/gov/QuotePage'));
const ResponsiveMediaPage = lazy(() => import('./pages/gov/ResponsiveMediaPage'));
const ResultsBarPage = lazy(() => import('./pages/gov/ResultsBarPage'));
const SaveInProgressPage = lazy(() => import('./pages/gov/SaveInProgressPage'));
const SegmentedControlPage = lazy(() => import('./pages/gov/SegmentedControlPage'));
const ServiceFinderWizardPage = lazy(() => import('./pages/gov/ServiceFinderWizardPage'));
const ServiceListItemPage = lazy(() => import('./pages/gov/ServiceListItemPage'));
const SignatureCapturePage = lazy(() => import('./pages/gov/SignatureCapturePage'));
const SocialSharePage = lazy(() => import('./pages/gov/SocialSharePage'));
const SpinnerPage = lazy(() => import('./pages/gov/SpinnerPage'));
const StatTilePage = lazy(() => import('./pages/gov/StatTilePage'));
const StatementOfTruthPage = lazy(() => import('./pages/gov/StatementOfTruthPage'));
const StatusBadgePage = lazy(() => import('./pages/gov/StatusBadgePage'));
const StepProgressBarPage = lazy(() => import('./pages/gov/StepProgressBarPage'));
const SubdomainLanguageSelectorPage = lazy(() => import('./pages/gov/SubdomainLanguageSelectorPage'));
const SummaryListPage = lazy(() => import('./pages/gov/SummaryListPage'));
const SupportListPage = lazy(() => import('./pages/gov/SupportListPage'));
const TaskListPage = lazy(() => import('./pages/gov/TaskListPage'));
const TilePage = lazy(() => import('./pages/gov/TilePage'));
const ToastPage = lazy(() => import('./pages/gov/ToastPage'));
const ToggleSwitchPage = lazy(() => import('./pages/gov/ToggleSwitchPage'));
const ToggletipPage = lazy(() => import('./pages/gov/ToggletipPage'));
const TrendingServicesPage = lazy(() => import('./pages/gov/TrendingServicesPage'));
const UtilityListPage = lazy(() => import('./pages/gov/UtilityListPage'));
const VideoEmbedPage = lazy(() => import('./pages/gov/VideoEmbedPage'));
const VirtualQueueEntryPage = lazy(() => import('./pages/gov/VirtualQueueEntryPage'));
const YoutubeEmbedPage = lazy(() => import('./pages/gov/YoutubeEmbedPage'));

const ASSETS_BASE = import.meta.env.BASE_URL + 'uswds-assets';

function wrap(Page: React.ComponentType) {
  return (
    <DemoShell>
      <Suspense fallback={null}>
        <Page />
      </Suspense>
    </DemoShell>
  );
}

function App() {
  const params = new URLSearchParams(window.location.hash.split('?')[1] ?? '');
  const locale = params.get('locale') ?? 'en';

  return (
    <SfGpsDsUsGovProvider assetsBasePath={ASSETS_BASE} userLocale={locale}>
      <UswdsI18nProvider>
        <GovI18nProvider locale={locale}>
          <HashRouter>
            <Routes>
              {/* Shell is the persistent layout; all demo routes nest inside it */}
              <Route path="/" element={<Shell />}>
                  <Route index element={<WelcomePage />} />
                  {/* ── USWDS ── */}
                  <Route path="/uswds/accordion" element={wrap(AccordionPage)} />
                  <Route path="/uswds/agentforce-widget" element={wrap(AgentforceWidgetPage)} />
                  <Route path="/uswds/alert" element={wrap(AlertPage)} />
                  <Route path="/uswds/banner" element={wrap(BannerPage)} />
                  <Route path="/uswds/breadcrumb" element={wrap(BreadcrumbPage)} />
                  <Route path="/uswds/button" element={wrap(ButtonPage)} />
                  <Route path="/uswds/button-group" element={wrap(ButtonGroupPage)} />
                  <Route path="/uswds/card" element={wrap(CardPage)} />
                  <Route path="/uswds/character-count" element={wrap(CharacterCountPage)} />
                  <Route path="/uswds/checkbox" element={wrap(CheckboxPage)} />
                  <Route path="/uswds/collection" element={wrap(CollectionPage)} />
                  <Route path="/uswds/combobox" element={wrap(ComboBoxPage)} />
                  <Route path="/uswds/datepicker" element={wrap(DatePickerPage)} />
                  <Route path="/uswds/daterangepicker" element={wrap(DateRangePickerPage)} />
                  <Route path="/uswds/error-summary" element={wrap(ErrorSummaryPage)} />
                  <Route path="/uswds/file-input" element={wrap(FileInputPage)} />
                  <Route path="/uswds/footer" element={wrap(FooterPage)} />
                  <Route path="/uswds/header" element={wrap(HeaderPage)} />
                  <Route path="/uswds/hero" element={wrap(HeroPage)} />
                  <Route path="/uswds/icon" element={wrap(IconPage)} />
                  <Route path="/uswds/icon-list" element={wrap(IconListPage)} />
                  <Route path="/uswds/identifier" element={wrap(IdentifierPage)} />
                  <Route path="/uswds/in-page-nav" element={wrap(InPageNavPage)} />
                  <Route path="/uswds/input" element={wrap(InputPage)} />
                  <Route path="/uswds/input-mask" element={wrap(InputMaskPage)} />
                  <Route path="/uswds/input-prefix-suffix" element={wrap(InputPrefixSuffixPage)} />
                  <Route path="/uswds/language-selector" element={wrap(LanguageSelectorPage)} />
                  <Route path="/uswds/media-block" element={wrap(MediaBlockPage)} />
                  <Route path="/uswds/memorable-date" element={wrap(MemorableDatePage)} />
                  <Route path="/uswds/modal" element={wrap(ModalPage)} />
                  <Route path="/uswds/nav" element={wrap(NavPage)} />
                  <Route path="/uswds/pagination" element={wrap(PaginationPage)} />
                  <Route path="/uswds/password-toggle" element={wrap(PasswordTogglePage)} />
                  <Route path="/uswds/process-list" element={wrap(ProcessListPage)} />
                  <Route path="/uswds/prose-block" element={wrap(ProseBlockPage)} />
                  <Route path="/uswds/radio" element={wrap(RadioPage)} />
                  <Route path="/uswds/range-input" element={wrap(RangeInputPage)} />
                  <Route path="/uswds/search" element={wrap(SearchPage)} />
                  <Route path="/uswds/section" element={wrap(SectionPage)} />
                  <Route path="/uswds/select" element={wrap(SelectPage)} />
                  <Route path="/uswds/side-panel" element={wrap(SidePanelPage)} />
                  <Route path="/uswds/sidenav" element={wrap(SidenavPage)} />
                  <Route path="/uswds/site-alert" element={wrap(SiteAlertPage)} />
                  <Route path="/uswds/skip-nav" element={wrap(SkipNavPage)} />
                  <Route path="/uswds/step-indicator" element={wrap(StepIndicatorPage)} />
                  <Route path="/uswds/summary-box" element={wrap(SummaryBoxPage)} />
                  <Route path="/uswds/table" element={wrap(TablePage)} />
                  <Route path="/uswds/tag" element={wrap(TagPage)} />
                  <Route path="/uswds/textarea" element={wrap(TextareaPage)} />
                  <Route path="/uswds/timepicker" element={wrap(TimepickerPage)} />
                  <Route path="/uswds/tooltip" element={wrap(TooltipPage)} />
                  {/* ── GOV ── */}
                  <Route path="/gov/accessibility-control-panel" element={wrap(AccessibilityControlPanelPage)} />
                  <Route path="/gov/application-status-timeline" element={wrap(ApplicationStatusTimelinePage)} />
                  <Route path="/gov/article-layout" element={wrap(ArticleLayoutPage)} />
                  <Route path="/gov/avatar" element={wrap(AvatarPage)} />
                  <Route path="/gov/back-link" element={wrap(BackLinkPage)} />
                  <Route path="/gov/bar-chart" element={wrap(BarChartPage)} />
                  <Route path="/gov/callout" element={wrap(CalloutPage)} />
                  <Route path="/gov/card-carousel" element={wrap(CardCarouselPage)} />
                  <Route path="/gov/case-card" element={wrap(CaseCardPage)} />
                  <Route path="/gov/compound-search" element={wrap(CompoundSearchPage)} />
                  <Route path="/gov/confirmation-panel" element={wrap(ConfirmationPanelPage)} />
                  <Route path="/gov/contact-timeline" element={wrap(ContactTimelinePage)} />
                  <Route path="/gov/content-block" element={wrap(ContentBlockPage)} />
                  <Route path="/gov/cookie-banner" element={wrap(CookieBannerPage)} />
                  <Route path="/gov/critical-alert" element={wrap(CriticalAlertPage)} />
                  <Route path="/gov/date-modified" element={wrap(DateModifiedPage)} />
                  <Route path="/gov/direction-links" element={wrap(DirectionLinksPage)} />
                  <Route path="/gov/dot-badge" element={wrap(DotBadgePage)} />
                  <Route path="/gov/download" element={wrap(DownloadPage)} />
                  <Route path="/gov/drawer" element={wrap(DrawerPage)} />
                  <Route path="/gov/eligibility-filter" element={wrap(EligibilityFilterPage)} />
                  <Route path="/gov/event-calendar" element={wrap(EventCalendarPage)} />
                  <Route path="/gov/exit-this-page" element={wrap(ExitThisPagePage)} />
                  <Route path="/gov/expandable-alert" element={wrap(ExpandableAlertPage)} />
                  <Route path="/gov/external-link-modal" element={wrap(ExternalLinkModalPage)} />
                  <Route path="/gov/figure" element={wrap(FigurePage)} />
                  <Route path="/gov/filters-panel" element={wrap(FiltersPanelPage)} />
                  <Route path="/gov/follow" element={wrap(FollowPage)} />
                  <Route path="/gov/form-navigation" element={wrap(FormNavigationPage)} />
                  <Route path="/gov/gov-banner" element={wrap(GovBannerPage)} />
                  <Route path="/gov/gov-sso-button" element={wrap(GovSsoButtonPage)} />
                  <Route path="/gov/hero-search" element={wrap(HeroSearchPage)} />
                  <Route path="/gov/highlight" element={wrap(HighlightPage)} />
                  <Route path="/gov/hint-expander" element={wrap(HintExpanderPage)} />
                  <Route path="/gov/input-mask" element={wrap(InputMaskGovPage)} />
                  <Route path="/gov/intake-flyout" element={wrap(IntakeFlyoutPage)} />
                  <Route path="/gov/interactive-map" element={wrap(InteractiveMapPage)} />
                  <Route path="/gov/legal-regulation-display" element={wrap(LegalRegulationDisplayPage)} />
                  <Route path="/gov/line-chart" element={wrap(LineChartPage)} />
                  <Route path="/gov/login-link" element={wrap(LoginLinkPage)} />
                  <Route path="/gov/maintenance-banner" element={wrap(MaintenanceBannerPage)} />
                  <Route path="/gov/masthead" element={wrap(MastheadPage)} />
                  <Route path="/gov/multi-channel-contact" element={wrap(MultiChannelContactPage)} />
                  <Route path="/gov/notification-banner" element={wrap(NotificationBannerPage)} />
                  <Route path="/gov/number-input" element={wrap(NumberInputPage)} />
                  <Route path="/gov/on-this-page" element={wrap(OnThisPagePage)} />
                  <Route path="/gov/page-feedback" element={wrap(PageFeedbackPage)} />
                  <Route path="/gov/participant-display" element={wrap(ParticipantDisplayPage)} />
                  <Route path="/gov/password-input" element={wrap(PasswordInputPage)} />
                  <Route path="/gov/persona-selector" element={wrap(PersonaSelectorPage)} />
                  <Route path="/gov/phase-banner" element={wrap(PhaseBannerPage)} />
                  <Route path="/gov/phone-number" element={wrap(PhoneNumberPage)} />
                  <Route path="/gov/pie-chart" element={wrap(PieChartPage)} />
                  <Route path="/gov/popover" element={wrap(PopoverPage)} />
                  <Route path="/gov/prefill-notice" element={wrap(PrefillNoticePage)} />
                  <Route path="/gov/privacy-agreement" element={wrap(PrivacyAgreementPage)} />
                  <Route path="/gov/progress-circle" element={wrap(ProgressCirclePage)} />
                  <Route path="/gov/quote" element={wrap(QuotePage)} />
                  <Route path="/gov/responsive-media" element={wrap(ResponsiveMediaPage)} />
                  <Route path="/gov/results-bar" element={wrap(ResultsBarPage)} />
                  <Route path="/gov/save-in-progress" element={wrap(SaveInProgressPage)} />
                  <Route path="/gov/segmented-control" element={wrap(SegmentedControlPage)} />
                  <Route path="/gov/service-finder-wizard" element={wrap(ServiceFinderWizardPage)} />
                  <Route path="/gov/service-list-item" element={wrap(ServiceListItemPage)} />
                  <Route path="/gov/signature-capture" element={wrap(SignatureCapturePage)} />
                  <Route path="/gov/social-share" element={wrap(SocialSharePage)} />
                  <Route path="/gov/spinner" element={wrap(SpinnerPage)} />
                  <Route path="/gov/stat-tile" element={wrap(StatTilePage)} />
                  <Route path="/gov/statement-of-truth" element={wrap(StatementOfTruthPage)} />
                  <Route path="/gov/status-badge" element={wrap(StatusBadgePage)} />
                  <Route path="/gov/step-progress-bar" element={wrap(StepProgressBarPage)} />
                  <Route path="/gov/subdomain-language-selector" element={wrap(SubdomainLanguageSelectorPage)} />
                  <Route path="/gov/summary-list" element={wrap(SummaryListPage)} />
                  <Route path="/gov/support-list" element={wrap(SupportListPage)} />
                  <Route path="/gov/task-list" element={wrap(TaskListPage)} />
                  <Route path="/gov/tile" element={wrap(TilePage)} />
                  <Route path="/gov/toast" element={wrap(ToastPage)} />
                  <Route path="/gov/toggle-switch" element={wrap(ToggleSwitchPage)} />
                  <Route path="/gov/toggletip" element={wrap(ToggletipPage)} />
                  <Route path="/gov/trending-services" element={wrap(TrendingServicesPage)} />
                  <Route path="/gov/utility-list" element={wrap(UtilityListPage)} />
                  <Route path="/gov/video-embed" element={wrap(VideoEmbedPage)} />
                  <Route path="/gov/virtual-queue-entry" element={wrap(VirtualQueueEntryPage)} />
                  <Route path="/gov/youtube-embed" element={wrap(YoutubeEmbedPage)} />
                </Route>
              </Routes>
          </HashRouter>
        </GovI18nProvider>
      </UswdsI18nProvider>
    </SfGpsDsUsGovProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
