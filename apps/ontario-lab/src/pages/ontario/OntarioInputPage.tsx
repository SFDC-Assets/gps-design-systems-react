import { OntarioInput } from '@sfgps-ds/react-ontario';

export default function OntarioInputPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Input</h1>
      <OntarioInput
        caption={{ captionText: 'First name', captionType: 'default' }}
        name="firstName"
        elementId="firstName"
        inputWidth="default"
      />
    </main>
  );
}
