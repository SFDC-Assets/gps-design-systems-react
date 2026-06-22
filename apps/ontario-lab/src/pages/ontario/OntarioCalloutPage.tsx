import { OntarioCallout } from '@sfgps-ds/react-ontario';

export default function OntarioCalloutPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Callout</h1>
      <OntarioCallout headingContent="Important" content="This is a callout with helpful information." />
    </main>
  );
}
