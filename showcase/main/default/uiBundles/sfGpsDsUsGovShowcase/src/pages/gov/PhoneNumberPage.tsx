import { useState } from 'react';
import { PhoneNumber } from '@gov-ido/gov-components';

export default function PhoneNumberPage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PhoneNumber</h1>
      <PhoneNumber
        fieldName="phone"
        label="Phone number"
        value={value}
        onChange={setValue}
      />
      <p data-testid="result">{value ? `Phone: ${value}` : 'No value'}</p>
    </main>
  );
}
