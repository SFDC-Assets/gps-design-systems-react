import { useState } from 'react';
import { Search } from '@sfgps-ds/react-uswds';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Search</h1>
      <Search fieldName="q" label="Search" onSearch={setQuery} />
      <div style={{ marginTop: '24px' }}>
        <Search fieldName="q-small" label="Small search" size="small" onSearch={setQuery} />
      </div>
      <p data-testid="result">{query ? `Search: ${query}` : 'No search yet'}</p>
    </main>
  );
}
