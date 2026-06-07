import { VirtualQueueEntry } from '@gov-ido/gov-components';

export default function VirtualQueueEntryPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>VirtualQueueEntry</h1>
      <VirtualQueueEntry
        queueName="Benefits office — Washington DC"
        estimatedWait={25}
        position={4}
        confirmationCode="Q-2025-4821"
        fallbackChannels={[
          { type: 'phone', label: 'Call instead', href: 'tel:18005551234' },
          { type: 'online', label: 'Continue online', href: '/apply-online' },
        ]}
      />
    </main>
  );
}
