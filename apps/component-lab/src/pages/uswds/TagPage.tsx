import { Tag } from '@sfgps-ds/react-uswds';

export default function TagPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Tag</h1>
      <Tag label="Default" />
      {' '}
      <Tag label="Big" variant="big" />
      {' '}
      <Tag label="New" />
      {' '}
      <Tag label="Archived" />
    </main>
  );
}
