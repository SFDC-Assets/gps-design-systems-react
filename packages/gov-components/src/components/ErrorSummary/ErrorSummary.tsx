import { useEffect, useRef } from 'react';

export interface ErrorSummaryItem {
  id: string;
  message: string;
}

export interface ErrorSummaryProps {
  errors: ErrorSummaryItem[];
  heading?: string;
  focusOnMount?: boolean;
  className?: string;
}

export function ErrorSummary({
  errors,
  heading = 'There is a problem',
  focusOnMount,
  className,
}: ErrorSummaryProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  if (!errors.length) return null;

  return (
    <div
      className={['usa-alert', 'usa-alert--error', 'usa-error-summary', className]
        .filter(Boolean)
        .join(' ')}
      role="alert"
    >
      <div className="usa-alert__body">
        <h2
          ref={headingRef}
          className="usa-alert__heading"
          tabIndex={focusOnMount ? -1 : undefined}
        >
          {heading}
        </h2>
        <ul className="usa-list">
          {errors.map((err) => (
            <li key={err.id}>
              <a
                href={`#${err.id}`}
                onClick={(e) => {
                  const target = document.getElementById(err.id);
                  if (target) {
                    e.preventDefault();
                    target.focus();
                  }
                }}
              >
                {err.message}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
