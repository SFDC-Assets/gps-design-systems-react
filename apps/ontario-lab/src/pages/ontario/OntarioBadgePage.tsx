import { OntarioBadge } from '@sfgps-ds/react-ontario';

export default function OntarioBadgePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Badge</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <p>Teal</p>
          <OntarioBadge label="Active" colour="teal" />
        </div>
        <div>
          <p>Yellow</p>
          <OntarioBadge label="Pending" colour="yellow" />
        </div>
        <div>
          <p>Green</p>
          <OntarioBadge label="Complete" colour="green" />
        </div>
        <div>
          <p>Red</p>
          <OntarioBadge label="Error" colour="red" />
        </div>
      </div>
    </main>
  );
}
