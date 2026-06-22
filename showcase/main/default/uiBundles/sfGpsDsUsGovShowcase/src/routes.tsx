import { lazy, Suspense } from 'react';
import { type RouteObject, Navigate } from 'react-router';

// ── Existing showcase pages ──────────────────────────────────────────────────
import Shell from './layout/Shell';
import AccInlineLayoutPage from './pages/AccInlineLayoutPage';
import AgentforceWidgetPage from './pages/AgentforceWidgetPage';
import AuthPage from './pages/AuthPage';
import BannerPage from './pages/BannerPage';
import CharacterCountPage from './pages/CharacterCountPage';
import CheckboxPage from './pages/CheckboxPage';
import CivicPage from './pages/CivicPage';
import ComboBoxPage from './pages/ComboBoxPage';
import DataPage from './pages/DataPage';
import DatePickerPage from './pages/DatePickerPage';
import DateRangePickerPage from './pages/DateRangePickerPage';
import FileInputPage from './pages/FileInputPage';
import HomePage from './pages/HomePage';
import IdentifierPage from './pages/IdentifierPage';
import InputMaskPage from './pages/InputMaskPage';
import InputPrefixSuffixPage from './pages/InputPrefixSuffixPage';
import MediaBlockPage from './pages/MediaBlockPage';
import MemorableDatePage from './pages/MemorableDatePage';
import ModalPage from './pages/ModalPage';
import NavPage from './pages/NavPage';
import ProgramPage from './pages/ProgramPage';
import RadioPage from './pages/RadioPage';
import RangeInputPage from './pages/RangeInputPage';
import SidePanelPage from './pages/SidePanelPage';
import SiteAlertPage from './pages/SiteAlertPage';
import TablePage from './pages/TablePage';
import TopicPage from './pages/TopicPage';
import WizardPage from './pages/WizardPage';

// ── USWDS component-lab pages (lazy) ─────────────────────────────────────────
const AccordionPage = lazy(() => import('./pages/uswds/AccordionPage'));
const AlertPage = lazy(() => import('./pages/uswds/AlertPage'));
const BreadcrumbPage = lazy(() => import('./pages/uswds/BreadcrumbPage'));
const ButtonPage = lazy(() => import('./pages/uswds/ButtonPage'));
const ButtonGroupPage = lazy(() => import('./pages/uswds/ButtonGroupPage'));
const CardPage = lazy(() => import('./pages/uswds/CardPage'));
const CollectionPage = lazy(() => import('./pages/uswds/CollectionPage'));
const ErrorSummaryPage = lazy(() => import('./pages/uswds/ErrorSummaryPage'));
const FooterPage = lazy(() => import('./pages/uswds/FooterPage'));
const HeaderPage = lazy(() => import('./pages/uswds/HeaderPage'));
const HeroPage = lazy(() => import('./pages/uswds/HeroPage'));
const IconPage = lazy(() => import('./pages/uswds/IconPage'));
const IconListPage = lazy(() => import('./pages/uswds/IconListPage'));
const InPageNavPage = lazy(() => import('./pages/uswds/InPageNavPage'));
const InputPage = lazy(() => import('./pages/uswds/InputPage'));
const LanguageSelectorPage = lazy(() => import('./pages/uswds/LanguageSelectorPage'));
const PaginationPage = lazy(() => import('./pages/uswds/PaginationPage'));
const PasswordTogglePage = lazy(() => import('./pages/uswds/PasswordTogglePage'));
const ProcessListPage = lazy(() => import('./pages/uswds/ProcessListPage'));
const ProseBlockPage = lazy(() => import('./pages/uswds/ProseBlockPage'));
const SearchPage = lazy(() => import('./pages/uswds/SearchPage'));
const SectionPage = lazy(() => import('./pages/uswds/SectionPage'));
const SelectPage = lazy(() => import('./pages/uswds/SelectPage'));
const SidenavPage = lazy(() => import('./pages/uswds/SidenavPage'));
const SkipNavPage = lazy(() => import('./pages/uswds/SkipNavPage'));
const StepIndicatorPage = lazy(() => import('./pages/uswds/StepIndicatorPage'));
const SummaryBoxPage = lazy(() => import('./pages/uswds/SummaryBoxPage'));
const TagPage = lazy(() => import('./pages/uswds/TagPage'));
const TextareaPage = lazy(() => import('./pages/uswds/TextareaPage'));
const TimepickerPage = lazy(() => import('./pages/uswds/TimepickerPage'));
const TooltipPage = lazy(() => import('./pages/uswds/TooltipPage'));

