import { OntarioLanguageToggle } from '@sfgps-ds/react-ontario';

export default function OntarioLanguageTogglePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Language Toggle</h1>
      <OntarioLanguageToggle url="https://ontario.ca/fr" />
    </main>
  );
}
