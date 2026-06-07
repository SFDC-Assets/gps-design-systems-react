/**
 * Single source of truth for sidebar navigation.
 *
 * Each entry maps a display label to its route path and the raw source file.
 * The `?raw` Vite suffix imports the file content as a plain string at build
 * time — no runtime fetch needed, works on GitHub Pages.
 */

// ── raw source imports ───────────────────────────────────────────────────────
// USWDS
import AccordionSrc from './pages/uswds/AccordionPage.tsx?raw';
import AgentforceWidgetSrc from './pages/uswds/AgentforceWidgetPage.tsx?raw';
import AlertSrc from './pages/uswds/AlertPage.tsx?raw';
import BannerSrc from './pages/uswds/BannerPage.tsx?raw';
import BreadcrumbSrc from './pages/uswds/BreadcrumbPage.tsx?raw';
import ButtonSrc from './pages/uswds/ButtonPage.tsx?raw';
import ButtonGroupSrc from './pages/uswds/ButtonGroupPage.tsx?raw';
import CardSrc from './pages/uswds/CardPage.tsx?raw';
import CharacterCountSrc from './pages/uswds/CharacterCountPage.tsx?raw';
import CheckboxSrc from './pages/uswds/CheckboxPage.tsx?raw';
import CollectionSrc from './pages/uswds/CollectionPage.tsx?raw';
import ComboBoxSrc from './pages/uswds/ComboBoxPage.tsx?raw';
import DatePickerSrc from './pages/uswds/DatePickerPage.tsx?raw';
import DateRangePickerSrc from './pages/uswds/DateRangePickerPage.tsx?raw';
import ErrorSummarySrc from './pages/uswds/ErrorSummaryPage.tsx?raw';
import FileInputSrc from './pages/uswds/FileInputPage.tsx?raw';
import FooterSrc from './pages/uswds/FooterPage.tsx?raw';
import HeaderSrc from './pages/uswds/HeaderPage.tsx?raw';
import HeroSrc from './pages/uswds/HeroPage.tsx?raw';
import IconSrc from './pages/uswds/IconPage.tsx?raw';
import IconListSrc from './pages/uswds/IconListPage.tsx?raw';
import IdentifierSrc from './pages/uswds/IdentifierPage.tsx?raw';
import InPageNavSrc from './pages/uswds/InPageNavPage.tsx?raw';
import InputSrc from './pages/uswds/InputPage.tsx?raw';
import InputMaskSrc from './pages/uswds/InputMaskPage.tsx?raw';
import InputPrefixSuffixSrc from './pages/uswds/InputPrefixSuffixPage.tsx?raw';
import LanguageSelectorSrc from './pages/uswds/LanguageSelectorPage.tsx?raw';
import MediaBlockSrc from './pages/uswds/MediaBlockPage.tsx?raw';
import MemorableDateSrc from './pages/uswds/MemorableDatePage.tsx?raw';
import ModalSrc from './pages/uswds/ModalPage.tsx?raw';
import NavSrc from './pages/uswds/NavPage.tsx?raw';
import PaginationSrc from './pages/uswds/PaginationPage.tsx?raw';
import PasswordToggleSrc from './pages/uswds/PasswordTogglePage.tsx?raw';
import ProcessListSrc from './pages/uswds/ProcessListPage.tsx?raw';
import ProseBlockSrc from './pages/uswds/ProseBlockPage.tsx?raw';
import RadioSrc from './pages/uswds/RadioPage.tsx?raw';
import RangeInputSrc from './pages/uswds/RangeInputPage.tsx?raw';
import SearchSrc from './pages/uswds/SearchPage.tsx?raw';
import SectionSrc from './pages/uswds/SectionPage.tsx?raw';
import SelectSrc from './pages/uswds/SelectPage.tsx?raw';
import SidePanelSrc from './pages/uswds/SidePanelPage.tsx?raw';
import SidenavSrc from './pages/uswds/SidenavPage.tsx?raw';
import SiteAlertSrc from './pages/uswds/SiteAlertPage.tsx?raw';
import SkipNavSrc from './pages/uswds/SkipNavPage.tsx?raw';
import StepIndicatorSrc from './pages/uswds/StepIndicatorPage.tsx?raw';
import SummaryBoxSrc from './pages/uswds/SummaryBoxPage.tsx?raw';
import TableSrc from './pages/uswds/TablePage.tsx?raw';
import TagSrc from './pages/uswds/TagPage.tsx?raw';
import TextareaSrc from './pages/uswds/TextareaPage.tsx?raw';
import TimepickerSrc from './pages/uswds/TimepickerPage.tsx?raw';
import TooltipSrc from './pages/uswds/TooltipPage.tsx?raw';
// GOV
import AccessibilityControlPanelSrc from './pages/gov/AccessibilityControlPanelPage.tsx?raw';
import ApplicationStatusTimelineSrc from './pages/gov/ApplicationStatusTimelinePage.tsx?raw';
import ArticleLayoutSrc from './pages/gov/ArticleLayoutPage.tsx?raw';
import AvatarSrc from './pages/gov/AvatarPage.tsx?raw';
import BackLinkSrc from './pages/gov/BackLinkPage.tsx?raw';
import BarChartSrc from './pages/gov/BarChartPage.tsx?raw';
import CalloutSrc from './pages/gov/CalloutPage.tsx?raw';
import CardCarouselSrc from './pages/gov/CardCarouselPage.tsx?raw';
import CaseCardSrc from './pages/gov/CaseCardPage.tsx?raw';
import CompoundSearchSrc from './pages/gov/CompoundSearchPage.tsx?raw';
import ConfirmationPanelSrc from './pages/gov/ConfirmationPanelPage.tsx?raw';
import ContactTimelineSrc from './pages/gov/ContactTimelinePage.tsx?raw';
import ContentBlockSrc from './pages/gov/ContentBlockPage.tsx?raw';
import CookieBannerSrc from './pages/gov/CookieBannerPage.tsx?raw';
import CriticalAlertSrc from './pages/gov/CriticalAlertPage.tsx?raw';
import DateModifiedSrc from './pages/gov/DateModifiedPage.tsx?raw';
import DirectionLinksSrc from './pages/gov/DirectionLinksPage.tsx?raw';
import DotBadgeSrc from './pages/gov/DotBadgePage.tsx?raw';
import DownloadSrc from './pages/gov/DownloadPage.tsx?raw';
import DrawerSrc from './pages/gov/DrawerPage.tsx?raw';
import EligibilityFilterSrc from './pages/gov/EligibilityFilterPage.tsx?raw';
import EventCalendarSrc from './pages/gov/EventCalendarPage.tsx?raw';
import ExitThisPageSrc from './pages/gov/ExitThisPagePage.tsx?raw';
import ExpandableAlertSrc from './pages/gov/ExpandableAlertPage.tsx?raw';
import ExternalLinkModalSrc from './pages/gov/ExternalLinkModalPage.tsx?raw';
import FigureSrc from './pages/gov/FigurePage.tsx?raw';
import FiltersPanelSrc from './pages/gov/FiltersPanelPage.tsx?raw';
import FollowSrc from './pages/gov/FollowPage.tsx?raw';
import FormNavigationSrc from './pages/gov/FormNavigationPage.tsx?raw';
import GovBannerSrc from './pages/gov/GovBannerPage.tsx?raw';
import GovSsoButtonSrc from './pages/gov/GovSsoButtonPage.tsx?raw';
import HeroSearchSrc from './pages/gov/HeroSearchPage.tsx?raw';
import HighlightSrc from './pages/gov/HighlightPage.tsx?raw';
import HintExpanderSrc from './pages/gov/HintExpanderPage.tsx?raw';
import InputMaskGovSrc from './pages/gov/InputMaskGovPage.tsx?raw';
import IntakeFlyoutSrc from './pages/gov/IntakeFlyoutPage.tsx?raw';
import InteractiveMapSrc from './pages/gov/InteractiveMapPage.tsx?raw';
import LegalRegulationDisplaySrc from './pages/gov/LegalRegulationDisplayPage.tsx?raw';
import LineChartSrc from './pages/gov/LineChartPage.tsx?raw';
import LoginLinkSrc from './pages/gov/LoginLinkPage.tsx?raw';
import MaintenanceBannerSrc from './pages/gov/MaintenanceBannerPage.tsx?raw';
import MastheadSrc from './pages/gov/MastheadPage.tsx?raw';
import MultiChannelContactSrc from './pages/gov/MultiChannelContactPage.tsx?raw';
import NotificationBannerSrc from './pages/gov/NotificationBannerPage.tsx?raw';
import NumberInputSrc from './pages/gov/NumberInputPage.tsx?raw';
import OnThisPageSrc from './pages/gov/OnThisPagePage.tsx?raw';
import PageFeedbackSrc from './pages/gov/PageFeedbackPage.tsx?raw';
import ParticipantDisplaySrc from './pages/gov/ParticipantDisplayPage.tsx?raw';
import PasswordInputSrc from './pages/gov/PasswordInputPage.tsx?raw';
import PersonaSelectorSrc from './pages/gov/PersonaSelectorPage.tsx?raw';
import PhaseBannerSrc from './pages/gov/PhaseBannerPage.tsx?raw';
import PhoneNumberSrc from './pages/gov/PhoneNumberPage.tsx?raw';
import PieChartSrc from './pages/gov/PieChartPage.tsx?raw';
import PopoverSrc from './pages/gov/PopoverPage.tsx?raw';
import PrefillNoticeSrc from './pages/gov/PrefillNoticePage.tsx?raw';
import PrivacyAgreementSrc from './pages/gov/PrivacyAgreementPage.tsx?raw';
import ProgressCircleSrc from './pages/gov/ProgressCirclePage.tsx?raw';
import QuoteSrc from './pages/gov/QuotePage.tsx?raw';
import ResponsiveMediaSrc from './pages/gov/ResponsiveMediaPage.tsx?raw';
import ResultsBarSrc from './pages/gov/ResultsBarPage.tsx?raw';
import SaveInProgressSrc from './pages/gov/SaveInProgressPage.tsx?raw';
import SegmentedControlSrc from './pages/gov/SegmentedControlPage.tsx?raw';
import ServiceFinderWizardSrc from './pages/gov/ServiceFinderWizardPage.tsx?raw';
import ServiceListItemSrc from './pages/gov/ServiceListItemPage.tsx?raw';
import SignatureCaptureSrc from './pages/gov/SignatureCapturePage.tsx?raw';
import SocialShareSrc from './pages/gov/SocialSharePage.tsx?raw';
import SpinnerSrc from './pages/gov/SpinnerPage.tsx?raw';
import StatTileSrc from './pages/gov/StatTilePage.tsx?raw';
import StatementOfTruthSrc from './pages/gov/StatementOfTruthPage.tsx?raw';
import StatusBadgeSrc from './pages/gov/StatusBadgePage.tsx?raw';
import StepProgressBarSrc from './pages/gov/StepProgressBarPage.tsx?raw';
import SubdomainLanguageSelectorSrc from './pages/gov/SubdomainLanguageSelectorPage.tsx?raw';
import SummaryListSrc from './pages/gov/SummaryListPage.tsx?raw';
import SupportListSrc from './pages/gov/SupportListPage.tsx?raw';
import TaskListSrc from './pages/gov/TaskListPage.tsx?raw';
import TileSrc from './pages/gov/TilePage.tsx?raw';
import ToastSrc from './pages/gov/ToastPage.tsx?raw';
import ToggleSwitchSrc from './pages/gov/ToggleSwitchPage.tsx?raw';
import ToggletipSrc from './pages/gov/ToggletipPage.tsx?raw';
import TrendingServicesSrc from './pages/gov/TrendingServicesPage.tsx?raw';
import UtilityListSrc from './pages/gov/UtilityListPage.tsx?raw';
import VideoEmbedSrc from './pages/gov/VideoEmbedPage.tsx?raw';
import VirtualQueueEntrySrc from './pages/gov/VirtualQueueEntryPage.tsx?raw';
import YoutubeEmbedSrc from './pages/gov/YoutubeEmbedPage.tsx?raw';

