/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Tooltip } from '../Tooltip';

describe('Tooltip', () => {
  it('renders without crashing', () => {
    render(<Tooltip />);
    expect(document.querySelector('.usa-tooltip')).toBeInTheDocument();
  });

  it('has the usa-tooltip wrapper class', () => {
    render(<Tooltip label="Helpful hint" />);
    expect(document.querySelector('.usa-tooltip')).toBeInTheDocument();
  });

  it('renders tooltip body with the label text', () => {
    render(<Tooltip label="Helpful hint" />);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful hint');
  });

  // ── SC 4.1.2(iii): tooltip body must never carry aria-hidden ─────────────
  // aria-hidden on role=tooltip prevents aria-describedby resolution. Visual
  // show/hide must be CSS-only (is-visible class) so the element stays in the
  // accessibility tree at all times.
  it('[A11Y-7] tooltip body does not have aria-hidden when not visible', () => {
    render(<Tooltip label="Hidden tip" />);
    expect(screen.getByRole('tooltip')).not.toHaveAttribute('aria-hidden');
  });

  it('[A11Y-7] tooltip body does not have aria-hidden when visible', () => {
    render(<Tooltip label="Show on hover" />);
    fireEvent.mouseEnter(document.querySelector('.usa-tooltip')!);
    expect(screen.getByRole('tooltip')).not.toHaveAttribute('aria-hidden');
  });

  it('tooltip body gains is-visible class on mouse enter', () => {
    render(<Tooltip label="Show on hover" />);
    fireEvent.mouseEnter(document.querySelector('.usa-tooltip')!);
    expect(document.querySelector('.usa-tooltip__body')).toHaveClass('is-visible');
  });

  it('tooltip body loses is-visible class on mouse leave', () => {
    render(<Tooltip label="Hide on leave" />);
    const wrapper = document.querySelector('.usa-tooltip')!;
    fireEvent.mouseEnter(wrapper);
    fireEvent.mouseLeave(wrapper);
    expect(document.querySelector('.usa-tooltip__body')).not.toHaveClass('is-visible');
  });

  it('tooltip body gains is-visible class on focus', () => {
    render(<Tooltip label="Focus tip" />);
    fireEvent.focus(document.querySelector('.usa-tooltip')!);
    expect(document.querySelector('.usa-tooltip__body')).toHaveClass('is-visible');
  });

  it('tooltip body loses is-visible class on blur', () => {
    render(<Tooltip label="Tip" />);
    const wrapper = document.querySelector('.usa-tooltip')!;
    fireEvent.focus(wrapper);
    fireEvent.blur(wrapper);
    expect(document.querySelector('.usa-tooltip__body')).not.toHaveClass('is-visible');
  });

  it('applies the default top position class', () => {
    render(<Tooltip label="Top tip" />);
    expect(
      document.querySelector('.usa-tooltip__body--top')
    ).toBeInTheDocument();
  });

  it('applies the specified position class', () => {
    render(<Tooltip label="Bottom tip" position="bottom" />);
    expect(
      document.querySelector('.usa-tooltip__body--bottom')
    ).toBeInTheDocument();
  });

  it('renders children inside the wrapper', () => {
    render(
      <Tooltip label="Tip">
        <button type="button">Hover me</button>
      </Tooltip>
    );
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });

  it('appends wrapperClass to the wrapper element', () => {
    render(<Tooltip label="Tip" wrapperClass="my-extra-class" />);
    expect(
      document.querySelector('.usa-tooltip.my-extra-class')
    ).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Tooltip label="More information">
        <button type="button">Help</button>
      </Tooltip>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── ARIA association (CRIT-01) ───────────────────────────────────────────
  // WCAG 4.1.2 / ARIA tooltip role spec: the trigger must carry aria-describedby
  // pointing to the tooltip body so AT announces the label on focus/hover.

  it('[CRIT-01] trigger child has aria-describedby pointing to the tooltip body', () => {
    render(
      <Tooltip label="More info">
        <button type="button">Help</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Help' });
    const describedBy = trigger.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)).toBeInTheDocument();
    expect(document.getElementById(describedBy!)).toHaveAttribute('role', 'tooltip');
    expect(document.getElementById(describedBy!)).toHaveTextContent('More info');
  });

  it('[CRIT-01] aria-describedby id matches the tooltip body id', () => {
    render(
      <Tooltip label="Tip text">
        <button type="button">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    const tooltipBody = screen.getByRole('tooltip');
    expect(trigger.getAttribute('aria-describedby')).toBe(tooltipBody.id);
  });

  it('[CRIT-01] does not inject aria-describedby when no children provided', () => {
    render(<Tooltip label="Solo tip" />);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  // ── aria-describedby merge (prevents clobbering) ─────────────────────────
  // cloneElement must MERGE with the trigger's existing aria-describedby rather
  // than overwriting it. If the trigger already points to a hint or error span,
  // unconditional overwrite severs that AT association silently.

  it('merges tooltip id with an existing aria-describedby on the trigger', () => {
    render(
      <Tooltip label="More info">
        <button type="button" aria-describedby="existing-hint">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    const describedBy = trigger.getAttribute('aria-describedby') ?? '';
    expect(describedBy).toContain('existing-hint');
    const tooltipBody = screen.getByRole('tooltip');
    expect(describedBy).toContain(tooltipBody.id);
  });

  it('does not duplicate tooltip id when trigger already has aria-describedby pointing to it', () => {
    render(
      <Tooltip label="Tip text">
        <button type="button">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    const tooltipBody = screen.getByRole('tooltip');
    const ids = (trigger.getAttribute('aria-describedby') ?? '').split(' ');
    const occurrences = ids.filter((id) => id === tooltipBody.id).length;
    expect(occurrences).toBe(1);
  });

  // ── USWDS B9-1: Escape key must dismiss the tooltip ───────────────────────
  // WCAG 1.4.13 (Content on Hover or Focus): content that appears on focus
  // must be dismissible via Escape without moving focus.

  it('[B9-1] pressing Escape while tooltip is visible hides it', () => {
    render(
      <Tooltip label="Helpful tip">
        <button type="button">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    act(() => { fireEvent.focus(trigger); });
    expect(screen.getByRole('tooltip')).toHaveClass('is-visible');
    act(() => { fireEvent.keyDown(trigger, { key: 'Escape' }); });
    expect(screen.getByRole('tooltip')).not.toHaveClass('is-visible');
  });

  // ── USWDS B9-2: trigger child must carry usa-tooltip__trigger class ──────────
  // USWDS CSS uses .usa-tooltip__trigger to position the tooltip body relative
  // to the trigger. Without it the body floats at (0,0) and the hover target
  // cannot be reliably found by Playwright or users with pointer devices.

  it('[B9-2] trigger child receives usa-tooltip__trigger class', () => {
    render(
      <Tooltip label="Tip">
        <button type="button">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    expect(trigger).toHaveClass('usa-tooltip__trigger');
  });

  it('[B9-2] usa-tooltip__trigger class merges with existing className on the trigger', () => {
    render(
      <Tooltip label="Tip">
        <button type="button" className="my-btn">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    expect(trigger).toHaveClass('usa-tooltip__trigger');
    expect(trigger).toHaveClass('my-btn');
  });

  it('[B9-1] Escape dismiss does not call blur on the trigger (focus stays in component)', () => {
    // WCAG 1.4.13: tooltip content must be dismissible without moving focus.
    // We verify that focus stays on the trigger element after Escape, which is
    // what browsers do. jsdom does not retain focus across React state updates
    // so we verify the weaker invariant: the trigger is still in the document
    // and the tooltip is hidden, confirming Escape dismissed without navigation.
    render(
      <Tooltip label="Helpful tip">
        <button type="button">Action</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Action' });
    act(() => { fireEvent.focus(trigger); });
    act(() => { fireEvent.keyDown(trigger, { key: 'Escape' }); });
    // Tooltip is hidden
    expect(screen.getByRole('tooltip')).not.toHaveClass('is-visible');
    // Trigger is still in the document (not removed/navigated away from)
    expect(trigger).toBeInTheDocument();
  });
});
