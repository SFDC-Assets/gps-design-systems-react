import { OntarioPageAlert } from '@sfgps-ds/react-ontario';

export default function OntarioPageAlertPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Page Alert</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <OntarioPageAlert type="informational" heading="Information" content="This is an informational alert." />
        <OntarioPageAlert type="warning" heading="Warning" content="This is a warning alert." />
        <OntarioPageAlert type="success" heading="Success" content="This is a success alert." />
        <OntarioPageAlert type="error" heading="Error" content="This is an error alert." />
      </div>
    </main>
  );
}
