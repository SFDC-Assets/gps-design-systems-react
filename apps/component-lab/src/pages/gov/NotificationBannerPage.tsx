import { useState } from 'react';
import { NotificationBanner } from '@gov-ido/gov-components';

export default function NotificationBannerPage() {
  const [dismissed, setDismissed] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>NotificationBanner</h1>
      {!dismissed && (
        <NotificationBanner
          heading="Important update"
          variant="success"
          dismissible
          onDismiss={() => setDismissed(true)}
        >
          Your application status has been updated to <strong>Approved</strong>.
        </NotificationBanner>
      )}
      <p data-testid="result">{dismissed ? 'Dismissed' : 'Visible'}</p>
    </main>
  );
}
