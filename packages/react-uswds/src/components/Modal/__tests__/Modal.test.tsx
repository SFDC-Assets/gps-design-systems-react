/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Modal, type ModalHandle } from '../Modal';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Modal', () => {
  it('renders nothing when isOpen=false', () => {
    renderWithProvider(<Modal isOpen={false} />);
    expect(document.querySelector('.usa-modal')).not.toBeInTheDocument();
  });

  it('renders the dialog when isOpen=true', () => {
    renderWithProvider(<Modal isOpen heading="Hello" />);
    expect(document.querySelector('.usa-modal')).toBeInTheDocument();
  });

  it('has the usa-modal class', () => {
    renderWithProvider(<Modal isOpen />);
    expect(document.querySelector('.usa-modal')).toBeInTheDocument();
  });

  it('renders the overlay wrapper', () => {
    renderWithProvider(<Modal isOpen />);
    expect(document.querySelector('.usa-modal-overlay')).toBeInTheDocument();
  });

  it('renders the heading', () => {
    renderWithProvider(<Modal isOpen heading="Confirm action" />);
    expect(screen.getByText('Confirm action')).toBeInTheDocument();
  });

  it('renders the description', () => {
    renderWithProvider(<Modal isOpen description="Are you sure?" />);
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('shows close button by default (forced=false)', () => {
    renderWithProvider(<Modal isOpen />);
    expect(
      screen.getByRole('button', { name: /close this window/i })
    ).toBeInTheDocument();
  });

  it('hides close button when forced=true', () => {
    renderWithProvider(<Modal isOpen forced />);
    expect(
      screen.queryByRole('button', { name: /close this window/i })
    ).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: /close this window/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked (non-forced)', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen onClose={onClose} />);
    const overlay = document.querySelector('.usa-modal-overlay')!;
    fireEvent.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not call onClose when backdrop clicked in forced mode', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen forced onClose={onClose} />);
    const overlay = document.querySelector('.usa-modal-overlay')!;
    fireEvent.click(overlay);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('applies usa-modal--lg when large=true', () => {
    renderWithProvider(<Modal isOpen large />);
    expect(document.querySelector('.usa-modal--lg')).toBeInTheDocument();
  });

  it('renders children', () => {
    renderWithProvider(
      <Modal isOpen>
        <p>Modal body content</p>
      </Modal>
    );
    expect(screen.getByText('Modal body content')).toBeInTheDocument();
  });

  it('renders footer slot', () => {
    renderWithProvider(
      <Modal isOpen footer={<button type="button">Submit</button>} />
    );
    expect(screen.getByText('Submit')).toBeInTheDocument();
  });

  it('calls onClose when Escape key is pressed (non-forced)', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen onClose={onClose} />);
    const overlay = document.querySelector('.usa-modal-overlay')!;
    fireEvent.keyDown(overlay, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Modal isOpen heading="Dialog title" onClose={() => {}}>
        <p>Modal content</p>
      </Modal>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("dialog element has aria-modal='true' when open", () => {
    renderWithProvider(<Modal isOpen heading="Test" />);
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  it('aria-labelledby on dialog matches the heading element id', () => {
    renderWithProvider(<Modal isOpen heading="Labeled dialog" />);
    const dialog = document.querySelector('[role="dialog"]')!;
    const heading = document.querySelector('.usa-modal__heading')!;
    expect(dialog).toHaveAttribute('aria-labelledby', heading.id);
  });

  it('focus moves to the first focusable element when the modal opens', async () => {
    // queueMicrotask (used internally) is flushed by the async act wrapper.
    await act(async () => {
      renderWithProvider(
        <Modal isOpen heading="Focus test">
          <button type="button">First focusable</button>
        </Modal>
      );
    });
    // In Modal's DOM order, children are rendered before the close button inside
    // .usa-modal__main, so the first focusable element is the children button.
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'First focusable' })
    );
  });

  it('focus moves to custom first focusable when close button is absent (forced)', async () => {
    await act(async () => {
      renderWithProvider(
        <Modal isOpen forced heading="Forced">
          <button type="button">Action</button>
        </Modal>
      );
    });
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Action' })
    );
  });

  it('returns focus to the trigger element supplied via ref.open() when the modal closes', async () => {
    const ref = React.createRef<ModalHandle>();
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const { rerender } = renderWithProvider(
      <Modal ref={ref} isOpen={false} heading="Panel" />
    );

    // Open: supply trigger via the imperative handle
    act(() => {
      ref.current!.open(trigger);
    });
    await act(async () => {
      rerender(
        <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
          <Modal ref={ref} isOpen heading="Panel" />
        </SfGpsDsUsGovProvider>
      );
    });

    // Close: focus should return to trigger
    await act(async () => {
      rerender(
        <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
          <Modal ref={ref} isOpen={false} heading="Panel" />
        </SfGpsDsUsGovProvider>
      );
    });
    expect(document.activeElement).toBe(trigger);
    document.body.removeChild(trigger);
  });

  it('onUswdstoggle fires with { open: true } when modal opens', () => {
    const onUswdstoggle = vi.fn();
    const { rerender } = renderWithProvider(
      <Modal isOpen={false} onUswdstoggle={onUswdstoggle} />
    );
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen onUswdstoggle={onUswdstoggle} />
      </SfGpsDsUsGovProvider>
    );
    expect(onUswdstoggle).toHaveBeenCalledWith({ open: true });
  });

  it('onUswdstoggle fires with { open: false } when modal closes', () => {
    const onUswdstoggle = vi.fn();
    const { rerender } = renderWithProvider(
      <Modal isOpen onUswdstoggle={onUswdstoggle} />
    );
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen={false} onUswdstoggle={onUswdstoggle} />
      </SfGpsDsUsGovProvider>
    );
    expect(onUswdstoggle).toHaveBeenCalledWith({ open: false });
  });

  // ── USWDS structural conformance ────────────────────────────────────────────
  // USWDS template: the dialog element always carries aria-describedby pointing
  // to the modal body container, not just an optional description paragraph.
  // Ref: uswds3.13/packages/usa-modal/src/usa-modal.twig

  it('[USWDS S4] dialog has aria-describedby when heading and description are provided', () => {
    renderWithProvider(
      <Modal isOpen heading="Confirm action" description="This action cannot be undone." />
    );
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog).toHaveAttribute('aria-describedby');
    const descId = dialog.getAttribute('aria-describedby')!;
    expect(document.getElementById(descId)).toBeInTheDocument();
  });

  it('[USWDS S4] dialog has NO aria-describedby when only children are provided (no description prop)', () => {
    // The old code fell back to aria-describedby={mainId} (the modal body container)
    // causing JAWS to read the entire modal body as the dialog description.
    // The fix: omit aria-describedby entirely when no description prop is supplied.
    renderWithProvider(
      <Modal isOpen heading="Content modal">
        <p id="modal-body-text">Body content here.</p>
      </Modal>
    );
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog).not.toHaveAttribute('aria-describedby');
  });

  it('[USWDS S4] aria-describedby is absent when no description prop is given', () => {
    // Verifies the fix: aria-describedby must only be set when a description prop
    // is explicitly provided. Without this fix, AT reads the full modal body.
    renderWithProvider(<Modal isOpen heading="Test" />);
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog).not.toHaveAttribute('aria-describedby');
  });

  // ── Backdrop ref identity (MED-03) ────────────────────────────────────────
  // Under Lightning Web Security, event.target === event.currentTarget fails
  // because LWS wraps event targets in namespace-scoped proxies. The component
  // uses overlayRef.current === event.target (ref identity) instead.

  it('[MED-03] clicking the overlay div (not the dialog) calls onClose', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen onClose={onClose} />);
    const overlay = document.querySelector('.usa-modal-overlay')!;
    fireEvent.click(overlay, { bubbles: true });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('[MED-03] clicking inside the dialog does not call onClose', () => {
    const onClose = vi.fn();
    renderWithProvider(
      <Modal isOpen onClose={onClose}>
        <button type="button">Inside</button>
      </Modal>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Inside' }), {
      bubbles: true,
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('[MED-03] clicking dialog element itself does not call onClose', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen onClose={onClose} />);
    const dialog = document.querySelector('.usa-modal')!;
    fireEvent.click(dialog, { bubbles: true });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('[MED-03] forced modal ignores overlay click', () => {
    const onClose = vi.fn();
    renderWithProvider(<Modal isOpen forced onClose={onClose} />);
    const overlay = document.querySelector('.usa-modal-overlay')!;
    fireEvent.click(overlay, { bubbles: true });
    expect(onClose).not.toHaveBeenCalled();
  });

  // ── aria-describedby must not fall back to the modal body container (A11Y-2B) ──
  // JAWS / NVDA read the aria-describedby target as supplementary dialog
  // description on open. Pointing at the entire usa-modal__main container causes
  // AT to read every child element as the description (form labels, button text,
  // help text). The fix: omit aria-describedby entirely when no description prop
  // is provided. Only point at a dedicated description element when one exists.

  it('[A11Y-2B] dialog has no aria-describedby when no description prop is passed', () => {
    renderWithProvider(
      <Modal isOpen heading="Confirm" onClose={() => {}}>
        <p>Body content here.</p>
      </Modal>
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).not.toHaveAttribute('aria-describedby');
  });

  it('[A11Y-2B] dialog aria-describedby points at the description paragraph when provided', () => {
    renderWithProvider(
      <Modal isOpen heading="Confirm" description="This cannot be undone." onClose={() => {}} />
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-describedby');
    const descId = dialog.getAttribute('aria-describedby')!;
    const descEl = document.getElementById(descId);
    expect(descEl).toBeInTheDocument();
    expect(descEl!.textContent).toBe('This cannot be undone.');
  });

  it('[A11Y-2B] aria-describedby target is NOT the usa-modal__main container', () => {
    renderWithProvider(
      <Modal isOpen heading="Confirm" description="Short description." onClose={() => {}} />
    );
    const dialog = screen.getByRole('dialog');
    const descId = dialog.getAttribute('aria-describedby')!;
    const target = document.getElementById(descId);
    // Should be a <p> inside the description div, not the main container
    expect(target?.tagName).not.toBe('DIV');
    expect(target?.classList.contains('usa-modal__main')).toBe(false);
  });

  // ── Rapid open/close focus generation guard (A11Y-2C) ─────────────────────
  // If isOpen goes true→false→true within one synchronous frame, the second
  // queueMicrotask for focus must not be abandoned. A generation counter
  // ensures the stale microtask from the first open is discarded and only
  // the latest one fires.

  it('[A11Y-2C] focus reaches the dialog on the final open state after rapid open-close-open', async () => {
    const { rerender } = renderWithProvider(
      <Modal isOpen={false} heading="X" onClose={() =>{}}>
        <button type="button">Action</button>
      </Modal>
    );
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen heading="X" onClose={() => {}}>
          <button type="button">Action</button>
        </Modal>
      </SfGpsDsUsGovProvider>
    );
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen={false} heading="X" onClose={() => {}}>
          <button type="button">Action</button>
        </Modal>
      </SfGpsDsUsGovProvider>
    );
    await act(async () => {
      rerender(
        <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
          <Modal isOpen heading="X" onClose={() => {}}>
            <button type="button">Action</button>
          </Modal>
        </SfGpsDsUsGovProvider>
      );
    });
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  // ── onUswdstoggleRef stale-closure guard ────────────────────────────────────
  // If onUswdstoggle were captured in the [isOpen] effect closure directly
  // (without a ref), changing the prop identity between isOpen transitions
  // would cause the stale version to fire on close. The fix stores the latest
  // callback in onUswdstoggleRef.current = onUswdstoggle on every render.

  it('[STALE-01] onUswdstoggle fires latest prop version when prop identity changes before close', () => {
    const v1 = vi.fn();
    const v2 = vi.fn();

    const { rerender } = renderWithProvider(
      <Modal isOpen={false} onUswdstoggle={v1} />
    );

    // Open with v1 — fires { open: true }
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen onUswdstoggle={v1} />
      </SfGpsDsUsGovProvider>
    );
    expect(v1).toHaveBeenCalledWith({ open: true });
    v1.mockClear();

    // Swap prop to v2 while still open (no isOpen change)
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen onUswdstoggle={v2} />
      </SfGpsDsUsGovProvider>
    );

    // Close — must fire v2 (the latest), not v1 (the stale closure)
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Modal isOpen={false} onUswdstoggle={v2} />
      </SfGpsDsUsGovProvider>
    );
    expect(v2).toHaveBeenCalledWith({ open: false });
    expect(v1).not.toHaveBeenCalled();
  });

  // ── Unmount cleanup (LWS proxy membrane teardown guard) ─────────────────────
  // When the LWC bridge is abruptly destroyed by a Lightning navigation event,
  // the component unmounts while isOpen may still be true. The unmount-only
  // cleanup effect nulls triggerRef so any in-flight queueMicrotask callback
  // cannot call .focus() on a stale LWS-proxied DOM node that has already
  // been destroyed, which would throw a TypeError under the LWS proxy membrane.

  it('[UNMOUNT-01] unmounting an open modal does not throw', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const ref = React.createRef<ModalHandle>();
    const { unmount } = renderWithProvider(
      <Modal ref={ref} isOpen heading="Panel" />
    );

    act(() => {
      ref.current!.open(trigger);
    });

    // Unmount while isOpen=true — triggerRef cleanup must run without throwing
    expect(() => act(() => { unmount(); })).not.toThrow();
    document.body.removeChild(trigger);
  });

  it('[UNMOUNT-01] unmounting a closed modal does not throw', () => {
    const { unmount } = renderWithProvider(<Modal isOpen={false} heading="Panel" />);
    expect(() => act(() => { unmount(); })).not.toThrow();
  });

  // ── [FOCUS-2] No focusable child — focus falls back to dialog container ────
  // When the modal has no focusable children at microtask time (e.g. async
  // content not yet rendered), `first?.focus()` is a no-op and focus lands on
  // <body>. WCAG 2.4.3 requires that opening a modal moves focus inside the
  // dialog. The fix: if no focusable child is found, focus the dialog container
  // itself (tabIndex={-1} is already applied, making it programmatically
  // focusable).
  //
  // This test FAILS before the fix (focus is at <body>) and PASSES after.

  it('[FOCUS-2] focus falls back to the dialog container when there are no focusable children', async () => {
    await act(async () => {
      // Modal with only non-focusable content — no buttons, no inputs
      renderWithProvider(
        <Modal isOpen forced heading="Info">
          <p>No focusable children here.</p>
        </Modal>
      );
    });
    const dialog = document.querySelector('[role="dialog"]')!;
    // Focus must be inside the dialog, not at <body>.
    // Without the fix, document.activeElement === document.body.
    expect(document.activeElement).not.toBe(document.body);
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('[FOCUS-2] dialog container is programmatically focusable (tabIndex=-1)', () => {
    renderWithProvider(<Modal isOpen heading="Check tabindex" />);
    const dialog = document.querySelector('[role="dialog"]')!;
    expect(dialog).toHaveAttribute('tabindex', '-1');
  });

  // ── [SC-1.1.1] SVG icon in close button must not have role="img" ──────────
  // The close button already has an accessible name via aria-label.
  // The decorative SVG inside it must only carry aria-hidden="true".
  // Having both aria-hidden="true" AND role="img" is a contradiction —
  // role="img" implies the element conveys meaning, aria-hidden hides it.

  it('[SC-1.1.1] close button SVG does not carry role="img"', () => {
    renderWithProvider(<Modal isOpen heading="Test" />);
    const svg = document.querySelector('.usa-modal button svg');
    expect(svg).not.toHaveAttribute('role', 'img');
  });

  it('[SC-1.1.1] close button SVG carries aria-hidden="true"', () => {
    renderWithProvider(<Modal isOpen heading="Test" />);
    const svg = document.querySelector('.usa-modal button svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  // ── [STYLE-1] z-index must not be an inline style ──────────────────────────
  // Inline styles cannot be overridden by CSS. Consumers who need to layer
  // modals alongside sticky headers or toasts have no CSS hook. The fix:
  // remove the inline zIndex and set it via .usa-modal-overlay in Modal.css
  // using a CSS custom property with a sensible default.

  it('[STYLE-1] overlay has no inline z-index style', () => {
    renderWithProvider(<Modal isOpen heading="Test" />);
    const overlay = document.querySelector('.usa-modal-overlay') as HTMLElement;
    expect(overlay).not.toBeNull();
    expect(overlay.style.zIndex).toBe('');
  });

  it('[STYLE-1] overlay z-index is controlled by CSS (not overridden inline)', () => {
    renderWithProvider(<Modal isOpen heading="Test" />);
    const overlay = document.querySelector('.usa-modal-overlay') as HTMLElement;
    // After the fix the computed z-index comes from the stylesheet, not from
    // a React style prop. The element must carry no style attribute at all,
    // or at minimum no z-index entry.
    const styleAttr = overlay.getAttribute('style') ?? '';
    expect(styleAttr).not.toContain('z-index');
    expect(styleAttr).not.toContain('zIndex');
  });
});
