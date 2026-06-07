import { useState } from 'react';
import { Nav, type NavItem } from '@sfgps-ds/react-uswds';

const FLAT_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', current: true },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const ITEMS_WITH_SUBMENU: NavItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Services',
    items: [
      { label: 'Service A', href: '#service-a' },
      { label: 'Service B', href: '#service-b' },
      { label: 'Service C', href: '#service-c' },
    ],
  },
  { label: 'About', href: '#about' },
];

export default function NavPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Nav</h1>

      <section aria-label="Flat nav">
        <h2 style={{ fontSize: '1rem' }}>Flat navigation</h2>
        <Nav items={FLAT_ITEMS} ariaLabel="Flat navigation" />
      </section>

      <section aria-label="Submenu nav" style={{ marginTop: '32px' }}>
        <h2 style={{ fontSize: '1rem' }}>Navigation with submenu</h2>
        <Nav
          items={ITEMS_WITH_SUBMENU}
          ariaLabel="Primary navigation"
          isOpen={isOpen}
        />
      </section>

      <button
        type="button"
        id="toggle-mobile-nav"
        style={{ marginTop: '16px' }}
        onClick={() => setIsOpen((o) => !o)}
      >
        Toggle mobile nav
      </button>
    </main>
  );
}
