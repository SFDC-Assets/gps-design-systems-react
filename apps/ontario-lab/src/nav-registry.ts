import AccordionSrc from './pages/ontario/OntarioAccordionPage.tsx?raw';
import AsideSrc from './pages/ontario/OntarioAsidePage.tsx?raw';
import BackToTopSrc from './pages/ontario/OntarioBackToTopPage.tsx?raw';
import BadgeSrc from './pages/ontario/OntarioBadgePage.tsx?raw';
import BlockquoteSrc from './pages/ontario/OntarioBlockquotePage.tsx?raw';
import ButtonSrc from './pages/ontario/OntarioButtonPage.tsx?raw';
import CalloutSrc from './pages/ontario/OntarioCalloutPage.tsx?raw';
import CardSrc from './pages/ontario/OntarioCardPage.tsx?raw';
import CardCollectionSrc from './pages/ontario/OntarioCardCollectionPage.tsx?raw';
import CheckboxesSrc from './pages/ontario/OntarioCheckboxesPage.tsx?raw';
import CriticalAlertSrc from './pages/ontario/OntarioCriticalAlertPage.tsx?raw';
import DateInputSrc from './pages/ontario/OntarioDateInputPage.tsx?raw';
import DropdownListSrc from './pages/ontario/OntarioDropdownListPage.tsx?raw';
import FieldsetSrc from './pages/ontario/OntarioFieldsetPage.tsx?raw';
import FooterSrc from './pages/ontario/OntarioFooterPage.tsx?raw';
import FormContainerSrc from './pages/ontario/OntarioFormContainerPage.tsx?raw';
import HeaderSrc from './pages/ontario/OntarioHeaderPage.tsx?raw';
import HeaderMenuTabsSrc from './pages/ontario/OntarioHeaderMenuTabsPage.tsx?raw';
import HeaderOverflowMenuSrc from './pages/ontario/OntarioHeaderOverflowMenuPage.tsx?raw';
import HintExpanderSrc from './pages/ontario/OntarioHintExpanderPage.tsx?raw';
import HintTextSrc from './pages/ontario/OntarioHintTextPage.tsx?raw';
import InputSrc from './pages/ontario/OntarioInputPage.tsx?raw';
import LanguageToggleSrc from './pages/ontario/OntarioLanguageTogglePage.tsx?raw';
import LoadingIndicatorSrc from './pages/ontario/OntarioLoadingIndicatorPage.tsx?raw';
import PageAlertSrc from './pages/ontario/OntarioPageAlertPage.tsx?raw';
import RadioButtonsSrc from './pages/ontario/OntarioRadioButtonsPage.tsx?raw';
import SearchBoxSrc from './pages/ontario/OntarioSearchBoxPage.tsx?raw';
import StepIndicatorSrc from './pages/ontario/OntarioStepIndicatorPage.tsx?raw';
import SummaryListSrc from './pages/ontario/OntarioSummaryListPage.tsx?raw';
import TableSrc from './pages/ontario/OntarioTablePage.tsx?raw';
import TaskSrc from './pages/ontario/OntarioTaskPage.tsx?raw';
import TaskListSrc from './pages/ontario/OntarioTaskListPage.tsx?raw';
import TextareaSrc from './pages/ontario/OntarioTextareaPage.tsx?raw';

export interface NavEntry {
  label: string;
  path: string;
  group: 'ontario';
  source: string;
}

export const NAV_ENTRIES: NavEntry[] = [
  { label: 'Accordion',           path: '/ontario/accordion',             group: 'ontario', source: AccordionSrc },
  { label: 'Aside',               path: '/ontario/aside',                 group: 'ontario', source: AsideSrc },
  { label: 'Back To Top',         path: '/ontario/back-to-top',           group: 'ontario', source: BackToTopSrc },
  { label: 'Badge',               path: '/ontario/badge',                 group: 'ontario', source: BadgeSrc },
  { label: 'Blockquote',          path: '/ontario/blockquote',            group: 'ontario', source: BlockquoteSrc },
  { label: 'Button',              path: '/ontario/button',                group: 'ontario', source: ButtonSrc },
  { label: 'Callout',             path: '/ontario/callout',               group: 'ontario', source: CalloutSrc },
  { label: 'Card',                path: '/ontario/card',                  group: 'ontario', source: CardSrc },
  { label: 'Card Collection',     path: '/ontario/card-collection',       group: 'ontario', source: CardCollectionSrc },
  { label: 'Checkboxes',          path: '/ontario/checkboxes',            group: 'ontario', source: CheckboxesSrc },
  { label: 'Critical Alert',      path: '/ontario/critical-alert',        group: 'ontario', source: CriticalAlertSrc },
  { label: 'Date Input',          path: '/ontario/date-input',            group: 'ontario', source: DateInputSrc },
  { label: 'Dropdown List',       path: '/ontario/dropdown-list',         group: 'ontario', source: DropdownListSrc },
  { label: 'Fieldset',            path: '/ontario/fieldset',              group: 'ontario', source: FieldsetSrc },
  { label: 'Footer',              path: '/ontario/footer',                group: 'ontario', source: FooterSrc },
  { label: 'Form Container',      path: '/ontario/form-container',        group: 'ontario', source: FormContainerSrc },
  { label: 'Header',              path: '/ontario/header',                group: 'ontario', source: HeaderSrc },
  { label: 'Header Menu Tabs',    path: '/ontario/header-menu-tabs',      group: 'ontario', source: HeaderMenuTabsSrc },
  { label: 'Header Overflow Menu',path: '/ontario/header-overflow-menu',  group: 'ontario', source: HeaderOverflowMenuSrc },
  { label: 'Hint Expander',       path: '/ontario/hint-expander',         group: 'ontario', source: HintExpanderSrc },
  { label: 'Hint Text',           path: '/ontario/hint-text',             group: 'ontario', source: HintTextSrc },
  { label: 'Input',               path: '/ontario/input',                 group: 'ontario', source: InputSrc },
  { label: 'Language Toggle',     path: '/ontario/language-toggle',       group: 'ontario', source: LanguageToggleSrc },
  { label: 'Loading Indicator',   path: '/ontario/loading-indicator',     group: 'ontario', source: LoadingIndicatorSrc },
  { label: 'Page Alert',          path: '/ontario/page-alert',            group: 'ontario', source: PageAlertSrc },
  { label: 'Radio Buttons',       path: '/ontario/radio-buttons',         group: 'ontario', source: RadioButtonsSrc },
  { label: 'Search Box',          path: '/ontario/search-box',            group: 'ontario', source: SearchBoxSrc },
  { label: 'Step Indicator',      path: '/ontario/step-indicator',        group: 'ontario', source: StepIndicatorSrc },
  { label: 'Summary List',        path: '/ontario/summary-list',          group: 'ontario', source: SummaryListSrc },
  { label: 'Table',               path: '/ontario/table',                 group: 'ontario', source: TableSrc },
  { label: 'Task',                path: '/ontario/task',                  group: 'ontario', source: TaskSrc },
  { label: 'Task List',           path: '/ontario/task-list',             group: 'ontario', source: TaskListSrc },
  { label: 'Textarea',            path: '/ontario/textarea',              group: 'ontario', source: TextareaSrc },
];
