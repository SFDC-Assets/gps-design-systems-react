import type { ReactNode } from 'react';
import { cloneElement, isValidElement, useEffect, useId, useRef, useState } from 'react';

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  id?: string;
  heading?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function Popover({
  trigger,
  children,
  id,
  heading,
  open: controlledOpen,
  onOpenChange,
  className,
}: PopoverProps) {
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen : internalOpen;
  const triggerContainerRef = useRef<HTMLSpanElement>(null);

  const generatedId = useId().replace(/:/g, '-');
  const panelId = id ? `${id}-panel` : generatedId;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function setOpen(next: boolean) {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
    // Return focus to trigger when closing
    if (!next) {
      const triggerBtn = triggerContainerRef.current?.querySelector<HTMLElement>('button, a, [tabindex]');
      triggerBtn?.focus();
    }
  }

  // Focus first focusable element on open
  useEffect(() => {
    if (open && panelRef.current) {
      const focusable = panelRef.current.querySelector<HTMLElement>(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    }
  }, [open]);

  // Close on click outside (LWS-001: window not document)
  useEffect(() => {
    if (!open) return;
    function handlePointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener('mousedown', handlePointerDown);
    return () => window.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  // Close on Escape (LWS-001: window not document)
  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  const triggerEl = isValidElement(trigger)
    ? cloneElement(trigger as React.ReactElement<Record<string, unknown>>, {
        'aria-expanded': open,
        'aria-haspopup': 'dialog',
        'aria-controls': panelId,
        onClick: (e: React.MouseEvent) => {
          const orig = (trigger as React.ReactElement<{onClick?: (e: React.MouseEvent) => void}>).props.onClick;
          orig?.(e);
          setOpen(!open);
        },
      })
    : trigger;

  const ariaLabel = !heading ? 'More information' : undefined;

  return (
    <div ref={rootRef} className={['usa-popover', className].filter(Boolean).join(' ')}>
      <span ref={triggerContainerRef}>{triggerEl}</span>
      <div
        ref={panelRef}
        id={panelId}
        className="usa-popover__panel"
        role={heading ? 'region' : 'dialog'}
        aria-label={ariaLabel}
        {...(!open ? { hidden: true } : {})}
      >
        {heading && <h2 className="usa-popover__heading">{heading}</h2>}
        {children}
      </div>
    </div>
  );
}
