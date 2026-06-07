import { ArticleLayout } from '@gov-ido/gov-components';

export default function ArticleLayoutPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ArticleLayout</h1>
      <ArticleLayout
        title="Understanding SNAP eligibility"
        publishDate="2025-06-01"
        tags={[{ label: 'Food assistance' }, { label: 'SNAP' }]}
        heroImage={{ src: '/fake.jpg', alt: 'Family cooking together' }}
      >
        <p>SNAP provides nutrition assistance to millions of eligible, low-income individuals and families.</p>
        <h2>Who is eligible?</h2>
        <p>Eligibility is based on household size, income, and other factors.</p>
      </ArticleLayout>
    </main>
  );
}
