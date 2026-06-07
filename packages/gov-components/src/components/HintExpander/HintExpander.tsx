import type { ReactNode } from 'react';
import { useId, useState } from 'react';

export interface HintExpanderProps {
  trigger?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function HintExpander({
  trigger = 'Help with this question',
  children,
  defaultOpen = false,
  className,
}: HintExpanderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId().replace(/:/g, '-');

  return (
    <div className={['usa-hint-expander', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        className="usa-hint-expander__trigger"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((o) => !o)}
      >
        {trigger}
        <span aria-hidden="true" className="usa-hint-expander__chevron">
          {open ? '▲' : '▼'}
        </span>
      </button>
      <div
        id={contentId}
        className="usa-hint-expander__content"
        {...(!open ? { hidden: true } : {})}
      >
        {children}
      </div>
    </div>
  );
}
