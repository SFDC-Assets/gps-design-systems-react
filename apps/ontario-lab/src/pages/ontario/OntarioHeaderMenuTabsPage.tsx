import { OntarioHeaderMenuTabs } from '@sfgps-ds/react-ontario';

const MENU_ITEMS = [
  { title: 'Home', href: 'https://ontario.ca', 'drupal-menu-hierarchy': [], 'drupal-menu-machine-name': [] },
  { title: 'Services', href: 'https://ontario.ca/services', 'drupal-menu-hierarchy': [], 'drupal-menu-machine-name': [] },
];

export default function OntarioHeaderMenuTabsPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Header Menu Tabs</h1>
      <OntarioHeaderMenuTabs menuItems={MENU_ITEMS} focusActiveTabOnOpen={false} />
    </main>
  );
}
