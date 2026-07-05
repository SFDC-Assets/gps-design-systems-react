/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { SummaryBox } from '../SummaryBox';

describe('SummaryBox', () => {
  it('renders without crashing', () => {
    render(<SummaryBox />);
    expect(document.querySelector('.usa-summary-box')).toBeInTheDocument();
  });

  it('has the usa-summary-box class', () => {
    render(<SummaryBox />);
    expect(document.querySelector('.usa-summary-box')).toBeInTheDocument();
  });

  it("renders the default heading 'Key information'", () => {
    render(<SummaryBox />);
    expect(screen.getByText('Key information')).toBeInTheDocument();
  });

  it('renders a custom heading', () => {
    render(<SummaryBox heading="Important notes" />);
    expect(screen.getByText('Important notes')).toBeInTheDocument();
  });

  it('uses role=region and aria-labelledby pointing to the heading', () => {
    render(<SummaryBox heading="Summary" headingId="summary-heading" />);
    const region = document.querySelector('[role="region"]')!;
    expect(region).toHaveAttribute('aria-labelledby', 'summary-heading');
    expect(document.getElementById('summary-heading')).toHaveTextContent(
      'Summary'
    );
  });

  it('renders children in the text area', () => {
    render(
      <SummaryBox>
        <ul>
          <li>Point one</li>
          <li>Point two</li>
        </ul>
      </SummaryBox>
    );
    expect(screen.getByText('Point one')).toBeInTheDocument();
    expect(screen.getByText('Point two')).toBeInTheDocument();
  });

  it('uses the specified headingLevel', () => {
    render(<SummaryBox heading="Notes" headingLevel="h2" />);
    expect(
      document.querySelector('h2.usa-summary-box__heading')
    ).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <SummaryBox heading="Key points" headingLevel="h3">
        <ul>
          <li>First point</li>
          <li>Second point</li>
        </ul>
      </SummaryBox>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── body prop regression (SC-4/5 defect) ────────────────────────────────
  // body renders HTML via safeHtml. If regressed, content is silently dropped
  // (no body prop existed before) or appears as raw tag text.

  it('renders body HTML string as real markup', () => {
    render(
      <SummaryBox heading="Dates" body="<ul><li>Oct 7: Deadline</li></ul>" />
    );
    expect(document.querySelector('ul')).toBeInTheDocument();
    expect(screen.getByText('Oct 7: Deadline')).toBeInTheDocument();
  });

  it('does not expose raw HTML tags as literal text when body is provided', () => {
    render(<SummaryBox heading="Info" body="<strong>Important</strong>" />);
    expect(screen.queryByText('<strong>Important</strong>')).not.toBeInTheDocument();
    expect(document.querySelector('strong')).toHaveTextContent('Important');
  });

  it('renders children when body prop is absent', () => {
    render(
      <SummaryBox heading="Notes">
        <p>Child content</p>
      </SummaryBox>
    );
    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('body prop takes precedence over children — children suppressed when body present', () => {
    render(
      <SummaryBox heading="Test" body="<p>From body</p>">
        <span>From children</span>
      </SummaryBox>
    );
    expect(screen.queryByText('From children')).not.toBeInTheDocument();
    expect(screen.getByText('From body')).toBeInTheDocument();
  });

  it('sanitizes XSS payloads in body via DOMPurify', () => {
    render(
      <SummaryBox
        heading="Safe"
        body="<script>window.__xss=1</script>Safe text"
      />
    );
    expect(document.querySelector('script')).not.toBeInTheDocument();
    expect(screen.getByText('Safe text')).toBeInTheDocument();
  });
});
