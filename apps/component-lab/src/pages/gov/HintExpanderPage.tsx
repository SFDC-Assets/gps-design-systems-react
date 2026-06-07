import { HintExpander } from '@gov-ido/gov-components';

export default function HintExpanderPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>HintExpander</h1>
      <HintExpander label="What counts as income?" hint="Income includes wages, salaries, tips, self-employment income, Social Security, disability payments, and other regular payments." />
      <div style={{ marginTop: '16px' }}>
        <HintExpander label="What documents do I need?" hint="Bring a photo ID, proof of address, Social Security card, and most recent pay stubs or tax return." />
      </div>
    </main>
  );
}
