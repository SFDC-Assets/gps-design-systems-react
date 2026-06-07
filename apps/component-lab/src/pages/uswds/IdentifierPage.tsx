import { Identifier } from '@sfgps-ds/react-uswds';

const REQUIRED_LINKS = [
  { label: 'About example.gov', href: '/about' },
  { label: 'Accessibility statement', href: '/accessibility' },
  { label: 'FOIA requests', href: '/foia' },
  { label: 'Privacy policy', href: '/privacy' },
];

export default function IdentifierPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Identifier</h1>

      <section aria-label="Full identifier">
        <Identifier
          domain="example.gov"
          parentAgencyName="General Services Administration"
          parentAgencyUrl="https://www.gsa.gov"
          identityPrefix="A website of the"
          requiredLinks={REQUIRED_LINKS}
          showUsagov={true}
        />
      </section>

      <section aria-label="Minimal identifier" style={{ marginTop: '32px' }}>
        <Identifier
          domain="minimal.gov"
          mastheadAriaLabel="Minimal agency identifier"
          identityAriaLabel="Minimal agency description"
          showUsagov={false}
        />
      </section>
    </main>
  );
}
