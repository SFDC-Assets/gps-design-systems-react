import { Alert } from '@sfgps-ds/react-uswds';

export default function AlertPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Alert</h1>

      <Alert variant="info" heading="Informational" headingLevel="h2" body="This is an info alert." />

      <div style={{ marginTop: '16px' }}>
        <Alert variant="success" heading="Success" headingLevel="h2" body="Operation completed." />
      </div>

      <div style={{ marginTop: '16px' }}>
        <Alert variant="warning" heading="Warning" headingLevel="h2" body="Proceed with caution." />
      </div>

      <div style={{ marginTop: '16px' }}>
        <Alert variant="error" heading="Error" headingLevel="h2" body="Something went wrong." />
      </div>

      <div style={{ marginTop: '16px' }}>
        <Alert variant="info" heading="Slim alert" headingLevel="h2" slim body="This is a slim alert." />
      </div>
    </main>
  );
}
