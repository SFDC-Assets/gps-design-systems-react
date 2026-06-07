import { useState } from 'react';
import { Input } from '@sfgps-ds/react-uswds';

export default function InputPage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Input</h1>
      <Input fieldName="example" label="Full name" value={value} onChange={setValue} />
      <Input fieldName="invalid" label="Invalid field" invalid helpText="This field has an error." />
      <Input fieldName="disabled" label="Disabled field" disabled />
      <p data-testid="result">{value ? `Value: ${value}` : 'No input yet'}</p>
    </main>
  );
}
