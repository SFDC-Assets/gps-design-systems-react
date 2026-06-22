import { OntarioStepIndicator } from '@sfgps-ds/react-ontario';

export default function OntarioStepIndicatorPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Step Indicator</h1>
      <OntarioStepIndicator
        currentStep={2}
        numberOfSteps={4}
        backButtonText="Back"
        backButtonUrl="/step-1"
      />
    </main>
  );
}
