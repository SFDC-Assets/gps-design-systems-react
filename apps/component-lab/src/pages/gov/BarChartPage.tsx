import { BarChart } from '@gov-ido/gov-components';

const DATA = [
  { label: 'Jan', value: 420 },
  { label: 'Feb', value: 380 },
  { label: 'Mar', value: 510 },
  { label: 'Apr', value: 445 },
  { label: 'May', value: 590 },
  { label: 'Jun', value: 630 },
];

export default function BarChartPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>BarChart</h1>
      <BarChart title="Monthly applications processed" data={DATA} showTable />
    </main>
  );
}
