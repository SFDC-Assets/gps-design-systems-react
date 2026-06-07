import { ExternalLinkModal } from '@gov-ido/gov-components';

export default function ExternalLinkModalPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ExternalLinkModal</h1>
      <p>
        Visit{' '}
        <ExternalLinkModal href="https://www.usda.gov" linkText="USDA.gov">
          USDA.gov
        </ExternalLinkModal>{' '}
        for more information.
      </p>
      <p>
        <ExternalLinkModal href="https://www.hhs.gov" linkText="HHS.gov">
          Department of Health and Human Services
        </ExternalLinkModal>
      </p>
    </main>
  );
}
