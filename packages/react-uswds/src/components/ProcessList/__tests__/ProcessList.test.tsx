/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ProcessList } from '../ProcessList';
import type { ProcessListItem } from '../ProcessList';

const ITEMS: ProcessListItem[] = [
  { heading: 'Apply online', body: 'Fill out the application form.' },
  { heading: 'Wait for review', body: 'Allow 5–10 business days.' },
  { heading: 'Receive decision' },
];

describe('ProcessList', () => {
  it('renders without crashing', () => {
    render(<ProcessList />);
    expect(document.querySelector('.usa-process-list')).toBeInTheDocument();
  });

  it('has the usa-process-list class', () => {
    render(<ProcessList items={ITEMS} />);
    expect(document.querySelector('.usa-process-list')).toBeInTheDocument();
  });

  it('renders a <ol> element', () => {
    const { container } = render(<ProcessList items={ITEMS} />);
    expect(container.firstChild?.nodeName).toBe('OL');
  });

  it('renders all step headings', () => {
    render(<ProcessList items={ITEMS} />);
    expect(screen.getByText('Apply online')).toBeInTheDocument();
    expect(screen.getByText('Wait for review')).toBeInTheDocument();
    expect(screen.getByText('Receive decision')).toBeInTheDocument();
  });

  it('renders step body text when provided', () => {
    render(<ProcessList items={ITEMS} />);
    expect(
      screen.getByText('Fill out the application form.')
    ).toBeInTheDocument();
  });

  it('does not render body paragraph when body is absent', () => {
    render(<ProcessList items={[{ heading: 'Last step' }]} />);
    const li = document.querySelector('.usa-process-list__item')!;
    expect(li.querySelector('p')).not.toBeInTheDocument();
  });

  it('renders correct number of list items', () => {
    render(<ProcessList items={ITEMS} />);
    expect(document.querySelectorAll('.usa-process-list__item')).toHaveLength(
      3
    );
  });

  it('uses the specified headingLevel', () => {
    render(<ProcessList items={ITEMS} headingLevel="h3" />);
    expect(
      document.querySelector('h3.usa-process-list__heading')
    ).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<ProcessList items={ITEMS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── HTML rendering regression (SC-3 defect pattern) ─────────────────────
  // body is rendered via dangerouslySetInnerHTML/safeHtml, not as a text node.
  // If regressed to <p>{body}</p>, HTML tags appear as literal characters.

  it('renders body HTML markup rather than exposing raw tags as text', () => {
    render(
      <ProcessList
        items={[{ heading: 'Step', body: '<strong>Bold text</strong>' }]}
      />
    );
    expect(screen.queryByText('<strong>Bold text</strong>')).not.toBeInTheDocument();
    expect(document.querySelector('strong')).toBeInTheDocument();
    expect(document.querySelector('strong')).toHaveTextContent('Bold text');
  });

  it('sanitizes XSS payloads in body via DOMPurify', () => {
    render(
      <ProcessList
        items={[{ heading: 'Step', body: '<script>window.__xss=1</script>Safe text' }]}
      />
    );
    expect(document.querySelector('script')).not.toBeInTheDocument();
    expect(screen.getByText('Safe text')).toBeInTheDocument();
  });
});
