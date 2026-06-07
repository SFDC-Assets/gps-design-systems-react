import { DirectionLinks } from '@gov-ido/gov-components';

export default function DirectionLinksPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>DirectionLinks</h1>
      <DirectionLinks
        links={[
          { label: 'Previous: Eligibility', href: '/eligibility', direction: 'prev' },
          { label: 'Next: Review', href: '/review', direction: 'next' },
        ]}
      />
    </main>
  );
}
