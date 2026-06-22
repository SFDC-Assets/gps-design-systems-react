import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { OntarioProvider } from '@sfgps-ds/react-ontario';
import '@ongov/ontario-design-system-global-styles/dist/styles/css/compiled/ontario-theme.min.css';
import './shell.css';
import Shell, { WelcomePage } from './Shell';
import DemoShell from './DemoShell';

const AccordionPage          = lazy(() => import('./pages/ontario/OntarioAccordionPage'));
const AsidePage              = lazy(() => import('./pages/ontario/OntarioAsidePage'));
const BackToTopPage          = lazy(() => import('./pages/ontario/OntarioBackToTopPage'));
const BadgePage              = lazy(() => import('./pages/ontario/OntarioBadgePage'));
const BlockquotePage         = lazy(() => import('./pages/ontario/OntarioBlockquotePage'));
const ButtonPage             = lazy(() => import('./pages/ontario/OntarioButtonPage'));
const CalloutPage            = lazy(() => import('./pages/ontario/OntarioCalloutPage'));
const CardPage               = lazy(() => import('./pages/ontario/OntarioCardPage'));
const CardCollectionPage     = lazy(() => import('./pages/ontario/OntarioCardCollectionPage'));
const CheckboxesPage         = lazy(() => import('./pages/ontario/OntarioCheckboxesPage'));
const CriticalAlertPage      = lazy(() => import('./pages/ontario/OntarioCriticalAlertPage'));
const DateInputPage          = lazy(() => import('./pages/ontario/OntarioDateInputPage'));
const DropdownListPage       = lazy(() => import('./pages/ontario/OntarioDropdownListPage'));
const FieldsetPage           = lazy(() => import('./pages/ontario/OntarioFieldsetPage'));
const FooterPage             = lazy(() => import('./pages/ontario/OntarioFooterPage'));
const FormContainerPage      = lazy(() => import('./pages/ontario/OntarioFormContainerPage'));
const HeaderPage             = lazy(() => import('./pages/ontario/OntarioHeaderPage'));
const HeaderMenuTabsPage     = lazy(() => import('./pages/ontario/OntarioHeaderMenuTabsPage'));
const HeaderOverflowMenuPage = lazy(() => import('./pages/ontario/OntarioHeaderOverflowMenuPage'));
const HintExpanderPage       = lazy(() => import('./pages/ontario/OntarioHintExpanderPage'));
const HintTextPage           = lazy(() => import('./pages/ontario/OntarioHintTextPage'));
const InputPage              = lazy(() => import('./pages/ontario/OntarioInputPage'));
const LanguageTogglePage     = lazy(() => import('./pages/ontario/OntarioLanguageTogglePage'));
const LoadingIndicatorPage   = lazy(() => import('./pages/ontario/OntarioLoadingIndicatorPage'));
const PageAlertPage          = lazy(() => import('./pages/ontario/OntarioPageAlertPage'));
const RadioButtonsPage       = lazy(() => import('./pages/ontario/OntarioRadioButtonsPage'));
const SearchBoxPage          = lazy(() => import('./pages/ontario/OntarioSearchBoxPage'));
const StepIndicatorPage      = lazy(() => import('./pages/ontario/OntarioStepIndicatorPage'));
const SummaryListPage        = lazy(() => import('./pages/ontario/OntarioSummaryListPage'));
const TablePage              = lazy(() => import('./pages/ontario/OntarioTablePage'));
const TaskPage               = lazy(() => import('./pages/ontario/OntarioTaskPage'));
const TaskListPage           = lazy(() => import('./pages/ontario/OntarioTaskListPage'));
const TextareaPage           = lazy(() => import('./pages/ontario/OntarioTextareaPage'));

const ASSETS_BASE = import.meta.env.BASE_URL + 'ontario-assets';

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
  return (
    <OntarioProvider assetsBasePath={ASSETS_BASE}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Shell />}>
            <Route index element={<WelcomePage />} />
            <Route path="/ontario/accordion"             element={wrap(AccordionPage)} />
            <Route path="/ontario/aside"                 element={wrap(AsidePage)} />
            <Route path="/ontario/back-to-top"           element={wrap(BackToTopPage)} />
            <Route path="/ontario/badge"                 element={wrap(BadgePage)} />
            <Route path="/ontario/blockquote"            element={wrap(BlockquotePage)} />
            <Route path="/ontario/button"                element={wrap(ButtonPage)} />
            <Route path="/ontario/callout"               element={wrap(CalloutPage)} />
            <Route path="/ontario/card"                  element={wrap(CardPage)} />
            <Route path="/ontario/card-collection"       element={wrap(CardCollectionPage)} />
            <Route path="/ontario/checkboxes"            element={wrap(CheckboxesPage)} />
            <Route path="/ontario/critical-alert"        element={wrap(CriticalAlertPage)} />
            <Route path="/ontario/date-input"            element={wrap(DateInputPage)} />
            <Route path="/ontario/dropdown-list"         element={wrap(DropdownListPage)} />
            <Route path="/ontario/fieldset"              element={wrap(FieldsetPage)} />
            <Route path="/ontario/footer"                element={wrap(FooterPage)} />
            <Route path="/ontario/form-container"        element={wrap(FormContainerPage)} />
            <Route path="/ontario/header"                element={wrap(HeaderPage)} />
            <Route path="/ontario/header-menu-tabs"      element={wrap(HeaderMenuTabsPage)} />
            <Route path="/ontario/header-overflow-menu"  element={wrap(HeaderOverflowMenuPage)} />
            <Route path="/ontario/hint-expander"         element={wrap(HintExpanderPage)} />
            <Route path="/ontario/hint-text"             element={wrap(HintTextPage)} />
            <Route path="/ontario/input"                 element={wrap(InputPage)} />
            <Route path="/ontario/language-toggle"       element={wrap(LanguageTogglePage)} />
            <Route path="/ontario/loading-indicator"     element={wrap(LoadingIndicatorPage)} />
            <Route path="/ontario/page-alert"            element={wrap(PageAlertPage)} />
            <Route path="/ontario/radio-buttons"         element={wrap(RadioButtonsPage)} />
            <Route path="/ontario/search-box"            element={wrap(SearchBoxPage)} />
            <Route path="/ontario/step-indicator"        element={wrap(StepIndicatorPage)} />
            <Route path="/ontario/summary-list"          element={wrap(SummaryListPage)} />
            <Route path="/ontario/table"                 element={wrap(TablePage)} />
            <Route path="/ontario/task"                  element={wrap(TaskPage)} />
            <Route path="/ontario/task-list"             element={wrap(TaskListPage)} />
            <Route path="/ontario/textarea"              element={wrap(TextareaPage)} />
          </Route>
        </Routes>
      </HashRouter>
    </OntarioProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
