import { IconList } from '@sfgps-ds/react-uswds';

export default function IconListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>IconList</h1>
      <IconList
        items={[
          { iconName: 'check_circle', content: 'Application submitted successfully' },
          { iconName: 'error', content: 'Missing required documents' },
          { iconName: 'info', content: 'Processing takes 3–5 business days' },
        ]}
      />
    </main>
  );
}
