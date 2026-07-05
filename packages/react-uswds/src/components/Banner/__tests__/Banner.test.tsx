/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Banner } from '../Banner';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Banner', () => {
  it('renders without crashing', () => {
    renderWithProvider(<Banner />);
    expect(document.querySelector('.usa-banner')).toBeInTheDocument();
  });

  it('has the usa-banner root class', () => {
    renderWithProvider(<Banner />);
    expect(document.querySelector('.usa-banner')).toBeInTheDocument();
  });

  it('defaults to gov content — shows .gov header text', () => {
    renderWithProvider(<Banner />);
    expect(
      screen.getByText('A website of the United States government')
    ).toBeInTheDocument();
  });

  it('renders mil content when type=mil', () => {
    renderWithProvider(<Banner type="mil" />);
    expect(screen.getByText('Official websites use .mil')).toBeInTheDocument();
  });

  it('renders gov-es (Spanish) content when type=gov-es', () => {
    renderWithProvider(<Banner type="gov-es" />);
    expect(
      screen.getByText('Un sitio del Gobierno de Estados Unidos')
    ).toBeInTheDocument();
  });

  it('toggle button starts with aria-expanded=false and panel hidden', () => {
    renderWithProvider(<Banner />);
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    const panel = document.querySelector('.usa-banner__content');
    expect(panel).toHaveAttribute('hidden');
  });

  it('clicking toggle opens the panel and sets aria-expanded=true', () => {
    renderWithProvider(<Banner />);
    const btn = screen.getByRole('button');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    const panel = document.querySelector('.usa-banner__content');
    expect(panel).not.toHaveAttribute('hidden');
  });

  it('fires onUswdstoggle with { open: true } on first click', () => {
    const onToggle = vi.fn();
    renderWithProvider(<Banner onUswdstoggle={onToggle} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onToggle).toHaveBeenCalledWith({ open: true });
  });

  it('fires onUswdstoggle with { open: false } on second click', () => {
    const onToggle = vi.fn();
    renderWithProvider(<Banner onUswdstoggle={onToggle} />);
    const btn = screen.getByRole('button');
    fireEvent.click(btn);
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenLastCalledWith({ open: false });
  });

  it('renders children inside the content panel', () => {
    renderWithProvider(
      <Banner>
        <p>Custom child content</p>
      </Banner>
    );
    // Panel is hidden by default; find via DOM query
    expect(screen.getByText('Custom child content')).toBeInTheDocument();
  });

  it('overrides default ariaLabel when ariaLabel prop is set', () => {
    renderWithProvider(<Banner ariaLabel="Custom label" />);
    expect(
      document.querySelector('section[aria-label="Custom label"]')
    ).toBeInTheDocument();
  });

  it('gov-es defaults to non-official header text', () => {
    renderWithProvider(<Banner type="gov-es" />);
    expect(
      screen.getByText('Un sitio del Gobierno de Estados Unidos')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/sitio oficial/i)
    ).not.toBeInTheDocument();
  });

  it('mil defaults to non-official header text', () => {
    renderWithProvider(<Banner type="mil" />);
    const headerText = document.querySelector('.usa-banner__header-text');
    expect(headerText?.textContent).toBe('A website of the United States government');
    expect(headerText?.textContent).not.toMatch(/An official website/i);
  });

  it('mil-es defaults to non-official header text', () => {
    renderWithProvider(<Banner type="mil-es" />);
    expect(
      screen.getByText('Un sitio del Gobierno de Estados Unidos')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/sitio oficial/i)
    ).not.toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(<Banner type="gov" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
