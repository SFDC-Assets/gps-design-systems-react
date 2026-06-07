import { useState } from 'react';
import { Button } from '@sfgps-ds/react-uswds';

export default function ButtonPage() {
  const [clicked, setClicked] = useState('');

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Button</h1>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Button label="Default" onClick={() => setClicked('default')} />
        <Button variant="secondary" label="Secondary" onClick={() => setClicked('secondary')} />
        <Button variant="outline" label="Outline" onClick={() => setClicked('outline')} />
        <Button variant="inverse" label="Inverse" onClick={() => setClicked('inverse')} />
        <Button label="Disabled" disabled />
        <Button label="Big" big onClick={() => setClicked('big')} />
      </div>

      <p data-testid="result">{clicked}</p>
    </main>
  );
}
