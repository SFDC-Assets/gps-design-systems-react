import { useState } from 'react';
import { PasswordInput } from '@gov-ido/gov-components';

export default function PasswordInputPage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PasswordInput</h1>
      <PasswordInput
        fieldName="password"
        label="Create a password"
        value={value}
        onChange={setValue}
      />
      <p data-testid="result">{value ? `Length: ${value.length}` : 'Empty'}</p>
    </main>
  );
}
