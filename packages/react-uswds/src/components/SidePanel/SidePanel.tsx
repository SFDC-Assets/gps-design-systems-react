/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ReactNode,
  type KeyboardEvent,
} from 'react';
import { useUniqueId } from '../../hooks/useUniqueId';

export type SidePanelSide = 'left' | 'right';

export interface SidePanelHandle {
  /** Record the trigger element before setting isOpen=true for safe focus restore under LWS. */
  open: (triggerEl?: HTMLElement | null) => void;
}

export interface SidePanelProps {
  /** Controlled open state. */
  isOpen: boolean;
  /** Called when the panel requests to close (Escape, close button). */
  onClose?: () => void;
  /** Which side the panel slides in from. Defaults to "right". */
  side?: SidePanelSide;
  /** Panel heading — used as aria-label on the aside element. */
  heading?: string;
  /** aria-label override when no heading is rendered. */
  ariaLabel?: string;
  children?: ReactNode;
  footer?: ReactNode;
  /** aria-label for the close button. Defaults to "Close panel". */
  closeAriaLabel?: string;
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export const SidePanel = forwardRef<SidePanelHandle, SidePanelProps>(function SidePanel({
  isOpen,
  onClose,
  side = 'right',
  heading = '',
  ariaLabel,
  children,
  footer,
  closeAriaLabel = 'Close panel',
}: SidePanelProps, ref) {
  const uid = useUniqueId('usgov-sidepanel');
  const headingId = `${uid}-heading`;
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useImperativeHandle(ref, () => ({
    open(triggerEl) {
      triggerRef.current = triggerEl ?? null;
    },
  }));

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      // Fall back to document.activeElement only in non-LWS environments.
      // Under LWS callers must use ref.open(triggerEl) before setting isOpen=true.
      if (!triggerRef.current) {
        triggerRef.current = document.activeElement as HTMLElement | null;
      }
      // queueMicrotask runs before the LWS scheduler boundary, ensuring the
      // panel ref and queried elements are accessed in the same turn as the
      // React commit — avoiding proxy identity issues on first focus.
      queueMicrotask(() => {
        const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus();
      });
    } else if (!isOpen && wasOpenRef.current) {
      try {
        triggerRef.current?.focus();
      } catch {
        // LWS proxy membrane may throw if the trigger element was destroyed by
        // a Lightning navigation event before the close path runs.
      }
      triggerRef.current = null;
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  // Unmount-only cleanup: null triggerRef so a dangling LWS proxy reference to
  // a destroyed DOM node (abrupt Lightning nav teardown) cannot be accessed by
  // any in-flight queueMicrotask callback after the component is gone.
  // Separate from the isOpen effect so cleanup does not run between isOpen
  // transitions (which would wipe the trigger before the close path uses it).
  useEffect(() => {
    return () => {
      triggerRef.current = null;
    };
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose?.();
      return;
    }
    if (event.key !== 'Tab') return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = event.target as HTMLElement;
    if (event.shiftKey) {
      if (current === first) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (current === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  const overlayClass = [
    'usa-overlay',
    isOpen ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const panelClass = [
    'usa-side-panel',
    `usa-side-panel--${side}`,
    isOpen ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const computedLabel = ariaLabel || heading || 'Side panel';

  return (
    <>
      {/* Backdrop — click closes the panel */}
      <div
        className={overlayClass}
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        className={panelClass}
        role="dialog"
        aria-modal="true"
        aria-label={heading ? undefined : computedLabel}
        aria-labelledby={heading ? headingId : undefined}
        tabIndex={-1}
        hidden={!isOpen}
        onKeyDown={handleKeyDown}
      >
        <div className="usa-side-panel__header">
          {heading && (
            <h2 className="usa-side-panel__heading" id={headingId}>
              {heading}
            </h2>
          )}
          <button
            type="button"
            className="usa-button usa-button--unstyled usa-side-panel__close"
            aria-label={closeAriaLabel}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="usa-side-panel__body">{children}</div>

        {footer && (
          <div className="usa-side-panel__footer">{footer}</div>
        )}
      </div>
    </>
  );
});
