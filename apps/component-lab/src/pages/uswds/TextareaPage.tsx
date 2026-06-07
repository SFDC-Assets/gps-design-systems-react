import { useState } from 'react';
import { Textarea } from '@sfgps-ds/react-uswds';

export default function TextareaPage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Textarea</h1>
      <Textarea fieldName="comments" label="Additional comments" rows={4} value={value} onChange={setValue} />
      <Textarea fieldName="invalid" label="Invalid textarea" invalid helpText="Please enter at least 10 characters." />
      <p data-testid="result">{value ? `Length: ${value.length}` : 'Empty'}</p>
    </main>
  );
}
