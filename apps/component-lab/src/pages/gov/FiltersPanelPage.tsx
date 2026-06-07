import { useState } from 'react';
import { FiltersPanel } from '@gov-ido/gov-components';
import type { FiltersValue } from '@gov-ido/gov-components';

const GROUPS = [
  {
    id: 'type',
    label: 'Benefit type',
    type: 'checkbox' as const,
    options: [
      { value: 'food', label: 'Food assistance' },
      { value: 'housing', label: 'Housing' },
      { value: 'healthcare', label: 'Healthcare' },
    ],
  },
  {
    id: 'status',
    label: 'Application status',
    type: 'radio' as const,
    options: [
      { value: 'open', label: 'Open' },
      { value: 'pending', label: 'Pending review' },
    ],
  },
];

export default function FiltersPanelPage() {
  const [filters, setFilters] = useState<FiltersValue>({});
  const [applied, setApplied] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>FiltersPanel</h1>
      <FiltersPanel
        groups={GROUPS}
        value={filters}
        onChange={setFilters}
        onClearAll={() => { setFilters({}); setApplied('Cleared'); }}
        onApply={() => setApplied(`Applied: ${JSON.stringify(filters)}`)}
        resultCount={42}
      />
      <p data-testid="result">{applied || 'No filters applied yet'}</p>
    </main>
  );
}
