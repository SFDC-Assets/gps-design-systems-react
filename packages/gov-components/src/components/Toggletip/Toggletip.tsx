import type { ReactNode } from 'react';
import { useId, useRef, useState } from 'react';

export interface ToggletipProps {
  content: ReactNode;
  label: string;
  trigger?: ReactNode;
  className?: string;
}

export function Toggletip({ content, label, className }: ToggletipProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId().replace(/:/g, '-');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function show() {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setOpen(true);
  }

  function hide() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function scheduleHide() {
    // Short delay (150ms) to prevent immediate close during focus transitions
    hideTimerRef.current = setTimeout(() => setOpen(false), 150);
  }

  function cancelHide() {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      hide();
    }
  }

  return (
    <span
      className={['usa-toggletip', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
      onBlur={scheduleHide}
      onFocus={cancelHide}
    >
      <button
        ref={triggerRef}
        type="button"
        className="usa-toggletip__trigger"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => open ? hide() : show()}
      >
        {label}
      </button>
      {/* Panel + live region combined: conditional rendering satisfies live-region-empty-on-load */}
      <span
        id={panelId}
        className="usa-toggletip__panel"
        role="tooltip"
        aria-live="polite"
        {...(!open ? { hidden: true } : {})}
      >
        {open ? content : ''}
      </span>
    </span>
  );
}
