import { useState } from 'react';
import { Checkbox } from '@sfgps-ds/react-uswds';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

export default function CheckboxPage() {
  const [checkedValues, setCheckedValues] = useState<string[]>([]);

  function handleChange({ value, checked }: { value: string; checked: boolean }) {
    setCheckedValues((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Checkbox</h1>

      <fieldset className="usa-fieldset">
        <legend className="usa-legend">Favourite fruits</legend>
        {OPTIONS.map((opt) => (
          <Checkbox
            key={opt.value}
            fieldName="fruit"
            label={opt.label}
            value={opt.value}
            checked={checkedValues.includes(opt.value)}
            onChange={handleChange}
          />
        ))}
      </fieldset>

      <p data-testid="result">{checkedValues.join(',')}</p>

      <section aria-label="Tile checkboxes" style={{ marginTop: '32px' }}>
        <fieldset className="usa-fieldset">
          <legend className="usa-legend">Tile style</legend>
          {OPTIONS.map((opt) => (
            <Checkbox
              key={opt.value}
              fieldName="fruit-tile"
              label={opt.label}
              value={opt.value}
              checked={checkedValues.includes(opt.value)}
              tile
              onChange={handleChange}
            />
          ))}
        </fieldset>
      </section>
    </main>
  );
}
