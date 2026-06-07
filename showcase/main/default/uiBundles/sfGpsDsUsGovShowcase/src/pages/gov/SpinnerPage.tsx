import { Spinner } from '@gov-ido/gov-components';

export default function SpinnerPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Spinner</h1>
      <Spinner label="Loading your application..." />
      <div style={{ marginTop: '24px' }}>
        <Spinner label="Small spinner" size="sm" />
      </div>
      <div style={{ marginTop: '24px' }}>
        <Spinner label="Large spinner" size="lg" />
      </div>
    </main>
  );
}
