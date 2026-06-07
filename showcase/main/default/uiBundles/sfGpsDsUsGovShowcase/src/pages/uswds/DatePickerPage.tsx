import { useRef, useState } from 'react';
import { DatePicker, type DatePickerHandle } from '@sfgps-ds/react-uswds';

export default function DatePickerPage() {
  const [value, setValue] = useState('');
  const [displayValue, setDisplayValue] = useState('');
  const [minConstrained, setMinConstrained] = useState(false);
  const ref = useRef<DatePickerHandle>(null);

  function handleChange(iso: string, display: string) {
    setValue(iso);
    setDisplayValue(display);
  }

  const minDate = minConstrained ? '2024-01-01' : undefined;
  const maxDate = minConstrained ? '2024-12-31' : undefined;

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>DatePicker</h1>

      <div style={{ maxWidth: '400px' }}>
        <DatePicker
          ref={ref}
          label="Appointment date"
          fieldName="appointment"
          helpText="Enter date in MM/DD/YYYY format."
          value={value}
          minDate={minDate}
          maxDate={maxDate}
          onChange={handleChange}
        />

        <output id="iso-value" style={{ display: 'block', marginTop: '8px' }}>
          {value}
        </output>
        <output id="display-value" style={{ display: 'block' }}>
          {displayValue}
        </output>

        <button
          type="button"
          id="toggle-constraints"
          style={{ marginTop: '16px' }}
          onClick={() => setMinConstrained((c) => !c)}
        >
          {minConstrained ? 'Remove date constraints' : 'Add 2024 constraints'}
        </button>

        <button
          type="button"
          id="trigger-validate"
          style={{ marginTop: '8px', marginLeft: '8px' }}
          onClick={() => ref.current?.reportValidity()}
        >
          Validate
        </button>
      </div>
    </main>
  );
}
