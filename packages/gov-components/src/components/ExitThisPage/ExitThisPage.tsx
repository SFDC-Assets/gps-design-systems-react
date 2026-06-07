import { useEffect, useRef, useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface ExitThisPageProps {
  href: string;
  label?: string;
  pressCount?: number;
  position?: 'sticky-top' | 'fixed-top' | 'inline';
  clearHistory?: boolean;
  className?: string;
}

export function ExitThisPage({
  href,
  label = 'Exit this page',
  pressCount = 3,
  position = 'sticky-top',
  clearHistory,
  className,
}: ExitThisPageProps) {
  const countRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      countRef.current++;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        countRef.current = 0;
        setAnnouncement('');
      }, 1000);

      const remaining = pressCount - countRef.current;
      if (remaining > 0) {
        setAnnouncement(`Press Escape ${remaining} more time${remaining !== 1 ? 's' : ''} to exit this page.`);
      } else {
        countRef.current = 0;
        setAnnouncement('');
        if (clearHistory) {
          try { window.history.replaceState(null, '', href); } catch { /* LWS */ }
        }
        window.location.href = sanitizeHref(href);
      }
    }
    // LWS-001: window.addEventListener, not document
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [href, pressCount, clearHistory]);

  const classes = [
    'usa-exit-page',
    position ? `usa-exit-page--${position}` : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <a
        href={sanitizeHref(href)}
        className="usa-exit-page__button usa-button"
        onClick={() => {
          if (clearHistory) {
            try { window.history.replaceState(null, '', href); } catch { /* LWS */ }
          }
        }}
      >
        {label}
      </a>
      <span className="usa-sr-only">
        Press Escape {pressCount} times quickly to exit this page immediately.
      </span>
      <span aria-live="polite" className="usa-sr-only usa-exit-page__countdown">
        {announcement}
      </span>
    </div>
  );
}
