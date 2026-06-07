import { useState } from 'react';
import { CompoundSearch } from '@gov-ido/gov-components';

export default function CompoundSearchPage() {
  const [result, setResult] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CompoundSearch</h1>
      <CompoundSearch
        primaryField={{ id: 'keyword', label: 'Keyword', placeholder: 'e.g. housing assistance' }}
        secondaryField={{ id: 'zip', label: 'ZIP code', placeholder: 'e.g. 20001' }}
        onSearch={(primary, secondary) => setResult(`Search: "${primary}" near "${secondary}"`)}
      />
      <p data-testid="result">{result || 'No search yet'}</p>
    </main>
  );
}
