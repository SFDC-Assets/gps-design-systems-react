import { OntarioLanguageToggle } from '@sfgps-ds/react-ontario';

export default function OntarioLanguageTogglePage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Language Toggle</h1>
      <OntarioLanguageToggle url="https://ontario.ca/fr" />
    </div>
  );
}
