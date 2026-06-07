import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface PhaseBannerProps {
  phase: 'alpha' | 'beta' | 'live';
  feedbackHref?: string;
  feedbackText?: string;
  message?: string;
  children?: ReactNode;
  className?: string;
}

export function PhaseBanner({
  phase,
  feedbackHref,
  feedbackText = 'your feedback',
  message,
  children,
  className,
}: PhaseBannerProps) {
  // live phase with no content → render nothing
  if (phase === 'live' && !children && !message) return null;

  const tagClass = phase !== 'live'
    ? `usa-tag usa-tag--${phase}`
    : 'usa-tag';

  const rootClasses = ['usa-phase-banner', className].filter(Boolean).join(' ');

  const defaultMessage = feedbackHref
    ? (
      <>
        This is a new service. Help us improve it and give{' '}
        <a href={sanitizeHref(feedbackHref)}>{feedbackText}</a>.
      </>
    )
    : null;

  const bodyContent = children ?? (message
    ? <span>{message}</span>
    : defaultMessage);

  return (
    <div className={rootClasses}>
      {phase !== 'live' && (
        <strong className={tagClass}>{phase.toUpperCase()}</strong>
      )}
      <span className="usa-phase-banner__content">{bodyContent}</span>
    </div>
  );
}
