import { LineChart } from '@gov-ido/gov-components';

const DATA = [
  { label: 'Q1', value: 1200 },
  { label: 'Q2', value: 1450 },
  { label: 'Q3', value: 1380 },
  { label: 'Q4', value: 1620 },
];

export default function LineChartPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>LineChart</h1>
      <LineChart title="Quarterly benefit disbursements" data={DATA} showTable />
    </main>
  );
}
