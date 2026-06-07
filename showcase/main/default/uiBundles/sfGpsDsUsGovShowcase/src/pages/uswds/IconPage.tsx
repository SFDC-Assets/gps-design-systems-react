import { Icon } from '@sfgps-ds/react-uswds';

export default function IconPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Icon</h1>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        <Icon name="search" title="Search" />
        <Icon name="close" title="Close" />
        <Icon name="arrow_forward" title="Arrow forward" />
        <Icon name="check" title="Check" />
      </div>
      <p data-testid="result">Rendered</p>
    </main>
  );
}
