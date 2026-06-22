import { OntarioDateInput } from '@sfgps-ds/react-ontario';

export default function OntarioDateInputPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Date Input</h1>
      <OntarioDateInput caption="Date of birth" id="dob" />
    </main>
  );
}
