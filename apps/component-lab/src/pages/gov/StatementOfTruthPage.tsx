import { useState } from 'react';
import { StatementOfTruth } from '@gov-ido/gov-components';

export default function StatementOfTruthPage() {
  const [signed, setSigned] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>StatementOfTruth</h1>
      <StatementOfTruth
        declarationText="I declare under penalty of perjury that the information I have provided is true, correct, and complete to the best of my knowledge and belief."
        onSign={() => setSigned(true)}
      />
      <p data-testid="result">{signed ? 'Signed' : 'Not signed'}</p>
    </main>
  );
}
