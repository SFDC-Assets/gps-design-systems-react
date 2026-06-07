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
    <div style={{ padding: '24px' }}>
      <h1>Checkbox fixture</h1>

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

      <output id="checked-values" style={{ display: 'block', marginTop: '8px' }}>
        {checkedValues.join(',')}
      </output>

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

      <section aria-label="Disabled checkbox" style={{ marginTop: '32px' }}>
        <fieldset className="usa-fieldset">
          <legend className="usa-legend">Disabled options</legend>
          <Checkbox
            fieldName="fruit-disabled"
            label="Apple (disabled, checked)"
            value="apple"
            checked={true}
            disabled
          />
          <Checkbox
            fieldName="fruit-disabled"
            label="Banana"
            value="banana"
            checked={checkedValues.includes('banana')}
            onChange={handleChange}
          />
        </fieldset>
      </section>

      <section aria-label="Indeterminate checkbox" style={{ marginTop: '32px' }}>
        <fieldset className="usa-fieldset">
          <legend className="usa-legend">Indeterminate</legend>
          <Checkbox
            fieldName="select-all"
            label="Select all"
            value="all"
            checked={false}
            indeterminate
          />
        </fieldset>
      </section>
    </div>
  );
}
