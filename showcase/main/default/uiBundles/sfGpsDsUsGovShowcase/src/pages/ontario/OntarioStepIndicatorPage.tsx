import { OntarioStepIndicator } from '@sfgps-ds/react-ontario';

export default function OntarioStepIndicatorPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Step Indicator</h1>
      <OntarioStepIndicator
        currentStep={2}
        numberOfSteps={4}
        showBackButton={true}
        backButtonUrl="/step-1"
      />
    </div>
  );
}
