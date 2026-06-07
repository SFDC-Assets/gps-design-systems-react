export interface DateModifiedProps {
  date: string | Date;
  label?: string;
  showTime?: boolean;
  className?: string;
}

function parseDate(date: string | Date): Date {
  if (date instanceof Date) return date;
  // "YYYY-MM-DD" strings are UTC midnight in spec, but ISO date-only strings
  // are parsed as UTC by JS which causes off-by-one in local negative-UTC-offset zones.
  // Parse as local date by replacing dashes with slashes when it's a date-only string.
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return new Date(date.replace(/-/g, '/'));
  }
  return new Date(date);
}

function formatDate(date: string | Date, showTime: boolean): { display: string; iso: string } {
  const d = parseDate(date);

  if (isNaN(d.getTime())) {
    return { display: '—', iso: '' };
  }

  const displayOptions: Intl.DateTimeFormatOptions = showTime
    ? { year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }
    : { year: 'numeric', month: 'long', day: 'numeric' };

  const display = d.toLocaleDateString('en-US', displayOptions);
  const iso = d.toISOString().split('T')[0];

  return { display, iso };
}

export function DateModified({
  date,
  label = 'Date modified',
  showTime = false,
  className,
}: DateModifiedProps) {
  const { display, iso } = formatDate(date, showTime);

  const rootClasses = ['usa-date-modified', className].filter(Boolean).join(' ');

  return (
    <dl className={rootClasses}>
      <dt className="usa-date-modified__label">{label}</dt>
      <dd className="usa-date-modified__date">
        {iso ? (
          <time className="usa-date-modified__date" dateTime={iso}>
            {display}
          </time>
        ) : (
          <span>{display}</span>
        )}
      </dd>
    </dl>
  );
}
