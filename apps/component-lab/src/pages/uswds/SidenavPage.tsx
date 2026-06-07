import { Sidenav } from '@sfgps-ds/react-uswds';

const ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Eligibility', href: '#eligibility', current: true },
  { label: 'How to apply', href: '#apply' },
  { label: 'After you apply', href: '#after' },
];

export default function SidenavPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Sidenav</h1>
      <Sidenav items={ITEMS} ariaLabel="Section navigation" />
    </main>
  );
}
