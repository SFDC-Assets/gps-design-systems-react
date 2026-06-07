import { StatTile } from '@gov-ido/gov-components';

export default function StatTilePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>StatTile</h1>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <StatTile value="42,180" label="Active cases" trend="up" trendPositive trendValue="+5%" trendLabel="from last month" />
        <StatTile value="1,234" label="Approvals this week" />
        <StatTile value="98%" label="Processing accuracy" trend="down" trendPositive={false} trendValue="-0.2%" />
      </div>
    </main>
  );
}
