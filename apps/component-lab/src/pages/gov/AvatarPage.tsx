import { Avatar } from '@gov-ido/gov-components';

export default function AvatarPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Avatar</h1>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <Avatar name="Jane Smith" />
        <Avatar name="Jane Smith" online />
        <Avatar name="Jane Smith" src="/fake.jpg" />
        <Avatar name="Jane Smith" href="/profile" size="lg" />
        <Avatar name="Bob" size="sm" />
      </div>
    </main>
  );
}
