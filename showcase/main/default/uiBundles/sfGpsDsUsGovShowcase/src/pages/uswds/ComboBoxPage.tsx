import { useState } from 'react';
import { ComboBox } from '@sfgps-ds/react-uswds';

const FRUITS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'fig', label: 'Fig' },
  { value: 'grape', label: 'Grape' },
];

export default function ComboBoxPage() {
  const [value, setValue] = useState('');
  const [lastChange, setLastChange] = useState('');

  function handleChange(val: string, label: string) {
    setValue(val);
    setLastChange(`${val}:${label}`);
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ComboBox</h1>

      <div style={{ maxWidth: '400px' }}>
        <ComboBox
          label="Fruit"
          fieldName="fruit"
          options={FRUITS}
          value={value}
          onChange={handleChange}
          placeholder="--Select a fruit--"
        />

        <output id="selected-value" htmlFor="fruit" style={{ display: 'block', marginTop: '8px' }}>
          {lastChange}
        </output>
      </div>
    </main>
  );
}
