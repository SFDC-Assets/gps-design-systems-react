import { useState } from 'react';
import { CookieBanner } from '@gov-ido/gov-components';

const CATEGORIES = [
  { id: 'analytics', label: 'Analytics cookies', description: 'Help us improve our service.' },
  { id: 'marketing', label: 'Marketing cookies', description: 'Personalised content and ads.' },
];

export default function CookieBannerPage() {
  const [result, setResult] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CookieBanner</h1>
      <CookieBanner
        privacyPolicyHref="/privacy"
        categories={CATEGORIES}
        defaultOpen
        onAcceptAll={(prefs) => setResult(`Accepted: ${JSON.stringify(prefs)}`)}
        onRejectAll={(prefs) => setResult(`Rejected: ${JSON.stringify(prefs)}`)}
        onSavePreferences={(prefs) => setResult(`Saved: ${JSON.stringify(prefs)}`)}
      />
      <p data-testid="result">{result || 'No preference saved yet'}</p>
    </main>
  );
}
