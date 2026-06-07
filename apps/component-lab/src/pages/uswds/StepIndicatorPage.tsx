import { StepIndicator } from '@sfgps-ds/react-uswds';

const STEPS = [
  { label: 'Personal information', status: 'complete' as const },
  { label: 'Household members', status: 'complete' as const },
  { label: 'Income and benefits', status: 'current' as const },
  { label: 'Review and submit', status: 'incomplete' as const },
];

export default function StepIndicatorPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>StepIndicator</h1>
      <StepIndicator steps={STEPS} />
      <div style={{ marginTop: '32px' }}>
        <h2>With counters</h2>
        <StepIndicator steps={STEPS} counters />
      </div>
    </main>
  );
}
