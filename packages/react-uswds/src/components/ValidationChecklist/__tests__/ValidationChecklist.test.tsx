/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ValidationChecklist } from '../ValidationChecklist';

const items = [
  { id: 'len', label: 'At least 8 characters', valid: true },
  { id: 'upper', label: 'One uppercase letter', valid: false },
  { id: 'special', label: 'One special character', valid: false },
];

describe('ValidationChecklist', () => {
  it('renders a list element', () => {
    render(<ValidationChecklist items={items} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('applies usa-checklist class', () => {
    render(<ValidationChecklist items={items} />);
    expect(document.querySelector('.usa-checklist')).toBeInTheDocument();
  });

  it('renders the correct number of items', () => {
    render(<ValidationChecklist items={items} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('renders item labels', () => {
    render(<ValidationChecklist items={items} />);
    expect(screen.getByText('At least 8 characters')).toBeInTheDocument();
    expect(screen.getByText('One uppercase letter')).toBeInTheDocument();
  });

  it('applies usa-checklist__item--checked for valid items', () => {
    render(<ValidationChecklist items={items} />);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems[0]).toHaveClass('usa-checklist__item--checked');
  });

  it('does not apply usa-checklist__item--checked for invalid items', () => {
    render(<ValidationChecklist items={items} />);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems[1]).not.toHaveClass('usa-checklist__item--checked');
    expect(listItems[2]).not.toHaveClass('usa-checklist__item--checked');
  });

  it('applies default aria-label', () => {
    render(<ValidationChecklist items={items} />);
    expect(screen.getByRole('list')).toHaveAttribute(
      'aria-label',
      'Requirements checklist'
    );
  });

  it('accepts a custom aria-label', () => {
    render(<ValidationChecklist items={items} ariaLabel="Password requirements" />);
    expect(screen.getByRole('list')).toHaveAttribute(
      'aria-label',
      'Password requirements'
    );
  });

  it('renders an empty list when items is empty', () => {
    render(<ValidationChecklist items={[]} />);
    expect(screen.getAllByRole('list')).toHaveLength(1);
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<ValidationChecklist items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
