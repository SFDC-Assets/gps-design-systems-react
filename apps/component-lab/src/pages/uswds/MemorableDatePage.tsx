import { useState } from 'react';
import { MemorableDate } from '@sfgps-ds/react-uswds';

interface MemorableDateValue {
  month: string;
  day: string;
  year: string;
}

export default function MemorableDatePage() {
  const [value, setValue] = useState<MemorableDateValue>({
    month: '',
    day: '',
    year: '',
  });

  function handleChange(newValue: MemorableDateValue) {
    setValue(newValue);
  }

  const formatted =
    value.year && value.month && value.day
      ? `${value.year}-${value.month.padStart(2, '0')}-${value.day.padStart(2, '0')}`
      : '';

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>MemorableDate</h1>

      <div style={{ maxWidth: '480px' }}>
        <section aria-label="Basic date">
          <MemorableDate
            fieldName="dob"
            legend="Date of birth"
            helpText="For example: January 19 2000"
            value={value}
            onChange={handleChange}
          />
          <p data-testid="result">{formatted}</p>
        </section>

        <section aria-label="Required date" style={{ marginTop: '32px' }}>
          <MemorableDate
            fieldName="required-date"
            legend="Required date"
            helpText="All fields are required"
            required
            invalid
          />
        </section>
      </div>
    </main>
  );
}
