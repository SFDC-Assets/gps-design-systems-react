/// <reference types="@testing-library/jest-dom" />
/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { SidePanel, type SidePanelHandle } from '../SidePanel';

describe('SidePanel', () => {
  // ── Rendering ─────────────────────────────────────────────────────────────

  it('is hidden when isOpen=false', () => {
    render(<SidePanel isOpen={false} heading="Glossary" />);
    const panel = document.querySelector('[role="dialog"]');
    expect(panel).toHaveAttribute('hidden');
  });

  // ── SPEC-1B: closed panel must be unreachable by assistive technology ─────
  // When isOpen=false the panel has is-visible absent but does NOT carry
  // the HTML hidden attribute, meaning AT (VoiceOver, NVDA) can still walk
  // into the panel content during normal page navigation.
  // The fix: always set hidden={!isOpen} on the panel element so the AT
  // accessibility tree excludes it when closed.

  it('[SPEC-1B] closed panel carries the hidden attribute so AT cannot reach it', () => {
    render(<SidePanel isOpen={false} heading="Glossary"><p>Secret content</p></SidePanel>);
    const panel = document.querySelector('[role="dialog"]')!;
    expect(panel).toHaveAttribute('hidden');
  });

  it('[SPEC-1B] open panel does NOT carry the hidden attribute', () => {
    render(<SidePanel isOpen heading="Glossary"><p>Content</p></SidePanel>);
    const panel = document.querySelector('[role="dialog"]')!;
    expect(panel).not.toHaveAttribute('hidden');
  });

  it('[SPEC-1B] closed panel heading is not reachable via getByRole without hidden:true', () => {
    render(<SidePanel isOpen={false} heading="Secret Heading" />);
    // Without hidden:true, closed headings must be absent from the AT tree
    expect(screen.queryByRole('heading', { name: 'Secret Heading' })).not.toBeInTheDocument();
  });

  it('is visible when isOpen=true', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    const panel = document.querySelector('[role="dialog"]');
    expect(panel).not.toHaveAttribute('hidden');
  });

  it('renders the heading text', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    expect(screen.getByText('Glossary')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <SidePanel isOpen heading="Glossary">
        <p>Panel body content</p>
      </SidePanel>
    );
    expect(screen.getByText('Panel body content')).toBeInTheDocument();
  });

  it('renders the footer slot', () => {
    render(
      <SidePanel isOpen footer={<button type="button">Done</button>} />
    );
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('renders no footer when not provided', () => {
    render(<SidePanel isOpen />);
    expect(document.querySelector('.usa-side-panel__footer')).not.toBeInTheDocument();
  });

  it('applies the right-side class by default', () => {
    render(<SidePanel isOpen />);
    expect(document.querySelector('.usa-side-panel--right')).toBeInTheDocument();
  });

  it('applies the left-side class when side="left"', () => {
    render(<SidePanel isOpen side="left" />);
    expect(document.querySelector('.usa-side-panel--left')).toBeInTheDocument();
  });

  it('renders a close button', () => {
    render(<SidePanel isOpen />);
    expect(
      screen.getByRole('button', { name: 'Close panel' })
    ).toBeInTheDocument();
  });

  it('uses a custom closeAriaLabel when provided', () => {
    render(<SidePanel isOpen closeAriaLabel="Dismiss glossary" />);
    expect(
      screen.getByRole('button', { name: 'Dismiss glossary' })
    ).toBeInTheDocument();
  });

  // ── ARIA ──────────────────────────────────────────────────────────────────

  it('has role="dialog"', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    expect(document.querySelector('[role="dialog"]')).toBeInTheDocument();
  });

  it('has aria-modal="true"', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    expect(document.querySelector('[role="dialog"]')).toHaveAttribute(
      'aria-modal',
      'true'
    );
  });

  it('aria-labelledby points to the heading id when heading is provided', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    const panel = document.querySelector('[role="dialog"]')!;
    const headingEl = document.querySelector('.usa-side-panel__heading')!;
    expect(panel).toHaveAttribute('aria-labelledby', headingEl.id);
  });

  it('uses aria-label when no heading is provided', () => {
    render(<SidePanel isOpen ariaLabel="Site glossary" />);
    const panel = document.querySelector('[role="dialog"]')!;
    expect(panel).toHaveAttribute('aria-label', 'Site glossary');
    expect(panel).not.toHaveAttribute('aria-labelledby');
  });

  it('falls back to "Side panel" aria-label when neither heading nor ariaLabel is set', () => {
    render(<SidePanel isOpen />);
    const panel = document.querySelector('[role="dialog"]')!;
    expect(panel).toHaveAttribute('aria-label', 'Side panel');
  });

  it('is-visible class is added when open', () => {
    render(<SidePanel isOpen />);
    expect(document.querySelector('.usa-side-panel.is-visible')).toBeInTheDocument();
  });

  it('is-visible class is absent when closed', () => {
    render(<SidePanel isOpen={false} />);
    expect(document.querySelector('.usa-side-panel.is-visible')).not.toBeInTheDocument();
  });

  // ── Dismissal ─────────────────────────────────────────────────────────────

  it('calls onClose when the close button is clicked', () => {
    const onClose = vi.fn();
    render(<SidePanel isOpen onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close panel' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape is pressed', () => {
    const onClose = vi.fn();
    render(<SidePanel isOpen onClose={onClose} />);
    fireEvent.keyDown(document.querySelector('[role="dialog"]')!, {
      key: 'Escape',
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when the backdrop overlay is clicked', () => {
    const onClose = vi.fn();
    render(<SidePanel isOpen onClose={onClose} />);
    fireEvent.click(document.querySelector('.usa-overlay')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('backdrop is visible when open', () => {
    render(<SidePanel isOpen />);
    expect(document.querySelector('.usa-overlay.is-visible')).toBeInTheDocument();
  });

  it('backdrop is not visible when closed', () => {
    render(<SidePanel isOpen={false} />);
    expect(document.querySelector('.usa-overlay.is-visible')).not.toBeInTheDocument();
  });

  // ── Focus management ─────────────────────────────────────────────────────

  it('panel has tabIndex=-1 so it is programmatically focusable', () => {
    render(<SidePanel isOpen heading="Glossary" />);
    expect(document.querySelector('[role="dialog"]')).toHaveAttribute('tabindex', '-1');
  });

  it('moves focus into the panel on open', async () => {
    await act(async () => {
      render(
        <SidePanel isOpen heading="Panel">
          <button type="button">First focusable</button>
        </SidePanel>
      );
    });
    // queueMicrotask is flushed by act(async). The close button is the first
    // focusable element in DOM order (rendered before children in the header).
    const panel = document.querySelector('[role="dialog"]')!;
    const first = panel.querySelector<HTMLElement>('button')!;
    expect(document.activeElement).toBe(first);
  });

  it('returns focus to trigger element on close', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const { rerender } = render(<SidePanel isOpen={false} heading="Panel" />);
    // Open — trigger focus is captured
    rerender(<SidePanel isOpen heading="Panel" />);
    // Close — focus should return to trigger
    rerender(<SidePanel isOpen={false} heading="Panel" />);
    expect(document.activeElement).toBe(trigger);
    document.body.removeChild(trigger);
  });

  it('does not call onClose for non-Escape non-Tab keys', () => {
    const onClose = vi.fn();
    render(<SidePanel isOpen onClose={onClose} />);
    fireEvent.keyDown(document.querySelector('[role="dialog"]')!, { key: 'Enter' });
    fireEvent.keyDown(document.querySelector('[role="dialog"]')!, { key: 'ArrowDown' });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not call onClose when panel is already closed and Escape fires on the document', () => {
    const onClose = vi.fn();
    render(<SidePanel isOpen={false} onClose={onClose} />);
    fireEvent.keyDown(document.querySelector('[role="dialog"]')!, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });

  // ── Focus trap ────────────────────────────────────────────────────────────

  it('Tab wraps focus from last to first focusable element', () => {
    render(
      <SidePanel isOpen heading="Panel">
        <button type="button">First</button>
        <button type="button">Last</button>
      </SidePanel>
    );
    const panel = document.querySelector('[role="dialog"]')!;
    // DOM order: close button (header), First, Last
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'
      )
    );
    const last = focusable[focusable.length - 1];
    last.focus();
    // Dispatch from the focused element — event.target must equal `last` for
    // the component's handleKeyDown comparison to trigger the wrap.
    fireEvent.keyDown(last, { key: 'Tab', shiftKey: false, bubbles: true });
    expect(document.activeElement).toBe(focusable[0]);
  });

  it('Shift+Tab wraps focus from first to last focusable element', () => {
    render(
      <SidePanel isOpen heading="Panel">
        <button type="button">First</button>
        <button type="button">Last</button>
      </SidePanel>
    );
    const panel = document.querySelector('[role="dialog"]')!;
    // DOM order: close button (header), First, Last
    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'
      )
    );
    const first = focusable[0];
    first.focus();
    // Dispatch from the focused element so event.target === first.
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true, bubbles: true });
    expect(document.activeElement).toBe(focusable[focusable.length - 1]);
  });

  // ── Imperative handle + LWS-safe focus management (CRIT-02) ─────────────
  // Under Lightning Web Security, document.activeElement returns a namespace-
  // scoped proxy that may not match the true trigger element. Callers must use
  // ref.open(triggerEl) before setting isOpen=true to ensure correct focus
  // restore when the panel closes.

  it('[CRIT-02] SidePanelHandle type is exported and ref.open() is callable', () => {
    const ref = createRef<SidePanelHandle>();
    render(<SidePanel ref={ref} isOpen={false} heading="Panel" />);
    expect(ref.current).not.toBeNull();
    expect(typeof ref.current!.open).toBe('function');
  });

  it('[CRIT-02] ref.open(triggerEl) records trigger and focus is returned to it on close', async () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const ref = createRef<SidePanelHandle>();
    const { rerender } = render(
      <SidePanel ref={ref} isOpen={false} heading="Panel" />
    );

    // Supply trigger before opening
    act(() => {
      ref.current!.open(trigger);
    });

    await act(async () => {
      rerender(<SidePanel ref={ref} isOpen heading="Panel" />);
    });

    // Close — focus must return to trigger
    await act(async () => {
      rerender(<SidePanel ref={ref} isOpen={false} heading="Panel" />);
    });

    expect(document.activeElement).toBe(trigger);
    document.body.removeChild(trigger);
  });

  it('[CRIT-02] focus moves into panel via queueMicrotask (async act flushes it)', async () => {
    await act(async () => {
      render(
        <SidePanel isOpen heading="Panel">
          <button type="button">Action</button>
        </SidePanel>
      );
    });
    const panel = document.querySelector('[role="dialog"]')!;
    // Focus lands on the first focusable element in the panel
    expect(panel.contains(document.activeElement)).toBe(true);
  });

  // ── Accessibility ─────────────────────────────────────────────────────────

  it('has no axe accessibility violations when open', async () => {
    const { container } = render(
      <SidePanel isOpen heading="Glossary">
        <p>Glossary content here.</p>
      </SidePanel>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── Unmount cleanup (LWS proxy membrane teardown guard) ─────────────────────
  // When the LWC bridge is abruptly destroyed by a Lightning navigation event,
  // the component unmounts while isOpen may still be true. The unmount-only
  // cleanup effect nulls triggerRef so any in-flight queueMicrotask callback
  // cannot call .focus() on a stale LWS-proxied DOM node. The try/catch on
  // triggerRef.current?.focus() in the close path swallows any proxy TypeError
  // that fires when the trigger element has already been destroyed by LWS
  // before the close effect runs.

  it('[UNMOUNT-01] unmounting an open panel does not throw', () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const ref = createRef<SidePanelHandle>();
    const { unmount } = render(
      <SidePanel ref={ref} isOpen heading="Panel" />
    );

    act(() => {
      ref.current!.open(trigger);
    });

    // Unmount while isOpen=true — triggerRef cleanup must run without throwing
    expect(() => act(() => { unmount(); })).not.toThrow();
    document.body.removeChild(trigger);
  });

  it('[UNMOUNT-01] unmounting a closed panel does not throw', () => {
    const { unmount } = render(<SidePanel isOpen={false} heading="Panel" />);
    expect(() => act(() => { unmount(); })).not.toThrow();
  });

  it('[UNMOUNT-01] focus() error on destroyed trigger is swallowed — close path does not throw', () => {
    // Simulates the LWS scenario where the trigger element is destroyed by a
    // Lightning navigation event before the close path runs. We remove the
    // trigger from the DOM before closing — the try/catch in the close effect
    // must prevent any uncaught error from reaching the test runner.
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const ref = createRef<SidePanelHandle>();
    const { rerender } = render(
      <SidePanel ref={ref} isOpen={false} heading="Panel" />
    );

    act(() => {
      ref.current!.open(trigger);
    });

    rerender(<SidePanel ref={ref} isOpen heading="Panel" />);

    // Destroy the trigger before closing — mimics LWS bridge teardown
    document.body.removeChild(trigger);

    // Close — must not throw even though trigger.focus() would fail on a
    // detached node (jsdom does not throw, but LWS proxy membranes do)
    expect(() => {
      rerender(<SidePanel ref={ref} isOpen={false} heading="Panel" />);
    }).not.toThrow();
  });

  // ── [FRAC-1A] FOCUS-2 fallback — panel container receives focus when no
  // focusable children exist.
  // This mirrors the fix already applied to Modal (commit 9f8e166) but was
  // never propagated to SidePanel. Without the fix, `first?.focus()` is a
  // no-op and focus lands on <body>. WCAG 2.4.3 requires focus to move inside
  // the dialog on open.

  it('[FRAC-1A] focus falls back to the panel container when there are no focusable children', async () => {
    await act(async () => {
      render(
        <SidePanel isOpen heading="Info">
          <p>No focusable children here.</p>
        </SidePanel>
      );
    });
    const panel = document.querySelector('[role="dialog"]')!;
    // Without the fix: document.activeElement === document.body
    expect(document.activeElement).not.toBe(document.body);
    expect(panel.contains(document.activeElement)).toBe(true);
  });

  it('[FRAC-1A] panel container is programmatically focusable (tabIndex=-1)', () => {
    render(<SidePanel isOpen heading="Check tabindex" />);
    const panel = document.querySelector('[role="dialog"]')!;
    expect(panel).toHaveAttribute('tabindex', '-1');
  });
});
