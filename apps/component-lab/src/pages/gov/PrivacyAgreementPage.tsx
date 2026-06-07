import { useState } from 'react';
import { PrivacyAgreement } from '@gov-ido/gov-components';

export default function PrivacyAgreementPage() {
  const [agreed, setAgreed] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PrivacyAgreement</h1>
      <PrivacyAgreement
        agreementText="By proceeding, I acknowledge that I have read and agree to the Privacy Act Statement and that all information provided is accurate to the best of my knowledge."
        privacyPolicyHref="/privacy"
        onAgree={() => setAgreed(true)}
      />
      <p data-testid="result">{agreed ? 'Agreed' : 'Not agreed'}</p>
    </main>
  );
}
