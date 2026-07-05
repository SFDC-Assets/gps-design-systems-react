/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Collection } from '../Collection';
import type { CollectionItem } from '../Collection';

const ITEMS: CollectionItem[] = [
  {
    title: 'Article one',
    href: '/article-1',
    description: 'Summary of article one',
    author: 'Jane Doe',
    dateStr: 'Jan 1, 2026',
    date: '2026-01-01',
  },
  {
    title: 'Article two',
    href: '/article-2',
    tags: [{ label: 'Policy' }, { label: 'New', isNew: true }],
  },
];

describe('Collection', () => {
  it('renders without crashing', () => {
    render(<Collection />);
    expect(document.querySelector('.usa-collection')).toBeInTheDocument();
  });

  it('has the usa-collection class', () => {
    render(<Collection items={ITEMS} />);
    expect(document.querySelector('.usa-collection')).toBeInTheDocument();
  });

  it('renders item titles as links', () => {
    render(<Collection items={ITEMS} />);
    const link = screen.getByText('Article one').closest('a');
    expect(link).toHaveAttribute('href', '/article-1');
  });

  it('renders item description', () => {
    render(<Collection items={ITEMS} />);
    expect(screen.getByText('Summary of article one')).toBeInTheDocument();
  });

  it('renders author metadata', () => {
    render(<Collection items={ITEMS} />);
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
  });

  it('renders date string', () => {
    render(<Collection items={ITEMS} />);
    expect(screen.getByText('Jan 1, 2026')).toBeInTheDocument();
  });

  it('renders tags', () => {
    render(<Collection items={ITEMS} />);
    expect(screen.getByText('Policy')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies usa-tag--new to new tags', () => {
    render(<Collection items={ITEMS} />);
    const newTag = screen.getByText('New').closest('li');
    expect(newTag).toHaveClass('usa-tag--new');
  });

  it('renders item image when imgSrc is provided', () => {
    const items: CollectionItem[] = [
      { title: 'With image', imgSrc: '/img/thumb.jpg', imgAlt: 'Thumbnail' },
    ];
    render(<Collection items={items} />);
    const img = document.querySelector(
      '.usa-collection__img'
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain('/img/thumb.jpg');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Collection items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── Duplicate key regression ───────────────────────────────────────────────
  // When all items share href='#' (common in showcase/placeholder data), the
  // key {item.href ?? item.title} resolves to '#' for every item — React emits
  // a duplicate-key warning and may omit or duplicate children.
  // The key must remain unique regardless of href value.

  it('[KEY-1] does not emit a duplicate-key warning when multiple items share href="#"', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const sharedHrefItems: CollectionItem[] = [
      { title: 'Article A', href: '#', description: 'First' },
      { title: 'Article B', href: '#', description: 'Second' },
      { title: 'Article C', href: '#', description: 'Third' },
    ];
    render(<Collection items={sharedHrefItems} />);
    const duplicateKeyWarning = spy.mock.calls.some(
      (args) =>
        typeof args[0] === 'string' &&
        args[0].includes('same key') &&
        args[0].includes('unique')
    );
    spy.mockRestore();
    expect(duplicateKeyWarning).toBe(false);
  });

  it('[KEY-1] renders all items when multiple share href="#"', () => {
    const sharedHrefItems: CollectionItem[] = [
      { title: 'Article A', href: '#' },
      { title: 'Article B', href: '#' },
      { title: 'Article C', href: '#' },
    ];
    render(<Collection items={sharedHrefItems} />);
    expect(screen.getByText('Article A')).toBeInTheDocument();
    expect(screen.getByText('Article B')).toBeInTheDocument();
    expect(screen.getByText('Article C')).toBeInTheDocument();
  });

  // ── SEC-4: href sanitization in Collection item links ────────────────────
  it('[SEC-4] blocks javascript: href in collection item link', () => {
    render(<Collection items={[{ title: 'Article', href: 'javascript:alert(1)' }]} />);
    const link = document.querySelector('a.usa-link');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4] passes safe href through in collection item link', () => {
    render(<Collection items={[{ title: 'Article', href: '/news/article-1' }]} />);
    const link = document.querySelector('a.usa-link');
    expect(link?.getAttribute('href')).toBe('/news/article-1');
  });

  it('[KEY-1] does not emit duplicate-key warning when items have no href', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const noHrefItems: CollectionItem[] = [
      { title: 'Item One' },
      { title: 'Item Two' },
    ];
    render(<Collection items={noHrefItems} />);
    const duplicateKeyWarning = spy.mock.calls.some(
      (args) =>
        typeof args[0] === 'string' && args[0].includes('same key')
    );
    spy.mockRestore();
    expect(duplicateKeyWarning).toBe(false);
  });
});
