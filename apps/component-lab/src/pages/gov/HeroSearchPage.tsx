import { useState } from 'react';
import { HeroSearch } from '@gov-ido/gov-components';

export default function HeroSearchPage() {
  const [query, setQuery] = useState('');
  return (
    <main id="main-content" style={{ padding: '0' }}>
      <HeroSearch
        heading="Find the benefits you need"
        subheading="Search thousands of government programs"
        searchField={{ id: 'hero-search', label: 'Search programs', placeholder: 'e.g. housing assistance' }}
        popularSearches={[
          { label: 'Food assistance', href: '/food' },
          { label: 'Healthcare', href: '/health' },
          { label: 'Housing', href: '/housing' },
        ]}
        onSearch={setQuery}
      />
      <div style={{ padding: '24px' }}>
        <p data-testid="result">{query ? `Search: ${query}` : 'No search yet'}</p>
      </div>
    </main>
  );
}
