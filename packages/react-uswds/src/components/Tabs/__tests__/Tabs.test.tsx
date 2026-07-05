/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tabs, type TabItem } from '../Tabs';

const defaultItems: TabItem[] = [
  { id: 'tab1', label: 'First', content: <p>Content 1</p> },
  { id: 'tab2', label: 'Second', content: <p>Content 2</p> },
  { id: 'tab3', label: 'Third', content: <p>Content 3</p> },
];

const itemsWithDisabled: TabItem[] = [
  { id: 'tab1', label: 'First', content: <p>Content 1</p> },
  { id: 'tab2', label: 'Second', content: <p>Content 2</p>, disabled: true },
  { id: 'tab3', label: 'Third', content: <p>Content 3</p> },
];

describe('Tabs', () => {
  it('renders all tabs with correct ARIA attributes', () => {
    render(<Tabs items={defaultItems} ariaLabel="Test tabs" />);

    const tablist = screen.getByRole('tablist');
    expect(tablist).toHaveAttribute('aria-label', 'Test tabs');

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);

    // First tab
    expect(tabs[0]).toHaveAttribute('id', 'tab1-tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-controls', 'tab1-panel');

    // Second tab
    expect(tabs[1]).toHaveAttribute('id', 'tab2-tab');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[1]).toHaveAttribute('aria-controls', 'tab2-panel');

    // Third tab
    expect(tabs[2]).toHaveAttribute('id', 'tab3-tab');
    expect(tabs[2]).toHaveAttribute('aria-selected', 'false');
    expect(tabs[2]).toHaveAttribute('aria-controls', 'tab3-panel');

    // Panels
    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels[0]).toHaveAttribute('id', 'tab1-panel');
    expect(panels[0]).toHaveAttribute('aria-labelledby', 'tab1-tab');
    expect(panels[0]).toHaveAttribute('tabindex', '0');

    expect(panels[1]).toHaveAttribute('id', 'tab2-panel');
    expect(panels[1]).toHaveAttribute('aria-labelledby', 'tab2-tab');
  });

  it('first tab active by default; its panel visible, others hidden', () => {
    render(<Tabs items={defaultItems} />);

    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels[0]).not.toHaveAttribute('hidden');
    expect(panels[1]).toHaveAttribute('hidden');
    expect(panels[2]).toHaveAttribute('hidden');
  });

  it('clicking a tab makes it active and shows its panel', async () => {
    const user = userEvent.setup();
    render(<Tabs items={defaultItems} />);

    const tabs = screen.getAllByRole('tab');
    await user.click(tabs[1]);

    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');

    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels[0]).toHaveAttribute('hidden');
    expect(panels[1]).not.toHaveAttribute('hidden');
    expect(panels[2]).toHaveAttribute('hidden');
  });

  it('ArrowRight moves to next tab and activates it', () => {
    render(<Tabs items={defaultItems} />);

    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();

    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });

    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
  });

  it('ArrowLeft moves to previous tab and activates it', () => {
    render(<Tabs items={defaultItems} defaultActiveTab="tab2" />);

    const tabs = screen.getAllByRole('tab');
    tabs[1].focus();

    fireEvent.keyDown(tabs[1], { key: 'ArrowLeft' });

    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('Home key moves to first tab', () => {
    render(<Tabs items={defaultItems} defaultActiveTab="tab3" />);

    const tabs = screen.getAllByRole('tab');
    tabs[2].focus();

    fireEvent.keyDown(tabs[2], { key: 'Home' });

    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('End key moves to last tab', () => {
    render(<Tabs items={defaultItems} />);

    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();

    fireEvent.keyDown(tabs[0], { key: 'End' });

    expect(tabs[2]).toHaveFocus();
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
  });

  it('keyboard wraps: ArrowRight on last tab goes to first', () => {
    render(<Tabs items={defaultItems} defaultActiveTab="tab3" />);

    const tabs = screen.getAllByRole('tab');
    tabs[2].focus();

    fireEvent.keyDown(tabs[2], { key: 'ArrowRight' });

    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('controlled mode: activeTab prop controls active tab', () => {
    const { rerender } = render(
      <Tabs items={defaultItems} activeTab="tab2" />
    );

    const tabs = screen.getAllByRole('tab');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

    const panels = screen.getAllByRole('tabpanel', { hidden: true });
    expect(panels[1]).not.toHaveAttribute('hidden');

    // Rerender with different activeTab
    rerender(<Tabs items={defaultItems} activeTab="tab3" />);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(panels[2]).not.toHaveAttribute('hidden');
  });

  it('onChange fires with tab id when tab changes', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<Tabs items={defaultItems} onChange={handleChange} />);

    const tabs = screen.getAllByRole('tab');
    await user.click(tabs[1]);

    expect(handleChange).toHaveBeenCalledWith('tab2');
  });

  it('disabled tab is skipped in keyboard navigation', () => {
    render(<Tabs items={itemsWithDisabled} />);

    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();

    // ArrowRight should skip disabled tab2 and go to tab3
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });

    expect(tabs[2]).toHaveFocus();
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
  });
});
