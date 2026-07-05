/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { IconList } from '../IconList';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';
import type { IconListItem } from '../IconList';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

const ITEMS: IconListItem[] = [
  { icon: 'check_circle', content: 'First benefit' },
  { icon: 'cancel', content: 'Second item', iconColor: 'error' },
];

describe('IconList', () => {
  it('renders without crashing', () => {
    renderWithProvider(<IconList />);
    expect(document.querySelector('.usa-icon-list')).toBeInTheDocument();
  });

  it('has the usa-icon-list class', () => {
    renderWithProvider(<IconList items={ITEMS} />);
    expect(document.querySelector('.usa-icon-list')).toBeInTheDocument();
  });

  it('renders item content text', () => {
    renderWithProvider(<IconList items={ITEMS} />);
    expect(screen.getByText('First benefit')).toBeInTheDocument();
    expect(screen.getByText('Second item')).toBeInTheDocument();
  });

  it('renders the correct number of list items', () => {
    renderWithProvider(<IconList items={ITEMS} />);
    expect(document.querySelectorAll('.usa-icon-list__item')).toHaveLength(2);
  });

  it('applies color class to list when color prop is valid', () => {
    renderWithProvider(<IconList items={ITEMS} color="success" />);
    expect(
      document.querySelector('.usa-icon-list--success')
    ).toBeInTheDocument();
  });

  it('applies size class to list when size prop is valid', () => {
    renderWithProvider(<IconList items={ITEMS} size="lg" />);
    expect(
      document.querySelector('.usa-icon-list--size-lg')
    ).toBeInTheDocument();
  });

  it('applies per-item icon color class', () => {
    renderWithProvider(<IconList items={ITEMS} />);
    const errorIcon = document.querySelector('.usa-icon-list__icon.text-error');
    expect(errorIcon).toBeInTheDocument();
  });

  it('sets href on each <use> element using the sprite URL', () => {
    renderWithProvider(<IconList items={ITEMS} />);
    const uses = document.querySelectorAll('use');
    expect(uses[0].getAttribute('href')).toBe(
      '/test-assets/img/sprite.svg#check_circle'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(<IconList items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
