import { useState } from 'react';
import { Radio } from '@sfgps-ds/react-uswds';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

export default function RadioPage() {
  const [selected, setSelected] = useState('');

  function handleChange({ value }: { value: string; checked: boolean }) {
    setSelected(value);
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Radio</h1>

      <fieldset className="usa-fieldset">
        <legend className="usa-legend">Favourite fruit</legend>
        {OPTIONS.map((opt) => (
          <Radio
            key={opt.value}
            fieldName="fruit"
            label={opt.label}
            value={opt.value}
            checked={selected === opt.value}
            onChange={handleChange}
          />
        ))}
      </fieldset>

      <p data-testid="result">{selected}</p>

      <section aria-label="Tile radios" style={{ marginTop: '32px' }}>
        <fieldset className="usa-fieldset">
          <legend className="usa-legend">Tile style</legend>
          {OPTIONS.map((opt) => (
            <Radio
              key={opt.value}
              fieldName="fruit-tile"
              label={opt.label}
              value={opt.value}
              checked={selected === opt.value}
              tile
              onChange={handleChange}
            />
          ))}
        </fieldset>
      </section>
    </main>
  );
}
