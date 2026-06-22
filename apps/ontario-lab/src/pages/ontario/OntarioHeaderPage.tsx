import { OntarioHeader } from '@sfgps-ds/react-ontario';

export default function OntarioHeaderPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Header</h1>
      <OntarioHeader
        type="application"
        applicationHeaderInfo={{ title: 'My Application', href: 'https://ontario.ca' }}
      />
    </main>
  );
}
