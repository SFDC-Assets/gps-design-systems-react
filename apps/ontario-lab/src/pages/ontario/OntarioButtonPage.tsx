import { useState } from 'react';
import { OntarioButton } from '@sfgps-ds/react-ontario';

export default function OntarioButtonPage() {
  const [clicked, setClicked] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Button</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <h2>Primary</h2>
          <OntarioButton label="Primary" type="primary" onClick={() => setClicked('primary')} />
        </div>
        <div>
          <h2>Secondary</h2>
          <OntarioButton label="Secondary" type="secondary" onClick={() => setClicked('secondary')} />
        </div>
        <div>
          <h2>Tertiary</h2>
          <OntarioButton label="Tertiary" type="tertiary" onClick={() => setClicked('tertiary')} />
        </div>
      </div>
      <p data-testid="result">{clicked}</p>
    </main>
  );
}
