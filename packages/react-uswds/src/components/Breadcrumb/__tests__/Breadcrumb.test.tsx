/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Breadcrumb } from '../Breadcrumb';
import type { BreadcrumbItem } from '../Breadcrumb';

const ITEMS: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Section', href: '/section' },
  { label: 'Current page' },
];

describe('Breadcrumb', () => {
  it('renders without crashing', () => {
    render(<Breadcrumb />);
    expect(document.querySelector('.usa-breadcrumb')).toBeInTheDocument();
  });

  it('has the usa-breadcrumb class', () => {
    render(<Breadcrumb items={ITEMS} />);
    expect(document.querySelector('.usa-breadcrumb')).toBeInTheDocument();
  });

  it('renders all breadcrumb labels', () => {
    render(<Breadcrumb items={ITEMS} />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Section')).toBeInTheDocument();
    expect(screen.getByText('Current page')).toBeInTheDocument();
  });

  it('renders non-current items as links', () => {
    render(<Breadcrumb items={ITEMS} />);
    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/');
  });

  it('renders the last item as a span (not a link)', () => {
    render(<Breadcrumb items={ITEMS} />);
    const last = screen.getByText('Current page');
    expect(last.tagName).toBe('SPAN');
    expect(last.closest('a')).toBeNull();
  });

  it('marks the last item with aria-current=page', () => {
    render(<Breadcrumb items={ITEMS} />);
    const lastLi = screen.getByText('Current page').closest('li');
    expect(lastLi).toHaveAttribute('aria-current', 'page');
  });

  it("uses the default ariaLabel 'Breadcrumb'", () => {
    render(<Breadcrumb items={ITEMS} />);
    expect(
      screen.getByRole('navigation', { name: 'Breadcrumb' })
    ).toBeInTheDocument();
  });

  it('applies usa-breadcrumb--wrap when wrap=true', () => {
    render(<Breadcrumb items={ITEMS} wrap />);
    expect(document.querySelector('.usa-breadcrumb--wrap')).toBeInTheDocument();
  });

  it('accepts items as a JSON string', () => {
    render(<Breadcrumb items={JSON.stringify(ITEMS)} />);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Breadcrumb items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS BRD-1: current breadcrumb <li> must have usa-current class ─────
  // Without this class the current item has no visual indicator per USWDS CSS.
  // Ref: packages/usa-breadcrumb/src/usa-breadcrumb.twig line 18

  it('[BRD-1] current breadcrumb list item has usa-current class', () => {
    render(<Breadcrumb items={ITEMS} />);
    const currentLi = screen.getByText('Current page').closest('li');
    expect(currentLi).toHaveClass('usa-current');
  });

  // ── SEC-4: href sanitization in Breadcrumb links ──────────────────────────
  it('[SEC-4] blocks javascript: href in breadcrumb item', () => {
    const items = [
      { label: 'Home', href: 'javascript:alert(1)' },
      { label: 'Current page', href: '/current' },
    ];
    render(<Breadcrumb items={items} />);
    const links = document.querySelectorAll('a');
    links.forEach((link) => {
      expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    });
  });

  it('[SEC-4] passes safe href through in breadcrumb item', () => {
    const items = [
      { label: 'Home', href: '/home' },
      { label: 'Current page', href: '/current' },
    ];
    render(<Breadcrumb items={items} />);
    const homeLink = screen.getByText('Home').closest('a');
    expect(homeLink?.getAttribute('href')).toBe('/home');
  });
});
