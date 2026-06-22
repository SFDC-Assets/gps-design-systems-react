import { OntarioHeader } from '@sfgps-ds/react-ontario';

export default function OntarioHeaderPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Header</h1>
      <OntarioHeader
        type="application"
        applicationHeaderInfo={{ title: 'My Application', href: 'https://ontario.ca' }}
      />
    </div>
  );
}
