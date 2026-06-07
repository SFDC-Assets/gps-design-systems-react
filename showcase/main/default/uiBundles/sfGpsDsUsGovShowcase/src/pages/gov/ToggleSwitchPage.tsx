import { useState } from 'react';
import { ToggleSwitch } from '@gov-ido/gov-components';

export default function ToggleSwitchPage() {
  const [checked, setChecked] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ToggleSwitch</h1>
      <ToggleSwitch id="notifications" label="Email notifications" checked={checked} onChange={setChecked} />
      <ToggleSwitch id="sms" label="SMS notifications" checked={false} onChange={() => {}} disabled />
      <p data-testid="result">Notifications: {checked ? 'On' : 'Off'}</p>
    </main>
  );
}
