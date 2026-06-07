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
