import { useState } from 'react';
import { RangeInput } from '@sfgps-ds/react-uswds';

export default function RangeInputPage() {
  const [rangeValue, setRangeValue] = useState('50');
  const [steppedValue, setSteppedValue] = useState('20');

  return (
    <div style={{ padding: '24px' }}>
      <h1>RangeInput fixture</h1>

      <section aria-label="Basic range">
        <RangeInput
          fieldName="volume"
          label="Volume"
          min={0}
          max={100}
          step={1}
          textUnit="%"
          value={rangeValue}
          onChange={setRangeValue}
        />
        <p data-testid="range-value">{rangeValue}</p>
      </section>

      <section aria-label="Stepped range" style={{ marginTop: '32px' }}>
        <RangeInput
          fieldName="stepped"
          label="Stepped range"
          min={0}
          max={50}
          step={10}
          value={steppedValue}
          onChange={setSteppedValue}
        />
        <p data-testid="stepped-value">{steppedValue}</p>
      </section>

      <section aria-label="Disabled range" style={{ marginTop: '32px' }}>
        <RangeInput
          fieldName="disabled-range"
          label="Disabled range"
          min={0}
          max={100}
          step={1}
          disabled
          value="25"
        />
      </section>
    </div>
  );
}
