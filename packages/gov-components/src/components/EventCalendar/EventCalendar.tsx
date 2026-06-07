import { useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  href?: string;
  type?: string;
  description?: string;
}

export interface EventCalendarProps {
  events: CalendarEvent[];
  view?: 'list' | 'month';
  initialDate?: string;
  loading?: boolean;
  onEventClick?: (event: CalendarEvent) => void;
  onMonthChange?: (year: number, month: number) => void;
  className?: string;
}

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export function EventCalendar({
  events,
  view = 'list',
  initialDate,
  loading,
  onEventClick,
  onMonthChange,
  className,
}: EventCalendarProps) {
  const now = initialDate ? new Date(initialDate.replace(/-/g, '/')) : new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1); // 1-indexed

  function prevMonth() {
    const newMonth = month === 1 ? 12 : month - 1;
    const newYear = month === 1 ? year - 1 : year;
    setYear(newYear);
    setMonth(newMonth);
    onMonthChange?.(newYear, newMonth);
  }

  function nextMonth() {
    const newMonth = month === 12 ? 1 : month + 1;
    const newYear = month === 12 ? year + 1 : year;
    setYear(newYear);
    setMonth(newMonth);
    onMonthChange?.(newYear, newMonth);
  }

  if (loading) {
    return (
      <div className={['usa-event-calendar', className].filter(Boolean).join(' ')} aria-busy="true">
        <div className="usa-event-calendar__skeleton">Loading events…</div>
      </div>
    );
  }

  const rootClasses = ['usa-event-calendar', className].filter(Boolean).join(' ');

  if (view === 'month') {
    const daysInMonth = new Date(year, month, 0).getDate();
    const firstDay = new Date(year, month - 1, 1).getDay();

    return (
      <div className={rootClasses}>
        <div className="usa-event-calendar__nav">
          <button type="button" className="usa-button usa-button--unstyled" aria-label="Previous month" onClick={prevMonth}>‹</button>
          <h2 className="usa-event-calendar__month">{MONTH_NAMES[month - 1]} {year}</h2>
          <button type="button" className="usa-button usa-button--unstyled" aria-label="Next month" onClick={nextMonth}>›</button>
        </div>
        <table className="usa-event-calendar__table">
          <caption className="usa-sr-only">{MONTH_NAMES[month - 1]} {year}</caption>
          <thead>
            <tr>
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map((d) => (
                <th key={d} scope="col">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.ceil((daysInMonth + firstDay) / 7) }, (_, week) => (
              <tr key={week}>
                {Array.from({ length: 7 }, (_, day) => {
                  const dayNum = week * 7 + day - firstDay + 1;
                  return (
                    <td key={day}>
                      {dayNum > 0 && dayNum <= daysInMonth ? dayNum : ''}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // List view
  return (
    <div className={rootClasses}>
      {events.length === 0 ? (
        <p>No upcoming events.</p>
      ) : (
        <ul className="usa-event-calendar__list">
          {events.map((event) => (
            <li key={event.id} className="usa-event-calendar__event">
              {event.type && (
                <span className="usa-tag">{event.type}</span>
              )}
              <time className="usa-event-calendar__date" dateTime={event.date}>
                {event.date}
              </time>
              {event.href ? (
                <a
                  href={sanitizeHref(event.href)}
                  className="usa-event-calendar__link"
                  onClick={() => onEventClick?.(event)}
                >
                  {event.title}
                </a>
              ) : (
                <span
                  className="usa-event-calendar__title"
                  onClick={() => onEventClick?.(event)}
                >
                  {event.title}
                </span>
              )}
              {event.description && (
                <p className="usa-event-calendar__description">{event.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
