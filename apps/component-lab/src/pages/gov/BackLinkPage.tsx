import { BackLink } from '@gov-ido/gov-components';

export default function BackLinkPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>BackLink</h1>
      <BackLink href="/previous">Back to search results</BackLink>
      <div style={{ marginTop: '16px' }}>
        <BackLink href="/home" />
      </div>
    </main>
  );
}
