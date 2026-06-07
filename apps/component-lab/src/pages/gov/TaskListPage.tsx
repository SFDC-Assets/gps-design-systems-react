import { TaskList } from '@gov-ido/gov-components';

const TASKS = [
  { id: 't1', label: 'Personal information', status: 'completed' as const, href: '/step/1' },
  { id: 't2', label: 'Household members', status: 'completed' as const, href: '/step/2' },
  { id: 't3', label: 'Income verification', status: 'in-progress' as const, href: '/step/3' },
  { id: 't4', label: 'Document upload', status: 'not-started' as const, href: '/step/4' },
  { id: 't5', label: 'Review and sign', status: 'cannot-start' as const },
];

export default function TaskListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>TaskList</h1>
      <TaskList tasks={TASKS} heading="Complete your application" />
    </main>
  );
}
