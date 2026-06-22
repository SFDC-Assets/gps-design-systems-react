import { OntarioHeaderOverflowMenu } from '@sfgps-ds/react-ontario';

export default function OntarioHeaderOverflowMenuPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Header Overflow Menu</h1>
      <OntarioHeaderOverflowMenu menuItems={[{ title: 'Home', href: 'https://ontario.ca' }]} />
    </div>
  );
}
