import { useState } from 'react';
import { NumberInput } from '@gov-ido/gov-components';

export default function NumberInputPage() {
  const [value, setValue] = useState<number | undefined>(undefined);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>NumberInput</h1>
      <NumberInput
        fieldName="household-size"
        label="Number of household members"
        min={1}
        max={20}
        step={1}
        value={value}
        onChange={setValue}
      />
      <p data-testid="result">{value !== undefined ? `Value: ${value}` : 'No value'}</p>
    </main>
  );
}
