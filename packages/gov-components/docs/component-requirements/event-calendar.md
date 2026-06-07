# EventCalendar

## Overview
A calendar-style view of government events, public meetings, deadlines, and schedules. Distinct from a `DatePicker` (which is for date input) — this is a display/browsing component for viewing upcoming events. Sources: Argentina Poncho `poncho-agenda`. Applicable to Grantmaking (application deadlines), Emergency Response Management (incident scheduling), LPI (hearing dates), and Recruitment (application windows) sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `events` | `CalendarEvent[]` | Yes | — | Events to display |
| `view` | `'month' \| 'list'` | No | `'list'` | Calendar display mode |
| `initialDate` | `Date \| string` | No | `new Date()` | Starting date for month view |
| `onEventClick` | `(event: CalendarEvent) => void` | No | — | Called when an event is clicked |
| `onMonthChange` | `(year: number, month: number) => void` | No | — | Called when month changes in month view |
| `loading` | `boolean` | No | `false` | Loading skeleton |
| `emptyMessage` | `string` | No | `'No upcoming events.'` | Shown when no events |
| `className` | `string` | No | — | Additional CSS classes |

### CalendarEvent type
```ts
{
  id: string;
  title: string;
  date: Date | string;
  endDate?: Date | string;               // For multi-day events
  time?: string;                         // Display time string
  location?: string;
  description?: string;
  href?: string;                         // Link to event detail page
  type?: string;                         // Category label (e.g. "Hearing", "Deadline")
  allDay?: boolean;
}
```

## Behavior Specifications

### Rendering
- **List view** (default): chronological list of events grouped by date; each event is a link or clickable row
- **Month view**: calendar grid with month/year header, prev/next navigation, dates with event indicators; clicking a date shows that day's events in a panel below
- Events sorted by date (consumer provides; component does not re-sort)
- Event without `href` and no `onEventClick`: rendered as non-interactive display
- `loading={true}`: skeleton rows/cells
- `emptyMessage`: shown when `events` is empty

### Inputs
- `view` prop: switches between list and month grid
- Month navigation buttons (in month view): prev/next month

### Events
- **`onEventClick`** `(event: CalendarEvent) => void`: fires when event title/row clicked
- **`onMonthChange`** `(year, month) => void`: fires when user navigates to a different month

### Expected Reactions
- Event with `href` clicked: navigate to href
- Event without `href` + `onEventClick`: `onEventClick(event)` fired
- Month nav prev: shows previous month; `onMonthChange` fires
- Month nav next: shows next month; `onMonthChange` fires

### Validation
- `date` invalid string: event filtered out with console.warn
- `events` empty + `loading={false}`: `emptyMessage` shown

### Accessibility
- List view: `<ul>` with `<li>` per event; links where `href` provided
- Month view: `<table>` with `<caption>` = "Month Year", `<thead>` for day headers, `<tbody>` for week rows
- Month view day cells: `<td>` with `aria-label="[Day] [Month]"` if events present
- Month nav buttons: `aria-label="Previous month"` / `aria-label="Next month"`
- Event indicators in month view: visually indicated; `aria-label` on cell includes event count
- Date cells with events: keyboard-focusable; Enter/Space selects day
- Event type badges: `aria-hidden="true"` on visual badges; type text in accessible event name
- WCAG 1.3.1: table structure provides row/column headers

### USWDS Conventions
- Root: `usa-event-calendar`
- List view: `usa-event-calendar__list`
- Month view: `usa-event-calendar__month-grid`
- Event item: `usa-event-calendar__event`
- Type badge: `usa-tag`
- Date header: `usa-event-calendar__date`

## Test Scenarios (Given/When/Then)

**Scenario: List view renders events**
- Given: 3 events across different dates; `view="list"`
- When: rendered
- Then: 3 event entries visible; grouped by date

**Scenario: Event with href is a link**
- Given: event with `href="/event/123"`, `title="Grant Deadline"`
- When: rendered
- Then: "Grant Deadline" rendered as `<a href="/event/123">`

**Scenario: onEventClick fires**
- Given: event without href; `onEventClick` spy
- When: user clicks event
- Then: `onEventClick(event)` called

**Scenario: Empty events shows message**
- Given: `events=[]`, `loading={false}`
- When: rendered
- Then: "No upcoming events." visible

**Scenario: Month view renders calendar grid**
- Given: `view="month"`, `initialDate="2025-06-01"`
- When: rendered
- Then: June 2025 calendar grid visible; "June 2025" header

**Scenario: Month navigation fires onMonthChange**
- Given: month view; `onMonthChange` spy
- When: user clicks "Next month"
- Then: `onMonthChange(2025, 7)` called (July)

**Scenario: Loading skeleton**
- Given: `loading={true}`
- When: rendered
- Then: skeleton rows shown; no real events

**Scenario: Table structure in month view**
- Given: `view="month"`
- When: DOM inspected
- Then: `<table>` with `<caption>`, `<thead>`, `<tbody>` structure

## Edge Cases
- Multi-day event spans multiple calendar cells in month view; shows on start day with "X days" indicator
- Events in the past: rendered normally; consumer may pass only future events
- Very many events on one day: list view shows all; month view shows first N with "+X more" link
