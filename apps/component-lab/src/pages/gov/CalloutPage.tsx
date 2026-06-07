import { Callout } from '@gov-ido/gov-components';

export default function CalloutPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Callout</h1>
      <Callout heading="Did you know?">
        You may be eligible for multiple programs. Apply for all that you qualify for.
      </Callout>
      <div style={{ marginTop: '24px' }}>
        <Callout
          heading="Need help applying?"
          actions={[{ label: 'Find local office', href: '/offices' }]}
        >
          Free in-person assistance is available at your local benefits office.
        </Callout>
      </div>
    </main>
  );
}
