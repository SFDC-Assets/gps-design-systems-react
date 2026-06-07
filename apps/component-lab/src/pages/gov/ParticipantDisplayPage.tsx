import { ParticipantDisplay } from '@gov-ido/gov-components';

export default function ParticipantDisplayPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ParticipantDisplay</h1>
      <ParticipantDisplay
        participants={[
          { id: 'p1', name: 'Jane Smith', role: 'Primary applicant', status: 'active' },
          { id: 'p2', name: 'John Smith', role: 'Household member', status: 'active' },
          { id: 'p3', name: 'Emma Smith', role: 'Dependent child', status: 'active', age: 8 },
        ]}
      />
    </main>
  );
}
