import { StatusBadge } from '@gov-ido/gov-components';

export default function StatusBadgePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>StatusBadge</h1>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <StatusBadge status="active" />
        <StatusBadge status="inactive" />
        <StatusBadge status="pending" />
        <StatusBadge status="closed" />
        <StatusBadge status="approved" />
        <StatusBadge status="denied" />
      </div>
    </main>
  );
}
