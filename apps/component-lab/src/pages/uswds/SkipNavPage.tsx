import { Skipnav } from '@sfgps-ds/react-uswds';

export default function SkipNavPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <Skipnav href="#main-content" label="Skip to main content" />
      <h1>SkipNav</h1>
      <p>Tab to this page to see the skip navigation link appear at top of page.</p>
    </main>
  );
}
