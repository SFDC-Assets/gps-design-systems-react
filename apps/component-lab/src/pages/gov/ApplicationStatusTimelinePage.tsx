import { ApplicationStatusTimeline } from '@gov-ido/gov-components';

const STEPS = [
  { id: 'submitted', label: 'Application submitted', status: 'completed' as const, date: '2025-05-01' },
  { id: 'review', label: 'Under review', status: 'completed' as const, date: '2025-05-07' },
  { id: 'verification', label: 'Identity verification', status: 'current' as const },
  { id: 'decision', label: 'Decision', status: 'not-started' as const },
];

export default function ApplicationStatusTimelinePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ApplicationStatusTimeline</h1>
      <ApplicationStatusTimeline steps={STEPS} currentStepId="verification" />
    </main>
  );
}
