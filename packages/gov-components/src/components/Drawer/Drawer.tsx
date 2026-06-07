import type { ReactNode } from 'react';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface DrawerHandle {
  /** Record the trigger element before setting open=true for LWS-safe focus restore. */
  open: (triggerEl?: HTMLElement | null) => void;
}

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  heading?: string;
  side?: 'left' | 'right';
  overlay?: boolean;
  closeLabel?: string;
  children: ReactNode;
  className?: string;
}

export const Drawer = forwardRef<DrawerHandle, DrawerProps>(function Drawer({
  open,
  onClose,
  heading,
  side = 'right',
  overlay,
  closeLabel = 'Close',
  children,
  className,
}: DrawerProps, ref) {
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useImperativeHandle(ref, () => ({
    open(triggerEl) {
      triggerRef.current = triggerEl ?? null;
    },
  }));

  useEffect(() => {
    if (open) {
      // Prefer trigger set via ref.open(triggerEl). Fall back to
      // document.activeElement only in non-LWS environments — under LWS the
      // proxy may not compare equal to the real trigger element.
      if (!triggerRef.current) {
        triggerRef.current = document.activeElement as HTMLElement;
      }
      queueMicrotask(() => {
        const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus();
      });
    } else {
      try {
        triggerRef.current?.focus();
      } catch {
        // LWS proxy membrane may throw if the trigger was destroyed.
      }
      triggerRef.current = null;
    }
  }, [open]);

  // Unmount-only cleanup to release dangling LWS proxy references.
  useEffect(() => {
    return () => { triggerRef.current = null; };
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { onCloseRef.current(); return; }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = e.target as HTMLElement;
      if (e.shiftKey) {
        if (current === first) { e.preventDefault(); last.focus(); }
      } else {
        if (current === last) { e.preventDefault(); first.focus(); }
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  if (!open) return null;

  return (
    <>
      {overlay && <div className="usa-drawer__overlay" aria-hidden="true" onClick={onClose} />}
      <div
        ref={panelRef}
        className={['usa-drawer__panel', `usa-drawer__panel--${side}`, className].filter(Boolean).join(' ')}
        role="dialog"
        aria-modal="true"
        aria-labelledby={heading ? 'drawer-heading' : undefined}
      >
        <div className="usa-drawer__header">
          {heading && <h2 id="drawer-heading" className="usa-drawer__heading">{heading}</h2>}
          <button type="button" className="usa-drawer__close" aria-label={closeLabel} onClick={onClose}>
            ×
          </button>
        </div>
        <div className="usa-drawer__body">{children}</div>
      </div>
    </>
  );
});
