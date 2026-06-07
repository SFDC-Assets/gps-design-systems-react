import { useState } from 'react';

export interface ContactEntry {
  id: string;
  date: string;
  summary: string;
  type?: string;
  detail?: string;
  defaultOpen?: boolean;
}

export interface ContactTimelineProps {
  entries: ContactEntry[];
  maxVisible?: number;
  className?: string;
}

export function ContactTimeline({ entries, maxVisible, className }: ContactTimelineProps) {
  const [showAll, setShowAll] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    entries.forEach((e) => { if (e.defaultOpen) init[e.id] = true; });
    return init;
  });

  if (!entries.length) {
    return (
      <div className={['usa-contact-timeline', className].filter(Boolean).join(' ')}>
        <p>No contact history available.</p>
      </div>
    );
  }

  const visible = maxVisible && !showAll ? entries.slice(0, maxVisible) : entries;
  const hasMore = maxVisible && entries.length > maxVisible;

  return (
    <div className={['usa-contact-timeline', className].filter(Boolean).join(' ')}>
      <ol className="usa-contact-timeline__list">
        {visible.map((entry) => {
          const isExpanded = expanded[entry.id] ?? false;
          const detailId = `contact-detail-${entry.id}`;

          return (
            <li key={entry.id} className="usa-contact-timeline__entry">
              <div className="usa-contact-timeline__header">
                <time className="usa-contact-timeline__date" dateTime={entry.date}>
                  {entry.date}
                </time>
                {entry.type && (
                  <span className="usa-contact-timeline__type">{entry.type}</span>
                )}
                <p className="usa-contact-timeline__summary">{entry.summary}</p>
                {entry.detail && (
                  <button
                    type="button"
                    className="usa-contact-timeline__toggle"
                    aria-expanded={isExpanded}
                    aria-controls={detailId}
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                    }
                  >
                    {isExpanded ? 'Hide details' : 'Show details'}
                  </button>
                )}
              </div>
              {entry.detail && (
                <div
                  id={detailId}
                  className="usa-contact-timeline__detail"
                  {...(!isExpanded ? { hidden: true } : {})}
                >
                  <p>{entry.detail}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {hasMore && !showAll && (
        <button
          type="button"
          className="usa-button usa-button--unstyled"
          onClick={() => setShowAll(true)}
        >
          Show all ({entries.length})
        </button>
      )}
    </div>
  );
}
