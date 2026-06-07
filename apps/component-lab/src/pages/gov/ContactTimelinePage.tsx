import { ContactTimeline } from '@gov-ido/gov-components';

const ENTRIES = [
  { id: '1', date: '2025-06-10', type: 'Phone call', summary: 'Discussed missing documents', agentName: 'Agent Rivera', defaultOpen: true },
  { id: '2', date: '2025-06-05', type: 'Email', summary: 'Sent verification instructions', agentName: 'System' },
  { id: '3', date: '2025-05-28', type: 'In-person', summary: 'Initial intake interview', agentName: 'Agent Chen' },
];

export default function ContactTimelinePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ContactTimeline</h1>
      <ContactTimeline entries={ENTRIES} />
    </main>
  );
}
