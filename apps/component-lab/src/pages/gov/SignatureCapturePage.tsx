import { useState } from 'react';
import { SignatureCapture } from '@gov-ido/gov-components';

export default function SignatureCapturePage() {
  const [signed, setSigned] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SignatureCapture</h1>
      <SignatureCapture
        label="Your signature"
        declarationText="I certify that all information provided is true and accurate to the best of my knowledge."
        onSign={() => setSigned(true)}
        onClear={() => setSigned(false)}
      />
      <p data-testid="result">{signed ? 'Signed' : 'Not signed'}</p>
    </main>
  );
}
