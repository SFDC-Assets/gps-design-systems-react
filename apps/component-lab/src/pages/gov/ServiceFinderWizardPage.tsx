import { useState } from 'react';
import { ServiceFinderWizard } from '@gov-ido/gov-components';

const STEPS = [
  {
    id: 'citizenship',
    question: 'Are you a U.S. citizen or national?',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
  {
    id: 'income',
    question: 'Is your household income below 130% of the federal poverty level?',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'unsure', label: "I'm not sure" },
    ],
  },
];

export default function ServiceFinderWizardPage() {
  const [result, setResult] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ServiceFinderWizard</h1>
      <ServiceFinderWizard
        steps={STEPS}
        heading="Check your eligibility"
        showProgress
        onComplete={(answers) => setResult(`Complete: ${JSON.stringify(answers)}`)}
        onStepChange={(stepId) => setResult(`Step: ${stepId}`)}
      />
      <p data-testid="result">{result || 'Wizard in progress'}</p>
    </main>
  );
}
