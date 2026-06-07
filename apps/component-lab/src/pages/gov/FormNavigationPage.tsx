import { useState } from 'react';
import { FormNavigation } from '@gov-ido/gov-components';

const SECTIONS = [
  { id: 'personal', label: 'Personal information' },
  { id: 'household', label: 'Household members' },
  { id: 'income', label: 'Income and assets' },
  { id: 'review', label: 'Review and submit' },
];

export default function FormNavigationPage() {
  const [current, setCurrent] = useState('personal');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>FormNavigation</h1>
      <FormNavigation
        sections={SECTIONS}
        currentSectionId={current}
        onNavigate={(id) => setCurrent(id)}
      />
      <p data-testid="result">Current section: {current}</p>
    </main>
  );
}
