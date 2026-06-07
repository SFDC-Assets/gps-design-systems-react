import { Quote } from '@gov-ido/gov-components';

export default function QuotePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Quote</h1>
      <Quote attribution="Jane Smith, Program Participant" source="2025 Annual Report">
        The assistance I received helped my family stay in our home during a very difficult time.
      </Quote>
    </main>
  );
}
