import { OntarioCriticalAlert } from '@sfgps-ds/react-ontario';

export default function OntarioCriticalAlertPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Critical Alert</h1>
      <OntarioCriticalAlert content="Critical system alert. Please take immediate action." />
    </main>
  );
}
