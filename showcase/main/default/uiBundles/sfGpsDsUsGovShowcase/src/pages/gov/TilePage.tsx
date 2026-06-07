import { Tile } from '@gov-ido/gov-components';

export default function TilePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Tile</h1>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Tile title="Apply for benefits" href="/apply" description="Start or continue your application for assistance." />
        <Tile title="Check status" href="/status" description="Track your current application status." external />
        <Tile title="Disabled service" href="/disabled" description="Currently unavailable." disabled />
      </div>
    </main>
  );
}
