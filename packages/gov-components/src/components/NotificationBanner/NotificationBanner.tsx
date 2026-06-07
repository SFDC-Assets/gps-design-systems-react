import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export interface NotificationBannerProps {
  children: ReactNode;
  heading?: string;
  variant?: 'default' | 'success';
  dismissible?: boolean;
  onDismiss?: () => void;
  storageKey?: string;
  id?: string;
  role?: 'region' | 'alert';
  className?: string;
}

function isDismissed(storageKey: string | undefined): boolean {
  if (!storageKey) return false;
  try {
    return sessionStorage.getItem(storageKey) === 'dismissed';
  } catch {
    // LWS may block sessionStorage access — degrade to visible
    return false;
  }
}

export function NotificationBanner({
  children,
  heading,
  variant,
  dismissible,
  onDismiss,
  storageKey,
  id,
  role = 'region',
  className,
}: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(() => isDismissed(storageKey));
  const generatedHeadingId = useId();
  const headingId = id ? `${id}-heading` : generatedHeadingId;

  if (dismissed) return null;

  const rootClasses = [
    'usa-notification-banner',
    variant === 'success' ? 'usa-notification-banner--success' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const labelProps = heading
    ? { 'aria-labelledby': headingId }
    : { 'aria-label': 'Important notice' };

  function handleDismiss() {
    setDismissed(true);
    onDismiss?.();
    if (storageKey) {
      try {
        sessionStorage.setItem(storageKey, 'dismissed');
      } catch {
        // LWS may block sessionStorage writes — callback already fired above
      }
    }
  }

  return (
    <section id={id} className={rootClasses} role={role} {...labelProps}>
      {heading && (
        <h2 id={headingId} className="usa-notification-banner__heading">
          {heading}
        </h2>
      )}
      <div className="usa-notification-banner__body">{children}</div>
      {dismissible && (
        <button
          type="button"
          className="usa-notification-banner__close"
          aria-label="Dismiss notification"
          onClick={handleDismiss}
        >
          ×
        </button>
      )}
    </section>
  );
}
