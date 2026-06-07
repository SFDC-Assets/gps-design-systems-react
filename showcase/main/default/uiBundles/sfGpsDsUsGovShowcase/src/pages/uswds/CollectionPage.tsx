import { Collection } from '@sfgps-ds/react-uswds';

export default function CollectionPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Collection</h1>
      <Collection
        items={[
          {
            title: 'Benefits overview',
            href: '#benefits',
            description: 'Learn about available federal benefits and eligibility requirements.',
            author: 'Admin',
            dateStr: 'January 15, 2025',
          },
          {
            title: 'How to apply',
            href: '#apply',
            description: 'Step-by-step instructions for submitting your application online.',
            author: 'Staff',
            dateStr: 'February 10, 2025',
          },
          {
            title: 'Frequently asked questions',
            href: '#faq',
            description: 'Answers to common questions about the application process.',
            author: 'Support',
            dateStr: 'March 5, 2025',
          },
        ]}
      />
      <p data-testid="result">Rendered</p>
    </main>
  );
}
