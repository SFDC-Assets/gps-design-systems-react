import { useState } from 'react';
import { PasswordToggle } from '@sfgps-ds/react-uswds';

export default function PasswordTogglePage() {
  const [value, setValue] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PasswordToggle</h1>
      <PasswordToggle fieldName="password" label="Password" value={value} onChange={setValue} autoComplete="current-password" />
      <p data-testid="result">{value ? `Length: ${value.length}` : 'Empty'}</p>
    </main>
  );
}
