/**
 * BackLink — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-back-link root class
 *   [A11Y]   Chevron icon aria-hidden; correct element semantics (a vs button);
 *            keyboard activation; axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/back-link.md
 *
 * HOW TO IMPLEMENT: Create BackLink.tsx in this directory. The component renders a left-chevron
 * icon followed by link text. With `href`, it renders as <a>. Without href and history.length > 1,
 * it renders as <button type="button"> that calls window.history.back(). Without href and
 * history.length <= 1, it renders null. The `onClick` callback fires before navigation;
 * e.preventDefault() in onClick cancels navigation/history.back().
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { BackLink } from './BackLink';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('BackLink — USWDS class names', () => {
  test('root element has usa-back-link class when rendered as <a>', () => {
    const { container } = render(<BackLink href="/search" />);
    assertRootClass(container, 'usa-back-link');
  });

  test('root element has usa-back-link class when rendered as <button>', () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    const { container } = render(<BackLink />);
    assertRootClass(container, 'usa-back-link');
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('BackLink — Rendering', () => {
  test('with href: renders as <a> with correct href', () => {
    render(<BackLink href="/search-results">Back to results</BackLink>);
    const link = screen.getByRole('link', { name: /back to results/i });
    expect(link.tagName.toLowerCase()).toBe('a');
    expect(link).toHaveAttribute('href', '/search-results');
  });

  test('with href: displays children text', () => {
    render(<BackLink href="/search">Back to search</BackLink>);
    expect(screen.getByText('Back to search')).toBeInTheDocument();
  });

  test('without href + history.length > 1: renders as <button type="button">', () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    render(<BackLink />);
    const btn = screen.getByRole('button');
    expect(btn.tagName.toLowerCase()).toBe('button');
    expect(btn).toHaveAttribute('type', 'button');
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });

  test('without href + history.length <= 1: renders null', () => {
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
    const { container } = render(<BackLink />);
    expect(container.firstElementChild).toBeNull();
  });

  test('default text is "Back" when children not provided', () => {
    render(<BackLink href="/prev" />);
    expect(screen.getByText('Back')).toBeInTheDocument();
  });

  test('custom children text is displayed', () => {
    render(<BackLink href="/grants">Back to grants list</BackLink>);
    expect(screen.getByText('Back to grants list')).toBeInTheDocument();
  });

  test('chevron icon is rendered', () => {
    const { container } = render(<BackLink href="/prev" />);
    // The icon should exist as some element (svg, span, etc.)
    const iconEl = container.querySelector('[aria-hidden="true"]');
    expect(iconEl).not.toBeNull();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('BackLink — Interactions', () => {
  test('button click calls window.history.back()', async () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    const historyBackSpy = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<BackLink />);
    await user.click(screen.getByRole('button'));
    expect(historyBackSpy).toHaveBeenCalledTimes(1);
    historyBackSpy.mockRestore();
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });

  test('onClick fires before navigation on <a>', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<BackLink href="/prev" onClick={onClick}>Back</BackLink>);
    await user.click(screen.getByRole('link'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('onClick fires before history.back() on <button>', async () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    const historyBackSpy = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<BackLink onClick={onClick} />);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(historyBackSpy).toHaveBeenCalledTimes(1);
    historyBackSpy.mockRestore();
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });

  test('calling e.preventDefault() in onClick cancels navigation', async () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    const historyBackSpy = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const user = userEvent.setup();
    const onClick = vi.fn((e: React.MouseEvent) => e.preventDefault());
    render(<BackLink onClick={onClick} />);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(historyBackSpy).not.toHaveBeenCalled();
    historyBackSpy.mockRestore();
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });

  test('keyboard: Enter on <a> link activates it', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<BackLink href="/prev" onClick={onClick}>Back</BackLink>);
    const link = screen.getByRole('link');
    link.focus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalled();
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('BackLink — Accessibility', () => {
  test('chevron icon has aria-hidden="true"', () => {
    const { container } = render(<BackLink href="/prev" />);
    const hiddenEls = container.querySelectorAll('[aria-hidden="true"]');
    expect(hiddenEls.length).toBeGreaterThanOrEqual(1);
  });

  test('<button> has type="button" (no accidental form submission)', () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    render(<BackLink />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });

  test('axe: zero violations for <a> variant', async () => {
    const { container } = render(<BackLink href="/prev">Back to previous</BackLink>);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations for <button> variant', async () => {
    Object.defineProperty(window.history, 'length', { value: 5, writable: true });
    const { container } = render(<BackLink>Back</BackLink>);
    expect(await axe(container)).toHaveNoViolations();
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('BackLink — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<BackLink href="/prev" />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<BackLink href="/prev" />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('BackLink — Edge cases', () => {
  test('renders null when no history and no href — no empty element', () => {
    Object.defineProperty(window.history, 'length', { value: 1, writable: true });
    const { container } = render(<BackLink />);
    expect(container.innerHTML).toBe('');
  });

  test('ReactNode children are rendered after icon', () => {
    render(
      <BackLink href="/prev">
        <span data-testid="custom-child">Custom Back</span>
      </BackLink>
    );
    expect(screen.getByTestId('custom-child')).toBeInTheDocument();
  });

  test('className prop is applied to root element', () => {
    const { container } = render(<BackLink href="/prev" className="my-class" />);
    expect(container.firstElementChild).toHaveClass('my-class');
  });
});
