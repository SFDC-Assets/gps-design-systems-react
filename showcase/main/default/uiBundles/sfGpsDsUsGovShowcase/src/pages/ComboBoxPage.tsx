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
    <div style={{ maxWidth: '400px' }}>
      <h1>ComboBox fixture</h1>

      <ComboBox
        label="Fruit"
        fieldName="fruit"
        options={FRUITS}
        value={value}
        onChange={handleChange}
        placeholder="--Select a fruit--"
      />

      {/* Output element lets tests assert the selected value without inspecting internals */}
      <output id="selected-value" htmlFor="fruit" style={{ display: 'block', marginTop: '8px' }}>
        {lastChange}
      </output>
    </div>
  );
}
