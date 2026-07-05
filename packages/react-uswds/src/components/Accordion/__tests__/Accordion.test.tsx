/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Accordion } from '../Accordion';
import type { AccordionItem } from '../Accordion';

const ITEMS: AccordionItem[] = [
  { id: 'acc-1', title: 'First item', content: 'Content one' },
  { id: 'acc-2', title: 'Second item', content: 'Content two' },
  { id: 'acc-3', title: 'Third item', content: 'Content three' },
];

describe('Accordion', () => {
  it('renders without crashing', () => {
    render(<Accordion />);
    expect(document.querySelector('.usa-accordion')).toBeInTheDocument();
  });

  it('has the usa-accordion root class', () => {
    render(<Accordion items={ITEMS} />);
    expect(document.querySelector('.usa-accordion')).toBeInTheDocument();
  });

  it('renders all item titles', () => {
    render(<Accordion items={ITEMS} />);
    expect(screen.getByText('First item')).toBeInTheDocument();
    expect(screen.getByText('Second item')).toBeInTheDocument();
  });

  it('all panels start collapsed by default', () => {
    render(<Accordion items={ITEMS} />);
    const panels = document.querySelectorAll('.usa-accordion__content');
    panels.forEach((panel) => expect(panel).toHaveAttribute('hidden'));
  });

  it('clicking a button opens its panel', () => {
    render(<Accordion items={ITEMS} />);
    const btn = screen.getByText('First item');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('acc-1')).not.toHaveAttribute('hidden');
  });

  it('in single-select mode, opening one closes another', () => {
    render(<Accordion items={ITEMS} multiselect={false} />);
    fireEvent.click(screen.getByText('First item'));
    fireEvent.click(screen.getByText('Second item'));
    expect(document.getElementById('acc-1')).toHaveAttribute('hidden');
    expect(document.getElementById('acc-2')).not.toHaveAttribute('hidden');
  });

  it('in multiselect mode, multiple panels can be open', () => {
    render(<Accordion items={ITEMS} multiselect />);
    fireEvent.click(screen.getByText('First item'));
    fireEvent.click(screen.getByText('Second item'));
    expect(document.getElementById('acc-1')).not.toHaveAttribute('hidden');
    expect(document.getElementById('acc-2')).not.toHaveAttribute('hidden');
  });

  it('fires onUswdstoggle with { id, open: true } when opening', () => {
    const onToggle = vi.fn();
    render(<Accordion items={ITEMS} onUswdstoggle={onToggle} />);
    fireEvent.click(screen.getByText('First item'));
    expect(onToggle).toHaveBeenCalledWith({ id: 'acc-1', open: true });
  });

  it('fires onUswdstoggle with { id, open: false } when closing', () => {
    const onToggle = vi.fn();
    render(<Accordion items={ITEMS} onUswdstoggle={onToggle} />);
    const btn = screen.getByText('First item');
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenLastCalledWith({ id: 'acc-1', open: false });
  });

  it('respects item.expanded=true for initial state', () => {
    const items: AccordionItem[] = [
      { id: 'x1', title: 'Expanded', content: 'Open at start', expanded: true },
    ];
    render(<Accordion items={items} />);
    expect(document.getElementById('x1')).not.toHaveAttribute('hidden');
  });

  it('adds usa-accordion--bordered when bordered=true', () => {
    render(<Accordion items={ITEMS} bordered />);
    expect(
      document.querySelector('.usa-accordion--bordered')
    ).toBeInTheDocument();
  });

  it('accepts items as a JSON string', () => {
    render(<Accordion items={JSON.stringify(ITEMS)} />);
    expect(screen.getByText('First item')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Accordion items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS ACC-1: heading and content must be direct children of accordion ─
  // USWDS spec places <h4.usa-accordion__heading> and <div.usa-accordion__content>
  // as direct children of .usa-accordion with no intermediate wrapper <div>.
  // Ref: packages/usa-accordion/src/usa-accordion.twig lines 1-13

  it('[ACC-1] accordion heading is a direct child of .usa-accordion (no wrapper div)', () => {
    render(<Accordion items={ITEMS} />);
    const accordion = document.querySelector('.usa-accordion')!;
    const directHeadings = Array.from(accordion.children).filter((el) =>
      el.classList.contains('usa-accordion__heading')
    );
    expect(directHeadings.length).toBeGreaterThan(0);
  });

  it('[ACC-1] no anonymous wrapper <div> between .usa-accordion and .usa-accordion__heading', () => {
    render(<Accordion items={ITEMS} />);
    const accordion = document.querySelector('.usa-accordion')!;
    const firstChild = accordion.firstElementChild!;
    // First child should be the heading, not an anonymous div
    expect(firstChild.classList.contains('usa-accordion__heading')).toBe(true);
  });

  // ── Keyboard navigation (CRIT-03) ────────────────────────────────────────
  // APG Accordion pattern requires ArrowDown/Up, Home, End on header buttons.
  // WCAG 2.1.1 Keyboard.

  it('[CRIT-03] ArrowDown moves focus to the next button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[0].focus();
    fireEvent.keyDown(buttons[0], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(buttons[1]);
  });

  it('[CRIT-03] ArrowDown wraps from last to first button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[buttons.length - 1].focus();
    fireEvent.keyDown(buttons[buttons.length - 1], { key: 'ArrowDown' });
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('[CRIT-03] ArrowUp moves focus to the previous button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[2].focus();
    fireEvent.keyDown(buttons[2], { key: 'ArrowUp' });
    expect(document.activeElement).toBe(buttons[1]);
  });

  it('[CRIT-03] ArrowUp wraps from first to last button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[0].focus();
    fireEvent.keyDown(buttons[0], { key: 'ArrowUp' });
    expect(document.activeElement).toBe(buttons[buttons.length - 1]);
  });

  it('[CRIT-03] Home key moves focus to the first button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[2].focus();
    fireEvent.keyDown(buttons[2], { key: 'Home' });
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('[CRIT-03] End key moves focus to the last button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[0].focus();
    fireEvent.keyDown(buttons[0], { key: 'End' });
    expect(document.activeElement).toBe(buttons[buttons.length - 1]);
  });

  it('[CRIT-03] Home from first button stays on first button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    buttons[0].focus();
    fireEvent.keyDown(buttons[0], { key: 'Home' });
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('[CRIT-03] End from last button stays on last button', () => {
    render(<Accordion items={ITEMS} />);
    const buttons = screen.getAllByRole('button');
    const last = buttons[buttons.length - 1];
    last.focus();
    fireEvent.keyDown(last, { key: 'End' });
    expect(document.activeElement).toBe(last);
  });
});
