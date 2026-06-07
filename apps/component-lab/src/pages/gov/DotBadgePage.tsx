import { DotBadge, NumberBadge } from '@gov-ido/gov-components';

export default function DotBadgePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>DotBadge / NumberBadge</h1>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <DotBadge label="New notification" />
        <DotBadge label="Warning" color="warning" />
        <DotBadge label="Error" color="error" />
        <NumberBadge label="3 unread messages" count={3} />
        <NumberBadge label="12 alerts" count={12} color="error" />
      </div>
    </main>
  );
}
