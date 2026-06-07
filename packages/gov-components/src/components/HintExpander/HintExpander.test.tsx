/**
 * HintExpander — Test Suite
 * [USWDS] usa-hint-expander, usa-hint-expander__trigger, usa-hint-expander__content
 * [A11Y]  aria-expanded + aria-controls; content uses HTML hidden attribute;
 *         chevron aria-hidden; keyboard Enter/Space
 * [LWS]   No inline handlers; type="button" prevents form submit
 * Spec: docs/component-requirements/hint-expander.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { HintExpander } from './HintExpander';

describe('HintExpander — USWDS structure', () => {
  test('root has usa-hint-expander class', () => {
    const { container } = render(<HintExpander><p>Help text here</p></HintExpander>);
    assertUSWDSClass(container, 'usa-hint-expander');
  });
  test('trigger has usa-hint-expander__trigger class', () => {
    const { container } = render(<HintExpander><p>Help text</p></HintExpander>);
    assertUSWDSClass(container, 'usa-hint-expander__trigger');
  });
  test('content panel has usa-hint-expander__content class', () => {
    const { container } = render(<HintExpander defaultOpen><p>Help text</p></HintExpander>);
    assertUSWDSClass(container, 'usa-hint-expander__content');
  });
});

describe('HintExpander — Rendering', () => {
  test('default trigger text "Help with this question"', () => {
    render(<HintExpander><p>Hint</p></HintExpander>);
    expect(screen.getByRole('button', { name: /help with this question/i })).toBeInTheDocument();
  });
  test('custom trigger text via trigger prop', () => {
    render(<HintExpander trigger="What is an EIN?"><p>Hint</p></HintExpander>);
    expect(screen.getByRole('button', { name: /what is an ein/i })).toBeInTheDocument();
  });
  test('content hidden by default (not defaultOpen)', () => {
    const { container } = render(<HintExpander><p>Hidden hint</p></HintExpander>);
    const content = container.querySelector('.usa-hint-expander__content');
    expect(content).toHaveAttribute('hidden');
  });
  test('defaultOpen=true: content visible on mount', () => {
    const { container } = render(<HintExpander defaultOpen><p>Visible hint</p></HintExpander>);
    const content = container.querySelector('.usa-hint-expander__content');
    expect(content).not.toHaveAttribute('hidden');
  });
});

describe('HintExpander — Interactions', () => {
  test('click expands content', async () => {
    const user = userEvent.setup();
    const { container } = render(<HintExpander><p>Help text</p></HintExpander>);
    await user.click(screen.getByRole('button'));
    expect(container.querySelector('.usa-hint-expander__content')).not.toHaveAttribute('hidden');
  });
  test('click again collapses content', async () => {
    const user = userEvent.setup();
    const { container } = render(<HintExpander><p>Help text</p></HintExpander>);
    await user.click(screen.getByRole('button'));
    await user.click(screen.getByRole('button'));
    expect(container.querySelector('.usa-hint-expander__content')).toHaveAttribute('hidden');
  });
  test('trigger has type="button" to prevent form submission', () => {
    render(<HintExpander><p>Help</p></HintExpander>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
  test('Enter key toggles expansion', async () => {
    const user = userEvent.setup();
    const { container } = render(<HintExpander><p>Help</p></HintExpander>);
    screen.getByRole('button').focus();
    await user.keyboard('{Enter}');
    expect(container.querySelector('.usa-hint-expander__content')).not.toHaveAttribute('hidden');
  });
  test('Space key toggles expansion', async () => {
    const user = userEvent.setup();
    const { container } = render(<HintExpander><p>Help</p></HintExpander>);
    screen.getByRole('button').focus();
    await user.keyboard(' ');
    expect(container.querySelector('.usa-hint-expander__content')).not.toHaveAttribute('hidden');
  });
});

describe('HintExpander — Accessibility', () => {
  test('trigger has aria-expanded="false" when collapsed', () => {
    render(<HintExpander><p>Help</p></HintExpander>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });
  test('trigger has aria-expanded="true" when expanded', async () => {
    const user = userEvent.setup();
    render(<HintExpander><p>Help</p></HintExpander>);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });
  test('trigger aria-controls matches content panel id', () => {
    const { container } = render(<HintExpander><p>Help</p></HintExpander>);
    const btn = container.querySelector('button');
    const panelId = btn?.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(container.querySelector(`#${panelId}`)).not.toBeNull();
  });
  test('chevron icon has aria-hidden="true"', () => {
    const { container } = render(<HintExpander><p>Help</p></HintExpander>);
    const icon = container.querySelector('.usa-icon, svg');
    if (icon) expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
  test('focus stays on trigger button after click (does not move to panel)', async () => {
    const user = userEvent.setup();
    render(<HintExpander><p>Help</p></HintExpander>);
    const btn = screen.getByRole('button');
    await user.click(btn);
    expect(document.activeElement).toBe(btn);
  });
  test('axe: zero violations (collapsed)', async () => {
    const { container } = render(<HintExpander><p>Help text here</p></HintExpander>);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (expanded)', async () => {
    const { container } = render(<HintExpander defaultOpen><p>Help text here</p></HintExpander>);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('HintExpander — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<HintExpander><p>Help</p></HintExpander>);
    assertNoInlineEventHandlers(container);
  });
});
