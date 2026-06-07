import { SubdomainLanguageSelector } from '@gov-ido/gov-components';

const LANGS = [
  { code: 'en', label: 'English', nativeLabel: 'English', href: 'https://en.example.gov' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', href: 'https://es.example.gov' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', href: 'https://fr.example.gov' },
];

export default function SubdomainLanguageSelectorPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SubdomainLanguageSelector</h1>
      <SubdomainLanguageSelector languages={LANGS} currentLang="en" />
    </main>
  );
}
