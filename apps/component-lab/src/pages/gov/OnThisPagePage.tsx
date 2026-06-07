import { OnThisPage } from '@gov-ido/gov-components';

export default function OnThisPagePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <OnThisPage
        headings={[
          { id: 'overview', label: 'Overview' },
          { id: 'eligibility', label: 'Who is eligible' },
          { id: 'apply', label: 'How to apply' },
          { id: 'contact', label: 'Contact us' },
        ]}
      />
      <h1>OnThisPage</h1>
      <section id="overview"><h2>Overview</h2><p>Program overview.</p></section>
      <section id="eligibility"><h2>Who is eligible</h2><p>Eligibility details.</p></section>
      <section id="apply"><h2>How to apply</h2><p>Application steps.</p></section>
      <section id="contact"><h2>Contact us</h2><p>Contact information.</p></section>
    </main>
  );
}
