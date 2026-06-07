import { useState } from 'react';
import { Select } from '@sfgps-ds/react-uswds';

const OPTIONS = ['Alabama', 'Alaska', 'Arizona', 'California', 'Colorado'];

export default function SelectPage() {
  const [selected, setSelected] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Select</h1>
      <Select fieldName="state" label="Select a state" options={OPTIONS} value={selected} onChange={setSelected} />
      <Select fieldName="disabled" label="Disabled select" options={OPTIONS} disabled />
      <p data-testid="result">{selected ? `Selected: ${selected}` : 'None selected'}</p>
    </main>
  );
}
