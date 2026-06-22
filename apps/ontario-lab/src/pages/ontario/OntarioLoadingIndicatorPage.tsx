import { OntarioLoadingIndicator } from '@sfgps-ds/react-ontario';

export default function OntarioLoadingIndicatorPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Loading Indicator</h1>
      <div style={{ position: 'relative', minHeight: '200px', border: '1px solid #dfe1e2' }}>
        <OntarioLoadingIndicator isLoading={true} fullScreenOverlay={false} />
      </div>
    </main>
  );
}
