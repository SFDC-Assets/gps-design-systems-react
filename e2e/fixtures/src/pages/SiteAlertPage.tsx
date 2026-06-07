/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import { SiteAlert } from '@sfgps-ds/react-uswds';

export default function SiteAlertPage() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <div>
      <h1>SiteAlert fixture</h1>

      {/* Info variant — standard */}
      <SiteAlert
        variant="info"
        heading="Informational notice"
        ariaLabel="Informational site alert"
        body="<p>This is an informational site alert.</p>"
      />

      {/* Warning variant */}
      <div style={{ marginTop: '16px' }}>
        <SiteAlert
          variant="warning"
          heading="Warning notice"
          ariaLabel="Warning site alert"
          body="<p>This is a warning site alert.</p>"
        />
      </div>

      {/* Dismissible variant */}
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
        <p id="dismissed-confirmation">Alert was dismissed.</p>
      )}
    </div>
  );
}
