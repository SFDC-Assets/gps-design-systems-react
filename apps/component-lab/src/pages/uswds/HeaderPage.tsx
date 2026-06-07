import { Header, Nav } from '@sfgps-ds/react-uswds';
import type { NavItem } from '@sfgps-ds/react-uswds';

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', current: true },
  { label: 'Services', href: '#services', items: [
    { label: 'Benefits', href: '#benefits' },
    { label: 'Grants', href: '#grants' },
  ]},
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function HeaderPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Header</h1>
      <Header
        agencyName="U.S. Example Agency"
        agencyLogoAlt="Agency logo"
        agencyUrl="/"
        nav={<Nav ariaLabel="Primary navigation" items={NAV_ITEMS} />}
      />
      <p data-testid="result">Rendered</p>
    </main>
  );
}
