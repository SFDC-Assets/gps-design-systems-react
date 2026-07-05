/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ReactNode,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { useUniqueId } from '../../hooks/useUniqueId';
import { useAssets } from '../../hooks/useAssets';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export interface ModalHandle {
  /** Open the modal, optionally recording the trigger element for focus restore. */
  open: (triggerEl?: HTMLElement | null) => void;
}

export interface ModalProps {
  modalId?: string;
  heading?: string;
  description?: string;
  /** When true, the close button and backdrop-click dismissal are hidden. */
  forced?: boolean;
  large?: boolean;
  closeAriaLabel?: string;
  /** Controlled open state. Parent drives this. */
  isOpen: boolean;
  onClose?: () => void;
  onUswdstoggle?: (detail: { open: boolean }) => void;
  children?: ReactNode;
  footer?: ReactNode;
}

export const Modal = forwardRef<ModalHandle, ModalProps>(function Modal(
  {
    modalId: modalIdProp = '',
    heading = '',
    description = '',
    forced = false,
    large = false,
    closeAriaLabel = 'Close this window',
    isOpen,
    onClose,
    onUswdstoggle,
    children,
    footer,
  },
  ref
) {
  const generatedId = useUniqueId('usa-modal');
  const computedModalId = modalIdProp || generatedId;
  const { spriteUrl } = useAssets();

  const triggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  // dialogRef avoids document.getElementById — keeps all DOM access within
  // React's own reference graph and works correctly under LWS proxy membranes.
  const dialogRef = useRef<HTMLDivElement | null>(null);
  // overlayRef lets handleBackdropClick use ref identity rather than
  // event.target === event.currentTarget, which fails under LWS proxy membranes
  // where event targets are wrapped in namespace-scoped proxies.
  const overlayRef = useRef<HTMLDivElement | null>(null);
  // Stable ref to onUswdstoggle so the isOpen effect always calls the latest
  // prop version. The effect dep array only contains isOpen; without this ref,
  // onUswdstoggle captured in the closure would be stale if the prop identity
  // changes between the isOpen toggle and the next render.
  const onUswdstoggleRef = useRef(onUswdstoggle);
  onUswdstoggleRef.current = onUswdstoggle;

  useImperativeHandle(ref, () => ({
    open(triggerEl) {
      triggerRef.current = triggerEl ?? null;
    },
  }));

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      // Prefer trigger captured by ref.open(triggerEl). Fall back to
      // document.activeElement only when the caller did not supply one.
      // Under LWS, document.activeElement is a namespace-scoped proxy and may
      // return null or the bridge root when the trigger lives in a different
      // LWC namespace. Callers should always use ref.open(triggerEl) to avoid
      // this; the fallback is retained for non-LWS environments only.
      if (!triggerRef.current) {
        triggerRef.current = document.activeElement as HTMLElement | null;
      }
      onUswdstoggleRef.current?.({ open: true });
      // queueMicrotask runs before the LWS scheduler boundary (unlike
      // setTimeout), so the ref and queried element are accessed in the same
      // synchronous turn as the React commit — avoiding proxy identity issues.
      queueMicrotask(() => {
        const dialog = dialogRef.current;
        if (dialog) {
          const first = dialog.querySelector<HTMLElement>(FOCUSABLE);
          // FOCUS-2 fix: if no focusable child exists at microtask time (e.g.
          // async content not yet rendered), fall back to focusing the dialog
          // container itself. dialogRef has tabIndex={-1} making it
          // programmatically focusable. Without this fallback, focus lands on
          // <body> and screen reader users receive no dialog announcement.
          (first ?? dialog).focus();
        }
      });
      wasOpenRef.current = isOpen;
      return;
    } else if (!isOpen && wasOpenRef.current) {
      onUswdstoggleRef.current?.({ open: false });
      try {
        triggerRef.current?.focus();
      } catch {
        // LWS proxy membrane may throw if the trigger element was destroyed by
        // a Lightning navigation event before the close path runs. Swallow the
        // error — focus loss is preferable to an uncaught proxy TypeError.
      }
      triggerRef.current = null;
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  // Unmount-only cleanup: null triggerRef so a dangling LWS proxy reference
  // cannot be used by an in-flight queueMicrotask callback after abrupt
  // Lightning navigation destroys the LWC bridge. Separate from the isOpen
  // effect so it does not fire between isOpen transitions.
  useEffect(() => {
    return () => {
      triggerRef.current = null;
    };
  }, []);

  function handleClose() {
    onClose?.();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (!forced && overlayRef.current === event.target) {
      handleClose();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      if (!forced) {
        event.preventDefault();
        handleClose();
      }
      return;
    }
    if (event.key !== 'Tab') return;

    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE)
    );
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

  if (!isOpen) return null;

  const modalClassName = ['usa-modal', large ? 'usa-modal--lg' : '']
    .filter(Boolean)
    .join(' ');

  const headingId = `${computedModalId}-heading`;
  const descId = `${computedModalId}-description`;
  const mainId = `${computedModalId}-main`;

  return (
    <div
      ref={overlayRef}
      className="usa-modal-overlay"
      role="presentation"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={dialogRef}
        className={modalClassName}
        id={computedModalId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={heading ? headingId : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
      >
        <div className="usa-modal__content">
          <div className="usa-modal__main" id={mainId}>
            {heading && (
              <h2 className="usa-modal__heading" id={headingId}>
                {heading}
              </h2>
            )}
            {description && (
              <div className="usa-prose">
                <p id={descId}>{description}</p>
              </div>
            )}
            {children}
            <div className="usa-modal__footer">{footer}</div>
          </div>
          {!forced && (
            <button
              type="button"
              className="usa-button usa-modal__close"
              aria-label={closeAriaLabel}
              onClick={handleClose}
            >
              <svg
                className="usa-icon"
                aria-hidden="true"
                focusable="false"
              >
                <use href={`${spriteUrl}#close`}></use>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
});
