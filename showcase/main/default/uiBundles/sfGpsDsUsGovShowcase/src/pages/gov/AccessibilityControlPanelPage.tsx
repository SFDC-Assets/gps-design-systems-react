import { useState } from 'react';
import { AccessibilityControlPanel } from '@gov-ido/gov-components';
import type { A11yPreferences } from '@gov-ido/gov-components';

export default function AccessibilityControlPanelPage() {
  const [prefs, setPrefs] = useState<A11yPreferences>({});
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>AccessibilityControlPanel</h1>
      <AccessibilityControlPanel
        features={['textSize', 'contrast', 'colorScheme']}
        onChange={setPrefs}
      />
      <p data-testid="result">{JSON.stringify(prefs)}</p>
    </main>
  );
}
