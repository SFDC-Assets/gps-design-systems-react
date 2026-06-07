import { ProgressCircle } from '@gov-ido/gov-components';

export default function ProgressCirclePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ProgressCircle</h1>
      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        <ProgressCircle progress={25} label="25% complete" />
        <ProgressCircle progress={65} label="65% complete" />
        <ProgressCircle progress={100} label="Complete" />
      </div>
    </main>
  );
}
