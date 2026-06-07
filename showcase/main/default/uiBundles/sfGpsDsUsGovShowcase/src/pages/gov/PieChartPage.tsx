import { PieChart } from '@gov-ido/gov-components';

const DATA = [
  { label: 'Approved', value: 68 },
  { label: 'Pending', value: 22 },
  { label: 'Denied', value: 10 },
];

export default function PieChartPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PieChart</h1>
      <PieChart title="Application outcomes" data={DATA} showTable />
    </main>
  );
}
