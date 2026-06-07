import { SummaryBox } from '@sfgps-ds/react-uswds';

export default function SummaryBoxPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SummaryBox</h1>
      <SummaryBox heading="Key takeaways">
        <ul>
          <li>Benefits are available year-round</li>
          <li>Apply online in 15 minutes</li>
          <li>Decisions within 30 days</li>
        </ul>
      </SummaryBox>
    </main>
  );
}
