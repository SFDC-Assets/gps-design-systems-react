import { useState } from 'react';
import { InputMask } from '@gov-ido/gov-components';

export default function InputMaskGovPage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>InputMask (gov)</h1>
      <InputMask
        fieldName="ssn"
        label="Social Security Number"
        maskType="ssn"
        value={value}
        onChange={setValue}
      />
      <div style={{ marginTop: '16px' }}>
        <InputMask
          fieldName="phone"
          label="Phone number"
          maskType="phone"
        />
      </div>
      <p data-testid="result">{value ? `Value: ${value}` : 'No value'}</p>
    </main>
  );
}
