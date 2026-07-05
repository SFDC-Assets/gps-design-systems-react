/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Sidenav } from '../Sidenav';
import type { SidenavItemInput } from '../Sidenav';

const ITEMS: SidenavItemInput[] = [
  { label: 'Overview', href: '/overview' },
  {
    label: 'Section',
    href: '/section',
    current: true,
    subnav: [
      { label: 'Sub-page A', href: '/section/a' },
      { label: 'Sub-page B', href: '/section/b' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

describe('Sidenav', () => {
  it('renders without crashing', () => {
    render(<Sidenav />);
    expect(document.querySelector('.usa-sidenav')).toBeInTheDocument();
  });

  it('has the usa-sidenav class', () => {
    render(<Sidenav items={ITEMS} />);
    expect(document.querySelector('.usa-sidenav')).toBeInTheDocument();
  });

  it('renders top-level nav links', () => {
    render(<Sidenav items={ITEMS} />);
    expect(screen.getByText('Overview')).toBeInTheDocument();
    expect(screen.getByText('Section')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('links point to the correct hrefs', () => {
    render(<Sidenav items={ITEMS} />);
    expect(screen.getByText('Overview').closest('a')).toHaveAttribute(
      'href',
      '/overview'
    );
  });

  it('marks the current item with usa-current class', () => {
    render(<Sidenav items={ITEMS} />);
    const currentLink = screen.getByText('Section').closest('a');
    expect(currentLink).toHaveClass('usa-current');
  });

  it('marks the current item with aria-current=page', () => {
    render(<Sidenav items={ITEMS} />);
    expect(screen.getByText('Section').closest('a')).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('renders subnav items', () => {
    render(<Sidenav items={ITEMS} />);
    expect(screen.getByText('Sub-page A')).toBeInTheDocument();
    expect(screen.getByText('Sub-page B')).toBeInTheDocument();
  });

  it('renders sublist with usa-sidenav__sublist class', () => {
    render(<Sidenav items={ITEMS} />);
    expect(document.querySelector('.usa-sidenav__sublist')).toBeInTheDocument();
  });

  it('uses a custom ariaLabel on the nav landmark', () => {
    render(<Sidenav ariaLabel="Section navigation" items={ITEMS} />);
    expect(
      screen.getByRole('navigation', { name: 'Section navigation' })
    ).toBeInTheDocument();
  });

  it('accepts items as a JSON string', () => {
    render(<Sidenav items={JSON.stringify(ITEMS)} />);
    expect(screen.getByText('Overview')).toBeInTheDocument();
  });

  it('clicking a non-current item makes it current and removes current from the previous item', () => {
    render(<Sidenav items={ITEMS} />);
    const overviewLink = screen.getByText('Overview').closest('a')!;
    const sectionLink = screen.getByText('Section').closest('a')!;
    expect(sectionLink).toHaveClass('usa-current');
    expect(overviewLink).not.toHaveClass('usa-current');
    fireEvent.click(overviewLink);
    expect(overviewLink).toHaveClass('usa-current');
    expect(sectionLink).not.toHaveClass('usa-current');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Sidenav items={ITEMS} ariaLabel="Section navigation" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SEC-4: href sanitization in Sidenav links ─────────────────────────────
  it('[SEC-4] blocks javascript: href in sidenav item', () => {
    render(<Sidenav items={[{ label: 'Home', href: 'javascript:alert(1)' }]} />);
    const link = document.querySelector('.usa-sidenav a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4] passes safe href through in sidenav item', () => {
    render(<Sidenav items={[{ label: 'Overview', href: '/section/overview' }]} />);
    const link = document.querySelector('.usa-sidenav a');
    expect(link?.getAttribute('href')).toBe('/section/overview');
  });
});
