import { OntarioTask } from '@sfgps-ds/react-ontario';

export default function OntarioTaskPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Task</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <h2>Not Started</h2>
          <OntarioTask label="Complete your application" status="not-started" link="https://ontario.ca/apply" />
        </div>
        <div>
          <h2>In Progress</h2>
          <OntarioTask label="Complete your application" status="in-progress" link="https://ontario.ca/apply" />
        </div>
        <div>
          <h2>Complete</h2>
          <OntarioTask label="Complete your application" status="complete" link="https://ontario.ca/apply" />
        </div>
      </div>
    </main>
  );
}
