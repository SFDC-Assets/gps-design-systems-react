import { useEffect, useRef } from 'react';

export type ToastSeverity = 'success' | 'error' | 'warning' | 'info';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastProps {
  message: string;
  severity: ToastSeverity;
  onDismiss: () => void;
  action?: ToastAction;
  duration?: number;
  className?: string;
}

const SEVERITY_ICONS: Record<ToastSeverity, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

const ASSERTIVE_SEVERITIES: ToastSeverity[] = ['error', 'warning'];

export function Toast({ message, severity, onDismiss, action, duration, className }: ToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (duration === 0) return;
    const ms = duration ?? 5000;
    timerRef.current = setTimeout(onDismiss, ms);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [duration, onDismiss]);

  const isAssertive = ASSERTIVE_SEVERITIES.includes(severity);
  const ariaLive = isAssertive ? 'assertive' : 'polite';

  const classes = [
    'usa-toast',
    `usa-toast--${severity}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      aria-live={ariaLive}
      aria-atomic="true"
    >
      <svg
        className="usa-icon"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
      >
        <text y="18">{SEVERITY_ICONS[severity]}</text>
      </svg>
      <span className="usa-toast__message">{message}</span>
      {action && (
        <button
          type="button"
          className="usa-toast__action usa-button usa-button--unstyled"
          onClick={action.onClick}
        >
          {action.label}
        </button>
      )}
      <button
        type="button"
        className="usa-toast__close"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        ×
      </button>
    </div>
  );
}
