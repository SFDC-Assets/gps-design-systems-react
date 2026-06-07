import { ProseBlock } from '@sfgps-ds/react-uswds';

const SAMPLE = `<h2>About this program</h2><p>This program helps eligible families access <strong>nutrition assistance</strong> benefits.</p><ul><li>Available in all 50 states</li><li>No cost to apply</li><li>Monthly benefit loaded on an EBT card</li></ul>`;

export default function ProseBlockPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ProseBlock</h1>
      <ProseBlock content={SAMPLE} />
    </main>
  );
}
