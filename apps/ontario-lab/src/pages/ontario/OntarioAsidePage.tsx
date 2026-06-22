import { OntarioAside } from '@sfgps-ds/react-ontario';

export default function OntarioAsidePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Aside</h1>
      <OntarioAside headingContent="Did you know?" content="Ontario has over 250,000 lakes." />
    </main>
  );
}
