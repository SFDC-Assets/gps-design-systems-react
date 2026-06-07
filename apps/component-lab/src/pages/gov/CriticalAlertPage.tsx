import { CriticalAlert } from '@gov-ido/gov-components';

export default function CriticalAlertPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CriticalAlert</h1>
      <CriticalAlert
        message="Your benefits will be terminated on June 30, 2025 unless you complete a renewal."
        actions={[
          { label: 'Renew now', href: '/renew', variant: 'default' },
          { label: 'Request extension', href: '/extension', variant: 'outline' },
        ]}
      />
    </main>
  );
}