// ── Ontario component pages (lazy) ───────────────────────────────────────────
const OntarioAccordionPage = lazy(() => import('./pages/ontario/OntarioAccordionPage'));
const OntarioAsidePage = lazy(() => import('./pages/ontario/OntarioAsidePage'));
const OntarioBackToTopPage = lazy(() => import('./pages/ontario/OntarioBackToTopPage'));
const OntarioBadgePage = lazy(() => import('./pages/ontario/OntarioBadgePage'));
const OntarioBlockquotePage = lazy(() => import('./pages/ontario/OntarioBlockquotePage'));
const OntarioButtonPage = lazy(() => import('./pages/ontario/OntarioButtonPage'));
const OntarioCalloutPage = lazy(() => import('./pages/ontario/OntarioCalloutPage'));
const OntarioCardPage = lazy(() => import('./pages/ontario/OntarioCardPage'));
const OntarioCardCollectionPage = lazy(() => import('./pages/ontario/OntarioCardCollectionPage'));
const OntarioCheckboxesPage = lazy(() => import('./pages/ontario/OntarioCheckboxesPage'));
const OntarioCriticalAlertPage = lazy(() => import('./pages/ontario/OntarioCriticalAlertPage'));
const OntarioDateInputPage = lazy(() => import('./pages/ontario/OntarioDateInputPage'));
const OntarioDropdownListPage = lazy(() => import('./pages/ontario/OntarioDropdownListPage'));
const OntarioFieldsetPage = lazy(() => import('./pages/ontario/OntarioFieldsetPage'));
const OntarioFooterPage = lazy(() => import('./pages/ontario/OntarioFooterPage'));
const OntarioFormContainerPage = lazy(() => import('./pages/ontario/OntarioFormContainerPage'));
const OntarioHeaderPage = lazy(() => import('./pages/ontario/OntarioHeaderPage'));
const OntarioHeaderMenuTabsPage = lazy(() => import('./pages/ontario/OntarioHeaderMenuTabsPage'));
const OntarioHeaderOverflowMenuPage = lazy(() => import('./pages/ontario/OntarioHeaderOverflowMenuPage'));
const OntarioHintExpanderPage = lazy(() => import('./pages/ontario/OntarioHintExpanderPage'));
const OntarioHintTextPage = lazy(() => import('./pages/ontario/OntarioHintTextPage'));
const OntarioInputPage = lazy(() => import('./pages/ontario/OntarioInputPage'));
const OntarioLanguageTogglePage = lazy(() => import('./pages/ontario/OntarioLanguageTogglePage'));
const OntarioLoadingIndicatorPage = lazy(() => import('./pages/ontario/OntarioLoadingIndicatorPage'));
const OntarioPageAlertPage = lazy(() => import('./pages/ontario/OntarioPageAlertPage'));
const OntarioRadioButtonsPage = lazy(() => import('./pages/ontario/OntarioRadioButtonsPage'));
const OntarioSearchBoxPage = lazy(() => import('./pages/ontario/OntarioSearchBoxPage'));
const OntarioStepIndicatorPage = lazy(() => import('./pages/ontario/OntarioStepIndicatorPage'));
const OntarioSummaryListPage = lazy(() => import('./pages/ontario/OntarioSummaryListPage'));
const OntarioTablePage = lazy(() => import('./pages/ontario/OntarioTablePage'));
const OntarioTaskPage = lazy(() => import('./pages/ontario/OntarioTaskPage'));
const OntarioTaskListPage = lazy(() => import('./pages/ontario/OntarioTaskListPage'));
const OntarioTextareaPage = lazy(() => import('./pages/ontario/OntarioTextareaPage'));

