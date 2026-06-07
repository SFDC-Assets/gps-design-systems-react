import { MaintenanceBanner } from '@gov-ido/gov-components';

export default function MaintenanceBannerPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>MaintenanceBanner</h1>
      <MaintenanceBanner
        status="upcoming"
        startTime="2025-06-20T02:00:00"
        endTime="2025-06-20T06:00:00"
        systemName="Benefits portal"
        timeZone="America/New_York"
      />
      <div style={{ marginTop: '24px' }}>
        <MaintenanceBanner
          status="active"
          systemName="Payment system"
          message="Payments are temporarily unavailable."
          dismissible
        />
      </div>
    </main>
  );
}
