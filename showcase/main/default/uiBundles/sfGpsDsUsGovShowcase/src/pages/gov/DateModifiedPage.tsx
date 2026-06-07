import { DateModified } from '@gov-ido/gov-components';

export default function DateModifiedPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>DateModified</h1>
      <DateModified date="2025-06-15" />
      <div style={{ marginTop: '16px' }}>
        <DateModified date="2025-06-15T14:30:00" showTime />
      </div>
    </main>
  );
}
