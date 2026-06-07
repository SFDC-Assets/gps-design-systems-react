import { ExpandableAlert } from '@gov-ido/gov-components';

export default function ExpandableAlertPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ExpandableAlert</h1>
      <ExpandableAlert
        severity="warning"
        summary="Your application is missing required documents"
        details="Please upload a photo ID, proof of address, and proof of income within 30 days or your application may be closed."
      />
      <div style={{ marginTop: '24px' }}>
        <ExpandableAlert
          severity="info"
          summary="System maintenance scheduled"
          details="The portal will be unavailable June 20 from 2:00 AM to 6:00 AM Eastern time."
        />
      </div>
    </main>
  );
}
