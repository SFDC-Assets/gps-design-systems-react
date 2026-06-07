import { useState } from 'react';
import { SegmentedControl } from '@gov-ido/gov-components';

const OPTIONS = [
  { value: 'list', label: 'List view' },
  { value: 'grid', label: 'Grid view' },
  { value: 'map', label: 'Map view' },
];

export default function SegmentedControlPage() {
  const [view, setView] = useState('list');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SegmentedControl</h1>
      <SegmentedControl options={OPTIONS} value={view} onChange={setView} />
      <p data-testid="result">View: {view}</p>
    </main>
  );
}
