import { useState } from 'react';
import { EventCalendar } from '@gov-ido/gov-components';

const EVENTS = [
  { id: 'e1', date: '2025-06-05', title: 'Benefits workshop', location: 'Room 101' },
  { id: 'e2', date: '2025-06-12', title: 'Document drop-off', location: 'Front desk' },
  { id: 'e3', date: '2025-06-18', title: 'Q&A session', location: 'Online' },
  { id: 'e4', date: '2025-06-25', title: 'Appeals hearing', location: 'Room 205' },
];

export default function EventCalendarPage() {
  const [clicked, setClicked] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>EventCalendar</h1>
      <EventCalendar
        events={EVENTS}
        initialMonth={5}
        initialYear={2025}
        onEventClick={(event) => setClicked(event.title)}
      />
      <p data-testid="result">{clicked ? `Clicked: ${clicked}` : 'No event clicked'}</p>
    </main>
  );
}