export type NavGroup = 'uswds' | 'gov';

export interface NavEntry {
  label: string;
  path: string;
  group: NavGroup;
  source: string;
}

export const NAV_ENTRIES: NavEntry[] = [
  // ── USWDS ─────────────────────────────────────────────────────────────────
  { label: 'Accordion', path: '/uswds/accordion', group: 'uswds', source: AccordionSrc },
  { label: 'AgentforceWidget', path: '/uswds/agentforce-widget', group: 'uswds', source: AgentforceWidgetSrc },
  { label: 'Alert', path: '/uswds/alert', group: 'uswds', source: AlertSrc },
  { label: 'Banner', path: '/uswds/banner', group: 'uswds', source: BannerSrc },
  { label: 'Breadcrumb', path: '/uswds/breadcrumb', group: 'uswds', source: BreadcrumbSrc },
  { label: 'Button', path: '/uswds/button', group: 'uswds', source: ButtonSrc },
  { label: 'ButtonGroup', path: '/uswds/button-group', group: 'uswds', source: ButtonGroupSrc },
  { label: 'Card', path: '/uswds/card', group: 'uswds', source: CardSrc },
  { label: 'CharacterCount', path: '/uswds/character-count', group: 'uswds', source: CharacterCountSrc },
  { label: 'Checkbox', path: '/uswds/checkbox', group: 'uswds', source: CheckboxSrc },
  { label: 'Collection', path: '/uswds/collection', group: 'uswds', source: CollectionSrc },
  { label: 'ComboBox', path: '/uswds/combobox', group: 'uswds', source: ComboBoxSrc },
  { label: 'DatePicker', path: '/uswds/datepicker', group: 'uswds', source: DatePickerSrc },
  { label: 'DateRangePicker', path: '/uswds/daterangepicker', group: 'uswds', source: DateRangePickerSrc },
  { label: 'ErrorSummary', path: '/uswds/error-summary', group: 'uswds', source: ErrorSummarySrc },
  { label: 'FileInput', path: '/uswds/file-input', group: 'uswds', source: FileInputSrc },
  { label: 'Footer', path: '/uswds/footer', group: 'uswds', source: FooterSrc },
  { label: 'Header', path: '/uswds/header', group: 'uswds', source: HeaderSrc },
  { label: 'Hero', path: '/uswds/hero', group: 'uswds', source: HeroSrc },
  { label: 'Icon', path: '/uswds/icon', group: 'uswds', source: IconSrc },
  { label: 'IconList', path: '/uswds/icon-list', group: 'uswds', source: IconListSrc },
  { label: 'Identifier', path: '/uswds/identifier', group: 'uswds', source: IdentifierSrc },
  { label: 'InPageNav', path: '/uswds/in-page-nav', group: 'uswds', source: InPageNavSrc },
  { label: 'Input', path: '/uswds/input', group: 'uswds', source: InputSrc },
  { label: 'InputMask', path: '/uswds/input-mask', group: 'uswds', source: InputMaskSrc },
  { label: 'InputPrefixSuffix', path: '/uswds/input-prefix-suffix', group: 'uswds', source: InputPrefixSuffixSrc },
  { label: 'LanguageSelector', path: '/uswds/language-selector', group: 'uswds', source: LanguageSelectorSrc },
  { label: 'MediaBlock', path: '/uswds/media-block', group: 'uswds', source: MediaBlockSrc },
  { label: 'MemorableDate', path: '/uswds/memorable-date', group: 'uswds', source: MemorableDateSrc },
  { label: 'Modal', path: '/uswds/modal', group: 'uswds', source: ModalSrc },
  { label: 'Nav', path: '/uswds/nav', group: 'uswds', source: NavSrc },
  { label: 'Pagination', path: '/uswds/pagination', group: 'uswds', source: PaginationSrc },
  { label: 'PasswordToggle', path: '/uswds/password-toggle', group: 'uswds', source: PasswordToggleSrc },
  { label: 'ProcessList', path: '/uswds/process-list', group: 'uswds', source: ProcessListSrc },
  { label: 'ProseBlock', path: '/uswds/prose-block', group: 'uswds', source: ProseBlockSrc },
  { label: 'Radio', path: '/uswds/radio', group: 'uswds', source: RadioSrc },
  { label: 'RangeInput', path: '/uswds/range-input', group: 'uswds', source: RangeInputSrc },
  { label: 'Search', path: '/uswds/search', group: 'uswds', source: SearchSrc },
  { label: 'Section', path: '/uswds/section', group: 'uswds', source: SectionSrc },
  { label: 'Select', path: '/uswds/select', group: 'uswds', source: SelectSrc },
  { label: 'SidePanel', path: '/uswds/side-panel', group: 'uswds', source: SidePanelSrc },
  { label: 'Sidenav', path: '/uswds/sidenav', group: 'uswds', source: SidenavSrc },
  { label: 'SiteAlert', path: '/uswds/site-alert', group: 'uswds', source: SiteAlertSrc },
  { label: 'Skipnav', path: '/uswds/skip-nav', group: 'uswds', source: SkipNavSrc },
  { label: 'StepIndicator', path: '/uswds/step-indicator', group: 'uswds', source: StepIndicatorSrc },
  { label: 'SummaryBox', path: '/uswds/summary-box', group: 'uswds', source: SummaryBoxSrc },
  { label: 'Table', path: '/uswds/table', group: 'uswds', source: TableSrc },
  { label: 'Tag', path: '/uswds/tag', group: 'uswds', source: TagSrc },
  { label: 'Textarea', path: '/uswds/textarea', group: 'uswds', source: TextareaSrc },
  { label: 'TimePicker', path: '/uswds/timepicker', group: 'uswds', source: TimepickerSrc },
  { label: 'Tooltip', path: '/uswds/tooltip', group: 'uswds', source: TooltipSrc },
  // ── GOV ───────────────────────────────────────────────────────────────────
  { label: 'AccessibilityControlPanel', path: '/gov/accessibility-control-panel', group: 'gov', source: AccessibilityControlPanelSrc },
  { label: 'ApplicationStatusTimeline', path: '/gov/application-status-timeline', group: 'gov', source: ApplicationStatusTimelineSrc },
  { label: 'ArticleLayout', path: '/gov/article-layout', group: 'gov', source: ArticleLayoutSrc },
  { label: 'Avatar', path: '/gov/avatar', group: 'gov', source: AvatarSrc },
  { label: 'BackLink', path: '/gov/back-link', group: 'gov', source: BackLinkSrc },
  { label: 'BarChart', path: '/gov/bar-chart', group: 'gov', source: BarChartSrc },
  { label: 'Callout', path: '/gov/callout', group: 'gov', source: CalloutSrc },
  { label: 'CardCarousel', path: '/gov/card-carousel', group: 'gov', source: CardCarouselSrc },
  { label: 'CaseCard', path: '/gov/case-card', group: 'gov', source: CaseCardSrc },
  { label: 'CompoundSearch', path: '/gov/compound-search', group: 'gov', source: CompoundSearchSrc },
  { label: 'ConfirmationPanel', path: '/gov/confirmation-panel', group: 'gov', source: ConfirmationPanelSrc },
  { label: 'ContactTimeline', path: '/gov/contact-timeline', group: 'gov', source: ContactTimelineSrc },
  { label: 'ContentBlock', path: '/gov/content-block', group: 'gov', source: ContentBlockSrc },
  { label: 'CookieBanner', path: '/gov/cookie-banner', group: 'gov', source: CookieBannerSrc },
  { label: 'CriticalAlert', path: '/gov/critical-alert', group: 'gov', source: CriticalAlertSrc },
  { label: 'DateModified', path: '/gov/date-modified', group: 'gov', source: DateModifiedSrc },
  { label: 'DirectionLinks', path: '/gov/direction-links', group: 'gov', source: DirectionLinksSrc },
  { label: 'DotBadge', path: '/gov/dot-badge', group: 'gov', source: DotBadgeSrc },
  { label: 'Download', path: '/gov/download', group: 'gov', source: DownloadSrc },
  { label: 'Drawer', path: '/gov/drawer', group: 'gov', source: DrawerSrc },
  { label: 'EligibilityFilter', path: '/gov/eligibility-filter', group: 'gov', source: EligibilityFilterSrc },
  { label: 'EventCalendar', path: '/gov/event-calendar', group: 'gov', source: EventCalendarSrc },
  { label: 'ExitThisPage', path: '/gov/exit-this-page', group: 'gov', source: ExitThisPageSrc },
  { label: 'ExpandableAlert', path: '/gov/expandable-alert', group: 'gov', source: ExpandableAlertSrc },
  { label: 'ExternalLinkModal', path: '/gov/external-link-modal', group: 'gov', source: ExternalLinkModalSrc },
  { label: 'Figure', path: '/gov/figure', group: 'gov', source: FigureSrc },
  { label: 'FiltersPanel', path: '/gov/filters-panel', group: 'gov', source: FiltersPanelSrc },
  { label: 'Follow', path: '/gov/follow', group: 'gov', source: FollowSrc },
  { label: 'FormNavigation', path: '/gov/form-navigation', group: 'gov', source: FormNavigationSrc },
  { label: 'GovBanner', path: '/gov/gov-banner', group: 'gov', source: GovBannerSrc },
  { label: 'GovSsoButton', path: '/gov/gov-sso-button', group: 'gov', source: GovSsoButtonSrc },
  { label: 'HeroSearch', path: '/gov/hero-search', group: 'gov', source: HeroSearchSrc },
  { label: 'Highlight', path: '/gov/highlight', group: 'gov', source: HighlightSrc },
  { label: 'HintExpander', path: '/gov/hint-expander', group: 'gov', source: HintExpanderSrc },
  { label: 'InputMask (gov)', path: '/gov/input-mask', group: 'gov', source: InputMaskGovSrc },
  { label: 'IntakeFlyout', path: '/gov/intake-flyout', group: 'gov', source: IntakeFlyoutSrc },
  { label: 'InteractiveMap', path: '/gov/interactive-map', group: 'gov', source: InteractiveMapSrc },
  { label: 'LegalRegulationDisplay', path: '/gov/legal-regulation-display', group: 'gov', source: LegalRegulationDisplaySrc },
  { label: 'LineChart', path: '/gov/line-chart', group: 'gov', source: LineChartSrc },
  { label: 'LoginLink', path: '/gov/login-link', group: 'gov', source: LoginLinkSrc },
  { label: 'MaintenanceBanner', path: '/gov/maintenance-banner', group: 'gov', source: MaintenanceBannerSrc },
  { label: 'Masthead', path: '/gov/masthead', group: 'gov', source: MastheadSrc },
  { label: 'MultiChannelContact', path: '/gov/multi-channel-contact', group: 'gov', source: MultiChannelContactSrc },
  { label: 'NotificationBanner', path: '/gov/notification-banner', group: 'gov', source: NotificationBannerSrc },
  { label: 'NumberInput', path: '/gov/number-input', group: 'gov', source: NumberInputSrc },
  { label: 'OnThisPage', path: '/gov/on-this-page', group: 'gov', source: OnThisPageSrc },
  { label: 'PageFeedback', path: '/gov/page-feedback', group: 'gov', source: PageFeedbackSrc },
  { label: 'ParticipantDisplay', path: '/gov/participant-display', group: 'gov', source: ParticipantDisplaySrc },
  { label: 'PasswordInput', path: '/gov/password-input', group: 'gov', source: PasswordInputSrc },
  { label: 'PersonaSelector', path: '/gov/persona-selector', group: 'gov', source: PersonaSelectorSrc },
  { label: 'PhaseBanner', path: '/gov/phase-banner', group: 'gov', source: PhaseBannerSrc },
  { label: 'PhoneNumber', path: '/gov/phone-number', group: 'gov', source: PhoneNumberSrc },
  { label: 'PieChart', path: '/gov/pie-chart', group: 'gov', source: PieChartSrc },
  { label: 'Popover', path: '/gov/popover', group: 'gov', source: PopoverSrc },
  { label: 'PrefillNotice', path: '/gov/prefill-notice', group: 'gov', source: PrefillNoticeSrc },
  { label: 'PrivacyAgreement', path: '/gov/privacy-agreement', group: 'gov', source: PrivacyAgreementSrc },
  { label: 'ProgressCircle', path: '/gov/progress-circle', group: 'gov', source: ProgressCircleSrc },
  { label: 'Quote', path: '/gov/quote', group: 'gov', source: QuoteSrc },
  { label: 'ResponsiveMedia', path: '/gov/responsive-media', group: 'gov', source: ResponsiveMediaSrc },
  { label: 'ResultsBar', path: '/gov/results-bar', group: 'gov', source: ResultsBarSrc },
  { label: 'SaveInProgress', path: '/gov/save-in-progress', group: 'gov', source: SaveInProgressSrc },
  { label: 'SegmentedControl', path: '/gov/segmented-control', group: 'gov', source: SegmentedControlSrc },
  { label: 'ServiceFinderWizard', path: '/gov/service-finder-wizard', group: 'gov', source: ServiceFinderWizardSrc },
  { label: 'ServiceListItem', path: '/gov/service-list-item', group: 'gov', source: ServiceListItemSrc },
  { label: 'SignatureCapture', path: '/gov/signature-capture', group: 'gov', source: SignatureCaptureSrc },
  { label: 'SocialShare', path: '/gov/social-share', group: 'gov', source: SocialShareSrc },
  { label: 'Spinner', path: '/gov/spinner', group: 'gov', source: SpinnerSrc },
  { label: 'StatTile', path: '/gov/stat-tile', group: 'gov', source: StatTileSrc },
  { label: 'StatementOfTruth', path: '/gov/statement-of-truth', group: 'gov', source: StatementOfTruthSrc },
  { label: 'StatusBadge', path: '/gov/status-badge', group: 'gov', source: StatusBadgeSrc },
  { label: 'StepProgressBar', path: '/gov/step-progress-bar', group: 'gov', source: StepProgressBarSrc },
  { label: 'SubdomainLanguageSelector', path: '/gov/subdomain-language-selector', group: 'gov', source: SubdomainLanguageSelectorSrc },
  { label: 'SummaryList', path: '/gov/summary-list', group: 'gov', source: SummaryListSrc },
  { label: 'SupportList', path: '/gov/support-list', group: 'gov', source: SupportListSrc },
  { label: 'TaskList', path: '/gov/task-list', group: 'gov', source: TaskListSrc },
  { label: 'Tile', path: '/gov/tile', group: 'gov', source: TileSrc },
  { label: 'Toast', path: '/gov/toast', group: 'gov', source: ToastSrc },
  { label: 'ToggleSwitch', path: '/gov/toggle-switch', group: 'gov', source: ToggleSwitchSrc },
  { label: 'Toggletip', path: '/gov/toggletip', group: 'gov', source: ToggletipSrc },
  { label: 'TrendingServices', path: '/gov/trending-services', group: 'gov', source: TrendingServicesSrc },
  { label: 'UtilityList', path: '/gov/utility-list', group: 'gov', source: UtilityListSrc },
  { label: 'VideoEmbed', path: '/gov/video-embed', group: 'gov', source: VideoEmbedSrc },
  { label: 'VirtualQueueEntry', path: '/gov/virtual-queue-entry', group: 'gov', source: VirtualQueueEntrySrc },
  { label: 'YouTubeEmbed', path: '/gov/youtube-embed', group: 'gov', source: YoutubeEmbedSrc },
];
