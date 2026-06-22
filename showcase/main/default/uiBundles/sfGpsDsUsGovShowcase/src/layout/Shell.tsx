import { useNavigate, useLocation, Outlet } from 'react-router';
import {
  Skipnav,
  Banner,
  Header,
  Nav,
  Footer,
} from '@sfgps-ds/react-uswds';
import type { NavItem } from '@sfgps-ds/react-uswds';

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/home' },
  {
    label: 'Patterns',
    items: [
      { label: 'Civic Info', href: '/civic' },
      { label: 'Sign In', href: '/auth' },
      { label: 'Data Explorer', href: '/data' },
      { label: 'Program Portal', href: '/program' },
      { label: 'FOIA Wizard', href: '/request' },
      { label: 'Topic Guide', href: '/topic' },
    ],
  },
  {
    label: 'Components',
    items: [
      { label: 'Alerts & Banners', href: '/banner' },
      { label: 'ComboBox', href: '/combobox' },
      { label: 'Date Picker', href: '/datepicker' },
      { label: 'Date Range Picker', href: '/daterangepicker' },
      { label: 'Memorable Date', href: '/memorabledate' },
      { label: 'Checkbox', href: '/checkbox' },
      { label: 'Radio', href: '/radio' },
      { label: 'Character Count', href: '/character-count' },
      { label: 'File Input', href: '/fileinput' },
      { label: 'Input Mask', href: '/inputmask' },
      { label: 'Input Prefix/Suffix', href: '/inputprefixsuffix' },
      { label: 'Range Input', href: '/rangeinput' },
      { label: 'Modal', href: '/modal' },
      { label: 'Side Panel', href: '/sidepanel' },
      { label: 'Site Alert', href: '/site-alert' },
      { label: 'Table', href: '/table' },
      { label: 'Navigation', href: '/nav' },
      { label: 'Identifier', href: '/identifier' },
      { label: 'Media Block', href: '/mediablock' },
    ],
  },
  { label: 'Agentforce', href: '/agentforce' },
  {
    label: 'Ontario',
    items: [
      { label: 'Accordion', href: '/ontario/accordion' },
      { label: 'Aside', href: '/ontario/aside' },
      { label: 'Back To Top', href: '/ontario/back-to-top' },
      { label: 'Badge', href: '/ontario/badge' },
      { label: 'Blockquote', href: '/ontario/blockquote' },
      { label: 'Button', href: '/ontario/button' },
      { label: 'Callout', href: '/ontario/callout' },
      { label: 'Card', href: '/ontario/card' },
      { label: 'Card Collection', href: '/ontario/card-collection' },
      { label: 'Checkboxes', href: '/ontario/checkboxes' },
      { label: 'Critical Alert', href: '/ontario/critical-alert' },
      { label: 'Date Input', href: '/ontario/date-input' },
      { label: 'Dropdown List', href: '/ontario/dropdown-list' },
      { label: 'Fieldset', href: '/ontario/fieldset' },
      { label: 'Footer', href: '/ontario/footer' },
      { label: 'Form Container', href: '/ontario/form-container' },
      { label: 'Header', href: '/ontario/header' },
      { label: 'Header Menu Tabs', href: '/ontario/header-menu-tabs' },
      { label: 'Header Overflow Menu', href: '/ontario/header-overflow-menu' },
      { label: 'Hint Expander', href: '/ontario/hint-expander' },
      { label: 'Hint Text', href: '/ontario/hint-text' },
      { label: 'Input', href: '/ontario/input' },
      { label: 'Language Toggle', href: '/ontario/language-toggle' },
      { label: 'Loading Indicator', href: '/ontario/loading-indicator' },
      { label: 'Page Alert', href: '/ontario/page-alert' },
      { label: 'Radio Buttons', href: '/ontario/radio-buttons' },
      { label: 'Search Box', href: '/ontario/search-box' },
      { label: 'Step Indicator', href: '/ontario/step-indicator' },
      { label: 'Summary List', href: '/ontario/summary-list' },
      { label: 'Table', href: '/ontario/table' },
      { label: 'Task', href: '/ontario/task' },
      { label: 'Task List', href: '/ontario/task-list' },
      { label: 'Textarea', href: '/ontario/textarea' },
    ],
  },
];

export default function Shell() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItemsWithCurrent: NavItem[] = NAV_ITEMS.map((item) => ({
    ...item,
    current: item.href ? location.pathname === item.href : false,
    items: item.items?.map((sub) => ({
      ...sub,
      current: location.pathname === sub.href,
    })),
  }));

  function handleNavClick(href: string) {
    navigate(href);
  }

  return (
    <>
      <Skipnav href="#main-content" />
      <Banner type="gov" />
      <Header
        agencyName="USWDS React Showcase"
        nav={
          <Nav
            items={navItemsWithCurrent}
            onClose={handleNavClick as never}
          />
        }
      />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer variant="slim" />
    </>
  );
}
