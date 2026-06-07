import { useState } from 'react';
import { SiteAlert } from '@sfgps-ds/react-uswds';

export default function SiteAlertPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SiteAlert</h1>

      <SiteAlert
        variant="info"
        heading="Informational notice"
        ariaLabel="Informational site alert"
        body="<p>This is an informational site alert.</p>"
      />

      <div style={{ marginTop: '16px' }}>
        <SiteAlert
          variant="warning"
          heading="Warning notice"
          ariaLabel="Warning site alert"
          body="<p>This is a warning site alert.</p>"
        />
      </div>

      <div style={{ marginTop: '16px' }}>
        {!dismissed && (
          <SiteAlert
            variant="info"
            heading="Dismissible notice"
            ariaLabel="Dismissible site alert"
            dismissible
            onUswdsdismiss={() => setDismissed(true)}
          >
            <p>This alert can be dismissed.</p>
          </SiteAlert>
        )}
      </div>
      {dismissed && (
        <p data-testid="result">Alert was dismissed.</p>
      )}
    </main>
  );
}
