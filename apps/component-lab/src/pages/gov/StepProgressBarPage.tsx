import { StepProgressBar } from '@gov-ido/gov-components';

export default function StepProgressBarPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>StepProgressBar</h1>
      <StepProgressBar totalSteps={4} currentStep={2} label="Application progress" showLabel stepLabels={['Start', 'Details', 'Review', 'Submit']} />
    </main>
  );
}
