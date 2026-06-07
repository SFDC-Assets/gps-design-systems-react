import { SaveInProgressNotice } from '@gov-ido/gov-components';

export default function SaveInProgressPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SaveInProgress</h1>
      <SaveInProgressNotice
        status="saving"
        applicationId="APP-2025-00123"
        lastSaved="2025-06-14T10:30:00"
        expirationDate="2025-07-14"
      />
      <div style={{ marginTop: '24px' }}>
        <SaveInProgressNotice
          status="saved"
          applicationId="APP-2025-00123"
          lastSaved="2025-06-14T10:30:00"
          expirationDate="2025-07-14"
          returnHref="/application/resume"
        />
      </div>
    </main>
  );
}
