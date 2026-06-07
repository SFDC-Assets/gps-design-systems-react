import { useState } from 'react';
import { DateRangePicker } from '@sfgps-ds/react-uswds';

interface DateRangeValue {
  start: string;
  end: string;
}

export default function DateRangePickerPage() {
  const [value, setValue] = useState<DateRangeValue>({ start: '', end: '' });

  function handleChange(newValue: DateRangeValue) {
    setValue(newValue);
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>DateRangePicker</h1>

      <div style={{ maxWidth: '600px' }}>
        <section aria-label="Basic range">
          <DateRangePicker
            fieldName="basic-range"
            startLabel="Start date"
            endLabel="End date"
            helpText="Select a date range"
            value={value}
            onChange={handleChange}
          />
          <p data-testid="result">{value.start} - {value.end}</p>
        </section>

        <section aria-label="Constrained range" style={{ marginTop: '32px' }}>
          <DateRangePicker
            fieldName="constrained-range"
            startLabel="Start date"
            endLabel="End date"
            helpText="Only dates in 2026 are selectable"
            minDate="2026-01-01"
            maxDate="2026-12-31"
          />
        </section>
      </div>
    </main>
  );
}