// ── Gov component-lab pages (lazy) ───────────────────────────────────────────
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

function wrap(Page: React.ComponentType) {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  );
}

export const routes: RouteObject[] = [
  {
    element: <Shell />,
    children: [
      // ── Legacy showcase routes ──────────────────────────────────────────
      { index: true, element: <Navigate to="/home" replace /> },
      { path: '/home', element: <HomePage /> },
      { path: '/civic', element: <CivicPage /> },
      { path: '/auth', element: <AuthPage /> },
      { path: '/data', element: <DataPage /> },
      { path: '/program', element: <ProgramPage /> },
      { path: '/request', element: <WizardPage /> },
      { path: '/topic', element: <TopicPage /> },
      { path: '/agentforce', element: <AgentforceWidgetPage /> },
      { path: '/acc-inline', element: <AccInlineLayoutPage /> },
      { path: '/banner', element: <BannerPage /> },
      { path: '/character-count', element: <CharacterCountPage /> },
      { path: '/checkbox', element: <CheckboxPage /> },
      { path: '/combobox', element: <ComboBoxPage /> },
      { path: '/datepicker', element: <DatePickerPage /> },
      { path: '/daterangepicker', element: <DateRangePickerPage /> },
      { path: '/file-input', element: <FileInputPage /> },
      { path: '/identifier', element: <IdentifierPage /> },
      { path: '/inputmask', element: <InputMaskPage /> },
      { path: '/inputprefixsuffix', element: <InputPrefixSuffixPage /> },
      { path: '/mediablock', element: <MediaBlockPage /> },
      { path: '/memorable-date', element: <MemorableDatePage /> },
      { path: '/modal', element: <ModalPage /> },
      { path: '/nav', element: <NavPage /> },
      { path: '/radio', element: <RadioPage /> },
      { path: '/rangeinput', element: <RangeInputPage /> },
      { path: '/sidepanel', element: <SidePanelPage /> },
      { path: '/site-alert', element: <SiteAlertPage /> },
      { path: '/table', element: <TablePage /> },
      // ── USWDS component-lab routes ──────────────────────────────────────
      { path: '/uswds/accordion', element: wrap(AccordionPage) },
      { path: '/uswds/agentforce-widget', element: <AgentforceWidgetPage /> },
      { path: '/uswds/alert', element: wrap(AlertPage) },
      { path: '/uswds/banner', element: <BannerPage /> },
      { path: '/uswds/breadcrumb', element: wrap(BreadcrumbPage) },
      { path: '/uswds/button', element: wrap(ButtonPage) },
      { path: '/uswds/button-group', element: wrap(ButtonGroupPage) },
      { path: '/uswds/card', element: wrap(CardPage) },
      { path: '/uswds/character-count', element: <CharacterCountPage /> },
      { path: '/uswds/checkbox', element: <CheckboxPage /> },
      { path: '/uswds/collection', element: wrap(CollectionPage) },
      { path: '/uswds/combobox', element: <ComboBoxPage /> },
      { path: '/uswds/datepicker', element: <DatePickerPage /> },
      { path: '/uswds/daterangepicker', element: <DateRangePickerPage /> },
      { path: '/uswds/error-summary', element: wrap(ErrorSummaryPage) },
      { path: '/uswds/file-input', element: <FileInputPage /> },
      { path: '/uswds/footer', element: wrap(FooterPage) },
      { path: '/uswds/header', element: wrap(HeaderPage) },
      { path: '/uswds/hero', element: wrap(HeroPage) },
      { path: '/uswds/icon', element: wrap(IconPage) },
      { path: '/uswds/icon-list', element: wrap(IconListPage) },
      { path: '/uswds/identifier', element: <IdentifierPage /> },
      { path: '/uswds/in-page-nav', element: wrap(InPageNavPage) },
      { path: '/uswds/input', element: wrap(InputPage) },
      { path: '/uswds/input-mask', element: <InputMaskPage /> },
      { path: '/uswds/input-prefix-suffix', element: <InputPrefixSuffixPage /> },
      { path: '/uswds/language-selector', element: wrap(LanguageSelectorPage) },
      { path: '/uswds/media-block', element: <MediaBlockPage /> },
      { path: '/uswds/memorable-date', element: <MemorableDatePage /> },
      { path: '/uswds/modal', element: <ModalPage /> },
      { path: '/uswds/nav', element: <NavPage /> },
      { path: '/uswds/pagination', element: wrap(PaginationPage) },
      { path: '/uswds/password-toggle', element: wrap(PasswordTogglePage) },
      { path: '/uswds/process-list', element: wrap(ProcessListPage) },
      { path: '/uswds/prose-block', element: wrap(ProseBlockPage) },
      { path: '/uswds/radio', element: <RadioPage /> },
      { path: '/uswds/range-input', element: <RangeInputPage /> },
      { path: '/uswds/search', element: wrap(SearchPage) },
      { path: '/uswds/section', element: wrap(SectionPage) },
      { path: '/uswds/select', element: wrap(SelectPage) },
      { path: '/uswds/side-panel', element: <SidePanelPage /> },
      { path: '/uswds/sidenav', element: wrap(SidenavPage) },
      { path: '/uswds/site-alert', element: <SiteAlertPage /> },
      { path: '/uswds/skip-nav', element: wrap(SkipNavPage) },
      { path: '/uswds/step-indicator', element: wrap(StepIndicatorPage) },
      { path: '/uswds/summary-box', element: wrap(SummaryBoxPage) },
      { path: '/uswds/table', element: <TablePage /> },
      { path: '/uswds/tag', element: wrap(TagPage) },
      { path: '/uswds/textarea', element: wrap(TextareaPage) },
      { path: '/uswds/timepicker', element: wrap(TimepickerPage) },
      { path: '/uswds/tooltip', element: wrap(TooltipPage) },
      // ── Ontario component routes ────────────────────────────────────────
      { path: '/ontario/accordion', element: wrap(OntarioAccordionPage) },
      { path: '/ontario/aside', element: wrap(OntarioAsidePage) },
      { path: '/ontario/back-to-top', element: wrap(OntarioBackToTopPage) },
      { path: '/ontario/badge', element: wrap(OntarioBadgePage) },
      { path: '/ontario/blockquote', element: wrap(OntarioBlockquotePage) },
      { path: '/ontario/button', element: wrap(OntarioButtonPage) },
      { path: '/ontario/callout', element: wrap(OntarioCalloutPage) },
      { path: '/ontario/card', element: wrap(OntarioCardPage) },
      { path: '/ontario/card-collection', element: wrap(OntarioCardCollectionPage) },
      { path: '/ontario/checkboxes', element: wrap(OntarioCheckboxesPage) },
      { path: '/ontario/critical-alert', element: wrap(OntarioCriticalAlertPage) },
      { path: '/ontario/date-input', element: wrap(OntarioDateInputPage) },
      { path: '/ontario/dropdown-list', element: wrap(OntarioDropdownListPage) },
      { path: '/ontario/fieldset', element: wrap(OntarioFieldsetPage) },
      { path: '/ontario/footer', element: wrap(OntarioFooterPage) },
      { path: '/ontario/form-container', element: wrap(OntarioFormContainerPage) },
      { path: '/ontario/header', element: wrap(OntarioHeaderPage) },
      { path: '/ontario/header-menu-tabs', element: wrap(OntarioHeaderMenuTabsPage) },
      { path: '/ontario/header-overflow-menu', element: wrap(OntarioHeaderOverflowMenuPage) },
      { path: '/ontario/hint-expander', element: wrap(OntarioHintExpanderPage) },
      { path: '/ontario/hint-text', element: wrap(OntarioHintTextPage) },
      { path: '/ontario/input', element: wrap(OntarioInputPage) },
      { path: '/ontario/language-toggle', element: wrap(OntarioLanguageTogglePage) },
      { path: '/ontario/loading-indicator', element: wrap(OntarioLoadingIndicatorPage) },
      { path: '/ontario/page-alert', element: wrap(OntarioPageAlertPage) },
      { path: '/ontario/radio-buttons', element: wrap(OntarioRadioButtonsPage) },
      { path: '/ontario/search-box', element: wrap(OntarioSearchBoxPage) },
      { path: '/ontario/step-indicator', element: wrap(OntarioStepIndicatorPage) },
      { path: '/ontario/summary-list', element: wrap(OntarioSummaryListPage) },
      { path: '/ontario/table', element: wrap(OntarioTablePage) },
      { path: '/ontario/task', element: wrap(OntarioTaskPage) },
      { path: '/ontario/task-list', element: wrap(OntarioTaskListPage) },
      { path: '/ontario/textarea', element: wrap(OntarioTextareaPage) },
      // ── Gov component-lab routes ────────────────────────────────────────
      { path: '/gov/accessibility-control-panel', element: wrap(AccessibilityControlPanelPage) },
      { path: '/gov/application-status-timeline', element: wrap(ApplicationStatusTimelinePage) },
      { path: '/gov/article-layout', element: wrap(ArticleLayoutPage) },
      { path: '/gov/avatar', element: wrap(AvatarPage) },
      { path: '/gov/back-link', element: wrap(BackLinkPage) },
      { path: '/gov/bar-chart', element: wrap(BarChartPage) },
      { path: '/gov/callout', element: wrap(CalloutPage) },
      { path: '/gov/card-carousel', element: wrap(CardCarouselPage) },
      { path: '/gov/case-card', element: wrap(CaseCardPage) },
      { path: '/gov/compound-search', element: wrap(CompoundSearchPage) },
      { path: '/gov/confirmation-panel', element: wrap(ConfirmationPanelPage) },
      { path: '/gov/contact-timeline', element: wrap(ContactTimelinePage) },
      { path: '/gov/content-block', element: wrap(ContentBlockPage) },
      { path: '/gov/cookie-banner', element: wrap(CookieBannerPage) },
      { path: '/gov/critical-alert', element: wrap(CriticalAlertPage) },
      { path: '/gov/date-modified', element: wrap(DateModifiedPage) },
      { path: '/gov/direction-links', element: wrap(DirectionLinksPage) },
      { path: '/gov/dot-badge', element: wrap(DotBadgePage) },
      { path: '/gov/download', element: wrap(DownloadPage) },
      { path: '/gov/drawer', element: wrap(DrawerPage) },
      { path: '/gov/eligibility-filter', element: wrap(EligibilityFilterPage) },
      { path: '/gov/event-calendar', element: wrap(EventCalendarPage) },
      { path: '/gov/exit-this-page', element: wrap(ExitThisPagePage) },
      { path: '/gov/expandable-alert', element: wrap(ExpandableAlertPage) },
      { path: '/gov/external-link-modal', element: wrap(ExternalLinkModalPage) },
      { path: '/gov/figure', element: wrap(FigurePage) },
      { path: '/gov/filters-panel', element: wrap(FiltersPanelPage) },
      { path: '/gov/follow', element: wrap(FollowPage) },
      { path: '/gov/form-navigation', element: wrap(FormNavigationPage) },
      { path: '/gov/gov-banner', element: wrap(GovBannerPage) },
      { path: '/gov/gov-sso-button', element: wrap(GovSsoButtonPage) },
      { path: '/gov/hero-search', element: wrap(HeroSearchPage) },
      { path: '/gov/highlight', element: wrap(HighlightPage) },
      { path: '/gov/hint-expander', element: wrap(HintExpanderPage) },
      { path: '/gov/input-mask', element: wrap(InputMaskGovPage) },
      { path: '/gov/intake-flyout', element: wrap(IntakeFlyoutPage) },
      { path: '/gov/interactive-map', element: wrap(InteractiveMapPage) },
      { path: '/gov/legal-regulation-display', element: wrap(LegalRegulationDisplayPage) },
      { path: '/gov/line-chart', element: wrap(LineChartPage) },
      { path: '/gov/login-link', element: wrap(LoginLinkPage) },
      { path: '/gov/maintenance-banner', element: wrap(MaintenanceBannerPage) },
      { path: '/gov/masthead', element: wrap(MastheadPage) },
      { path: '/gov/multi-channel-contact', element: wrap(MultiChannelContactPage) },
      { path: '/gov/notification-banner', element: wrap(NotificationBannerPage) },
      { path: '/gov/number-input', element: wrap(NumberInputPage) },
      { path: '/gov/on-this-page', element: wrap(OnThisPagePage) },
      { path: '/gov/page-feedback', element: wrap(PageFeedbackPage) },
      { path: '/gov/participant-display', element: wrap(ParticipantDisplayPage) },
      { path: '/gov/password-input', element: wrap(PasswordInputPage) },
      { path: '/gov/persona-selector', element: wrap(PersonaSelectorPage) },
      { path: '/gov/phase-banner', element: wrap(PhaseBannerPage) },
      { path: '/gov/phone-number', element: wrap(PhoneNumberPage) },
      { path: '/gov/pie-chart', element: wrap(PieChartPage) },
      { path: '/gov/popover', element: wrap(PopoverPage) },
      { path: '/gov/prefill-notice', element: wrap(PrefillNoticePage) },
      { path: '/gov/privacy-agreement', element: wrap(PrivacyAgreementPage) },
      { path: '/gov/progress-circle', element: wrap(ProgressCirclePage) },
      { path: '/gov/quote', element: wrap(QuotePage) },
      { path: '/gov/responsive-media', element: wrap(ResponsiveMediaPage) },
      { path: '/gov/results-bar', element: wrap(ResultsBarPage) },
      { path: '/gov/save-in-progress', element: wrap(SaveInProgressPage) },
      { path: '/gov/segmented-control', element: wrap(SegmentedControlPage) },
      { path: '/gov/service-finder-wizard', element: wrap(ServiceFinderWizardPage) },
      { path: '/gov/service-list-item', element: wrap(ServiceListItemPage) },
      { path: '/gov/signature-capture', element: wrap(SignatureCapturePage) },
      { path: '/gov/social-share', element: wrap(SocialSharePage) },
      { path: '/gov/spinner', element: wrap(SpinnerPage) },
      { path: '/gov/stat-tile', element: wrap(StatTilePage) },
      { path: '/gov/statement-of-truth', element: wrap(StatementOfTruthPage) },
      { path: '/gov/status-badge', element: wrap(StatusBadgePage) },
      { path: '/gov/step-progress-bar', element: wrap(StepProgressBarPage) },
      { path: '/gov/subdomain-language-selector', element: wrap(SubdomainLanguageSelectorPage) },
      { path: '/gov/summary-list', element: wrap(SummaryListPage) },
      { path: '/gov/support-list', element: wrap(SupportListPage) },
      { path: '/gov/task-list', element: wrap(TaskListPage) },
      { path: '/gov/tile', element: wrap(TilePage) },
      { path: '/gov/toast', element: wrap(ToastPage) },
      { path: '/gov/toggle-switch', element: wrap(ToggleSwitchPage) },
      { path: '/gov/toggletip', element: wrap(ToggletipPage) },
      { path: '/gov/trending-services', element: wrap(TrendingServicesPage) },
      { path: '/gov/utility-list', element: wrap(UtilityListPage) },
      { path: '/gov/video-embed', element: wrap(VideoEmbedPage) },
      { path: '/gov/virtual-queue-entry', element: wrap(VirtualQueueEntryPage) },
      { path: '/gov/youtube-embed', element: wrap(YoutubeEmbedPage) },
    ],
  },
];
