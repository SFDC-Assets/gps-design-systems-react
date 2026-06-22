import { OntarioTaskList } from '@sfgps-ds/react-ontario';

export default function OntarioTaskListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Task List</h1>
      <OntarioTaskList
        taskGroups={[{ heading: 'Step 1', tasks: [{ label: 'Apply', status: 'not-started', link: 'https://ontario.ca' }] }]}
      />
    </main>
  );
}
