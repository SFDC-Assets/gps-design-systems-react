/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ProseBlock } from '../ProseBlock';

describe('ProseBlock', () => {
  it('renders without crashing', () => {
    render(<ProseBlock />);
    expect(document.querySelector('.usa-prose')).toBeInTheDocument();
  });

  it('has the usa-prose class', () => {
    render(<ProseBlock content="<p>Hello</p>" />);
    expect(document.querySelector('.usa-prose')).toBeInTheDocument();
  });

  it('renders HTML content via dangerouslySetInnerHTML', () => {
    render(<ProseBlock content="<p>Prose content here</p>" />);
    expect(screen.getByText('Prose content here')).toBeInTheDocument();
  });

  it('strips <script> tags from content (DOMPurify)', () => {
    render(<ProseBlock content="<p>Safe text</p><script>evil()</script>" />);
    expect(screen.getByText('Safe text')).toBeInTheDocument();
    expect(document.querySelector('script')).not.toBeInTheDocument();
  });

  it('renders an empty div when content is empty string', () => {
    const { container } = render(<ProseBlock content="" />);
    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it('renders rich HTML including headings and lists', () => {
    render(<ProseBlock content="<h2>A heading</h2><ul><li>Item</li></ul>" />);
    expect(screen.getByText('A heading')).toBeInTheDocument();
    expect(screen.getByText('Item')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <ProseBlock content="<p>Prose content paragraph.</p>" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── P2-9 HTML attr passthrough ─────────────────────────────────────────────

  it('[P2-9] passes data-testid through to the root element', () => {
    render(<ProseBlock content="<p>text</p>" data-testid="my-prose" />);
    expect(screen.getByTestId('my-prose')).toBeInTheDocument();
  });

  it('[P2-9] merges consumer className with usa-prose', () => {
    render(<ProseBlock content="" className="extra" />);
    const el = document.querySelector('.usa-prose');
    expect(el).toHaveClass('extra');
  });

  // ── [SEC-P2-9] dangerouslySetInnerHTML via spread cannot bypass safeHtml ───

  it('[SEC-P2-9] consumer cannot bypass safeHtml via dangerouslySetInnerHTML spread', () => {
    // Consumer attempts to pass raw unsanitized HTML via the rest spread.
    // Because dangerouslySetInnerHTML is listed AFTER {...rest} in ProseBlock,
    // the sanitized output always wins — the override is silently discarded.
    const evil = '<script>window.__xss=true</script><p>Safe</p>';
    render(
      <ProseBlock
        content="<p>original</p>"
        dangerouslySetInnerHTML={{ __html: evil } as never}
      />
    );
    // The sanitized `content` prop renders, not the raw evil override
    expect(screen.getByText('original')).toBeInTheDocument();
    // No <script> tag injected
    expect(document.querySelector('script')).not.toBeInTheDocument();
  });
});
