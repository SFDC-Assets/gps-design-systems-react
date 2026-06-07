import { useState } from 'react';
import { TimePicker } from '@sfgps-ds/react-uswds';

export default function TimepickerPage() {
  const [time, setTime] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>TimePicker</h1>
      <TimePicker fieldName="appt-time" label="Appointment time" step={30} value={time} onChange={setTime} />
      <p data-testid="result">{time ? `Time: ${time}` : 'No time selected'}</p>
    </main>
  );
}
