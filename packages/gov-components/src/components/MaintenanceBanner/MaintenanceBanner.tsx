import { useState } from 'react';
import type { ReactNode } from 'react';

export interface MaintenanceBannerProps {
  status: 'upcoming' | 'active';
  startTime?: string | Date;
  endTime?: string | Date;
  timeZone?: string;
  systemName?: string;
  message?: string;
  children?: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

function formatMaintenanceTime(value: string | Date | undefined, timeZone?: string): { display: string; iso: string } {
  if (!value) return { display: '', iso: '' };
  const d = typeof value === 'string' ? new Date(value) : value;
  if (isNaN(d.getTime())) return { display: '', iso: '' };
  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    ...(timeZone ? { timeZone } : {}),
  };
  return {
    display: d.toLocaleString('en-US', options),
    iso: d.toISOString(),
  };
}

export function MaintenanceBanner({
  status,
  startTime,
  endTime,
  timeZone,
  systemName,
  message,
  children,
  dismissible,
  onDismiss,
  className,
}: MaintenanceBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const name = systemName ?? 'This service';
  const start = formatMaintenanceTime(startTime, timeZone);
  const end = formatMaintenanceTime(endTime, timeZone);

  const isActive = status === 'active';
  const alertClass = isActive ? 'usa-alert--error' : 'usa-alert--warning';
  const rootClasses = ['usa-alert', alertClass, className].filter(Boolean).join(' ');

  const autoMessage = isActive ? (
    <>
      {name} is currently undergoing maintenance
      {end.display && (
        <> and is expected to return by <time dateTime={end.iso}>{end.display}</time></>
      )}.
    </>
  ) : (
    <>
      {name} will be unavailable for scheduled maintenance
      {start.display && <> starting <time dateTime={start.iso}>{start.display}</time></>}
      {end.display && <> until <time dateTime={end.iso}>{end.display}</time></>}.
    </>
  );

  function handleDismiss() {
    setDismissed(true);
    onDismiss?.();
  }

  return (
    <div className={rootClasses} role={isActive ? 'alert' : undefined}>
      <div className="usa-alert__body">
        <p className="usa-alert__text">
          {message ?? autoMessage}
        </p>
        {children}
      </div>
      {dismissible && (
        <button
          type="button"
          className="usa-alert__close"
          aria-label="Dismiss maintenance notification"
          onClick={handleDismiss}
        >
          ×
        </button>
      )}
    </div>
  );
}
