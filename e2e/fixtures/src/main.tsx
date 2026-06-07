import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { SfGpsDsUsGovProvider } from '@sfgps-ds/react-uswds';
import ModalPage from './pages/ModalPage';
import ComboBoxPage from './pages/ComboBoxPage';
import BannerPage from './pages/BannerPage';
import CharacterCountPage from './pages/CharacterCountPage';
import TablePage from './pages/TablePage';
import SiteAlertPage from './pages/SiteAlertPage';
import DatePickerPage from './pages/DatePickerPage';
import SidePanelPage from './pages/SidePanelPage';
import NavPage from './pages/NavPage';
import RadioPage from './pages/RadioPage';
import HomePage from './pages/HomePage';
import CivicPage from './pages/CivicPage';
import AuthPage from './pages/AuthPage';
import DataPage from './pages/DataPage';
import ProgramPage from './pages/ProgramPage';
import WizardPage from './pages/WizardPage';
import TopicPage from './pages/TopicPage';
import AgentforceWidgetPage from './pages/AgentforceWidgetPage';
import CheckboxPage from './pages/CheckboxPage';
import FileInputPage from './pages/FileInputPage';
import InputMaskPage from './pages/InputMaskPage';
import InputPrefixSuffixPage from './pages/InputPrefixSuffixPage';
import RangeInputPage from './pages/RangeInputPage';
import MemorableDatePage from './pages/MemorableDatePage';
import DateRangePickerPage from './pages/DateRangePickerPage';
import IdentifierPage from './pages/IdentifierPage';
import MediaBlockPage from './pages/MediaBlockPage';
import AccInlineLayoutPage from './pages/AccInlineLayoutPage';

// The fixtures app resolves assets from the static resources directory.
// In E2E we don't need real USWDS assets — empty string is fine for non-image tests.
const ASSETS_BASE = '/uswds-assets';

function App() {
  return (
    <SfGpsDsUsGovProvider assetsBasePath={ASSETS_BASE}>
      <BrowserRouter>
        <nav style={{ padding: '8px', borderBottom: '1px solid #ccc' }}>
          <Link to="/modal" style={{ marginRight: '16px' }}>Modal</Link>
          <Link to="/combobox" style={{ marginRight: '16px' }}>ComboBox</Link>
          <Link to="/banner" style={{ marginRight: '16px' }}>Banner</Link>
          <Link to="/character-count" style={{ marginRight: '16px' }}>CharacterCount</Link>
          <Link to="/table" style={{ marginRight: '16px' }}>Table</Link>
          <Link to="/site-alert" style={{ marginRight: '16px' }}>SiteAlert</Link>
          <Link to="/datepicker" style={{ marginRight: '16px' }}>DatePicker</Link>
          <Link to="/sidepanel" style={{ marginRight: '16px' }}>SidePanel</Link>
          <Link to="/nav" style={{ marginRight: '16px' }}>Nav</Link>
          <Link to="/radio" style={{ marginRight: '16px' }}>Radio</Link>
          <Link to="/home" style={{ marginRight: '16px' }}>Home</Link>
          <Link to="/civic" style={{ marginRight: '16px' }}>Civic</Link>
          <Link to="/auth" style={{ marginRight: '16px' }}>Auth</Link>
          <Link to="/data" style={{ marginRight: '16px' }}>Data</Link>
          <Link to="/program" style={{ marginRight: '16px' }}>Program</Link>
          <Link to="/request" style={{ marginRight: '16px' }}>Wizard</Link>
          <Link to="/topic" style={{ marginRight: '16px' }}>Topic</Link>
          <Link to="/agentforce" style={{ marginRight: '16px' }}>Agentforce</Link>
          <Link to="/checkbox" style={{ marginRight: '16px' }}>Checkbox</Link>
          <Link to="/fileinput" style={{ marginRight: '16px' }}>FileInput</Link>
          <Link to="/inputmask" style={{ marginRight: '16px' }}>InputMask</Link>
          <Link to="/inputprefixsuffix" style={{ marginRight: '16px' }}>InputPrefixSuffix</Link>
          <Link to="/rangeinput" style={{ marginRight: '16px' }}>RangeInput</Link>
          <Link to="/memorabledate" style={{ marginRight: '16px' }}>MemorableDate</Link>
          <Link to="/daterangepicker" style={{ marginRight: '16px' }}>DateRangePicker</Link>
          <Link to="/identifier" style={{ marginRight: '16px' }}>Identifier</Link>
          <Link to="/mediablock" style={{ marginRight: '16px' }}>MediaBlock</Link>
          <Link to="/acc-inline">AccInlineLayout</Link>
        </nav>
        <main id="main-content" style={{ padding: '24px' }}>
          <Routes>
            <Route path="/modal" element={<ModalPage />} />
            <Route path="/combobox" element={<ComboBoxPage />} />
            <Route path="/banner" element={<BannerPage />} />
            <Route path="/character-count" element={<CharacterCountPage />} />
            <Route path="/table" element={<TablePage />} />
            <Route path="/site-alert" element={<SiteAlertPage />} />
            <Route path="/datepicker" element={<DatePickerPage />} />
            <Route path="/sidepanel" element={<SidePanelPage />} />
            <Route path="/nav" element={<NavPage />} />
            <Route path="/radio" element={<RadioPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/civic" element={<CivicPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/data" element={<DataPage />} />
            <Route path="/program" element={<ProgramPage />} />
            <Route path="/request" element={<WizardPage />} />
            <Route path="/topic" element={<TopicPage />} />
            <Route path="/agentforce" element={<AgentforceWidgetPage />} />
            <Route path="/checkbox" element={<CheckboxPage />} />
            <Route path="/fileinput" element={<FileInputPage />} />
            <Route path="/inputmask" element={<InputMaskPage />} />
            <Route path="/inputprefixsuffix" element={<InputPrefixSuffixPage />} />
            <Route path="/rangeinput" element={<RangeInputPage />} />
            <Route path="/memorabledate" element={<MemorableDatePage />} />
            <Route path="/daterangepicker" element={<DateRangePickerPage />} />
            <Route path="/identifier" element={<IdentifierPage />} />
            <Route path="/mediablock" element={<MediaBlockPage />} />
            <Route path="/acc-inline" element={<AccInlineLayoutPage />} />
          </Routes>
        </main>
      </BrowserRouter>
    </SfGpsDsUsGovProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
