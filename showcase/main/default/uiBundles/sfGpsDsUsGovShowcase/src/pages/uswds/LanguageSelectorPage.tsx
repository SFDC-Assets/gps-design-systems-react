import { useState } from 'react';
import { LanguageSelector } from '@sfgps-ds/react-uswds';

const LANGS = [
  { code: 'en', label: 'English', localLabel: 'English', href: '#en' },
  { code: 'es', label: 'Español', localLabel: 'Español', href: '#es' },
  { code: 'zh', label: '中文', localLabel: '中文', href: '#zh' },
];

export default function LanguageSelectorPage() {
  const [selected, setSelected] = useState('en');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>LanguageSelector</h1>
      <LanguageSelector languages={LANGS} currentLang={selected} onChange={(lang) => setSelected(lang.code)} />
      <p data-testid="result">Language: {selected}</p>
    </main>
  );
}
