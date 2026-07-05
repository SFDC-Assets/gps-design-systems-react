/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Icon } from '../Icon';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Icon', () => {
  it('renders without crashing', () => {
    renderWithProvider(<Icon />);
    expect(document.querySelector('.usa-icon')).toBeInTheDocument();
  });

  it('has the usa-icon class', () => {
    renderWithProvider(<Icon name="close" />);
    expect(document.querySelector('.usa-icon')).toBeInTheDocument();
  });

  it('renders an <svg> element', () => {
    renderWithProvider(<Icon name="search" />);
    expect(document.querySelector('svg.usa-icon')).toBeInTheDocument();
  });

  it('sets href on the <use> element using the sprite URL and icon name', () => {
    renderWithProvider(<Icon name="star" />);
    const use = document.querySelector('use');
    expect(use?.getAttribute('href')).toBe('/test-assets/img/sprite.svg#star');
  });

  it('is aria-hidden when no title is provided', () => {
    renderWithProvider(<Icon name="check" />);
    expect(document.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('is not aria-hidden and renders a <title> when title is provided', () => {
    renderWithProvider(<Icon name="check" title="Completed" />);
    const svg = document.querySelector('svg')!;
    expect(svg).not.toHaveAttribute('aria-hidden');
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('applies size class when a valid size is provided', () => {
    renderWithProvider(<Icon name="star" size="size-5" />);
    expect(document.querySelector('.usa-icon--size-5')).toBeInTheDocument();
  });

  it('does not apply a size class for an invalid size', () => {
    renderWithProvider(<Icon name="star" size="huge" />);
    const svg = document.querySelector('svg')!;
    expect(svg.getAttribute('class')).toBe('usa-icon');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Icon name="check" title="Completed" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('[P2-9] HTML attribute passthrough', () => {
    it('passes data-testid to the root svg', () => {
      const { container } = renderWithProvider(
        <Icon name="check" data-testid="check-icon" />
      );
      expect(container.querySelector('[data-testid="check-icon"]')?.tagName).toBe('svg');
    });

    it('passes className alongside the computed usa-icon class', () => {
      const { container } = renderWithProvider(
        <Icon name="check" className="extra-class" />
      );
      const cls = container.querySelector('svg')?.getAttribute('class') ?? '';
      expect(cls).toContain('usa-icon');
      expect(cls).toContain('extra-class');
    });
  });
});
