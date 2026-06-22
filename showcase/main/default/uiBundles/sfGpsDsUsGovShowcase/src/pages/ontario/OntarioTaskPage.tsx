import { OntarioTask } from '@sfgps-ds/react-ontario';

export default function OntarioTaskPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Task</h1>
      <OntarioTask task-id="task-not-started" heading-level="h2" label="Complete your application" status="not-started" link="https://ontario.ca/apply" />
      <OntarioTask task-id="task-in-progress" heading-level="h2" label="Upload supporting documents" status="in-progress" link="https://ontario.ca/apply" />
      <OntarioTask task-id="task-complete" heading-level="h2" label="Review submission" status="complete" link="https://ontario.ca/apply" />
    </div>
  );
}
