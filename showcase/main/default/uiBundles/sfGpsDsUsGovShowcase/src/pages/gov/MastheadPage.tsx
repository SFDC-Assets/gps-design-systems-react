import { Masthead } from '@gov-ido/gov-components';

export default function MastheadPage() {
  return (
    <main id="main-content" style={{ padding: '0' }}>
      <Masthead
        agencyName="U.S. Department of Agriculture"
        logoSrc="/fake-logo.png"
        logoAlt="USDA"
        utilityLinks={[
          { label: 'Contact', href: '/contact' },
          { label: 'Language', href: '/language' },
        ]}
      />
      <div style={{ padding: '24px' }}>
        <h1>Masthead</h1>
      </div>
    </main>
  );
}
