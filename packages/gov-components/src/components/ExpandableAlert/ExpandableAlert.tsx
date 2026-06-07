import type { ReactNode } from 'react';
import { useId, useRef, useState } from 'react';

export type AlertSeverity = 'info' | 'warning' | 'error' | 'success';

const SEVERITY_ICONS: Record<AlertSeverity, string> = {
  info: 'ℹ',
  warning: '⚠',
  error: '✕',
  success: '✓',
};

export interface ExpandableAlertProps {
  heading: string;
  children: ReactNode;
  severity?: AlertSeverity;
  summary?: string;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  className?: string;
}

export function ExpandableAlert({
  heading,
  children,
  severity = 'info',
  summary,
  defaultOpen = false,
  onToggle,
  className,
}: ExpandableAlertProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId().replace(/:/g, '-');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    onToggle?.(next);
    if (next) {
      queueMicrotask(() => panelRef.current?.focus());
    } else {
      queueMicrotask(() => toggleRef.current?.focus());
    }
  }

  const rootClasses = [
    'usa-alert',
    `usa-alert--${severity}`,
    'usa-alert--expandable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClasses}>
      <div className="usa-alert__body">
        <div className="usa-alert__header">
          <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
            <text y="18">{SEVERITY_ICONS[severity]}</text>
          </svg>
          <h2 className="usa-alert__heading">{heading}</h2>
          <button
            ref={toggleRef}
            type="button"
            className="usa-alert__expand-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            {open ? 'Less information' : 'More information'}
          </button>
        </div>
        {summary && <p className="usa-alert__summary">{summary}</p>}
        <div
          ref={panelRef}
          id={panelId}
          className="usa-alert__detail"
          tabIndex={-1}
          {...(!open ? { hidden: true } : {})}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
