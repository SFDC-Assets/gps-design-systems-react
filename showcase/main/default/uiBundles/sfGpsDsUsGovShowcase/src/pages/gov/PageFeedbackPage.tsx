import { useState } from 'react';
import { PageFeedback } from '@gov-ido/gov-components';

export default function PageFeedbackPage() {
  const [result, setResult] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PageFeedback</h1>
      <PageFeedback
        onSubmit={(feedback) => setResult(`Submitted: ${JSON.stringify(feedback)}`)}
      />
      <p data-testid="result">{result || 'No feedback submitted'}</p>
    </main>
  );
}
