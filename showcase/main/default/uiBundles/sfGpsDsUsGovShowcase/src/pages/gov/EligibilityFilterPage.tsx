import { useState } from 'react';
import { EligibilityFilter } from '@gov-ido/gov-components';

const CATEGORIES = [
  { id: 'low-income', label: 'Low income households', count: 42 },
  { id: 'seniors', label: 'Adults 65+', count: 18 },
  { id: 'disabilities', label: 'People with disabilities', count: 23 },
  { id: 'veterans', label: 'Veterans', count: 15 },
];

export default function EligibilityFilterPage() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>EligibilityFilter</h1>
      <EligibilityFilter
        categories={CATEGORIES}
        selectedIds={selected}
        onChange={setSelected}
        heading="Filter by eligibility"
        multiSelect
      />
      <p data-testid="result">{selected.length ? `Selected: ${selected.join(', ')}` : 'None selected'}</p>
    </main>
  );
}
