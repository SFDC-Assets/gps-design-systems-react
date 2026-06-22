import { OntarioTaskList, OntarioTask } from '@sfgps-ds/react-ontario';

export default function OntarioTaskListPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Task List</h1>
      <OntarioTaskList label="Application steps">
        <OntarioTask task-id="task-1" label="Complete your profile" status="complete" link="https://ontario.ca" />
        <OntarioTask task-id="task-2" label="Upload documents" status="in-progress" link="https://ontario.ca" />
        <OntarioTask task-id="task-3" label="Submit application" status="not-started" link="https://ontario.ca" />
      </OntarioTaskList>
    </div>
  );
}
