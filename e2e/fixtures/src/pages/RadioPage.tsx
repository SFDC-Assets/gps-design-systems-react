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
    <div style={{ padding: '24px' }}>
      <h1>Radio fixture</h1>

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

      <output id="selected-value" style={{ display: 'block', marginTop: '8px' }}>
        {selected}
      </output>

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

      <section aria-label="Disabled radio" style={{ marginTop: '32px' }}>
        <fieldset className="usa-fieldset" aria-label="With disabled option">
          <legend className="usa-legend">With disabled option</legend>
          <Radio
            fieldName="fruit-disabled"
            label="Apple (disabled)"
            value="apple"
            checked={false}
            disabled
          />
          <Radio
            fieldName="fruit-disabled"
            label="Banana"
            value="banana"
            checked={selected === 'banana'}
            onChange={handleChange}
          />
        </fieldset>
      </section>
    </div>
  );
}
