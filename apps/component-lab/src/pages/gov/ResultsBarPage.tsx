import { useState } from 'react';
import { ResultsBar } from '@gov-ido/gov-components';

const SORTS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'date', label: 'Date' },
  { value: 'name', label: 'Name A–Z' },
];

export default function ResultsBarPage() {
  const [sort, setSort] = useState('relevance');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ResultsBar</h1>
      <ResultsBar resultCount={142} sortOptions={SORTS} currentSort={sort} onSort={setSort} />
      <p data-testid="result">Sort: {sort}</p>
    </main>
  );
}
