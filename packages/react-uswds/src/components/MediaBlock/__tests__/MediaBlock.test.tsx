/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { MediaBlock } from '../MediaBlock';

describe('MediaBlock', () => {
  it('renders without crashing', () => {
    render(<MediaBlock />);
    expect(document.querySelector('.usa-media-block')).toBeInTheDocument();
  });

  it('has the usa-media-block class', () => {
    render(<MediaBlock heading="Title" />);
    expect(document.querySelector('.usa-media-block')).toBeInTheDocument();
  });

  it('renders the heading text', () => {
    render(<MediaBlock heading="Block heading" />);
    expect(screen.getByText('Block heading')).toBeInTheDocument();
  });

  it('renders the body text', () => {
    render(<MediaBlock body="Body paragraph content" />);
    expect(screen.getByText('Body paragraph content')).toBeInTheDocument();
  });

  it('renders the image when imgSrc is provided', () => {
    render(<MediaBlock imgSrc="/img/icon.svg" imgAlt="Icon" />);
    const img = document.querySelector(
      '.usa-media-block__img'
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain('/img/icon.svg');
    expect(img.alt).toBe('Icon');
  });

  it('does not render an image when imgSrc is omitted', () => {
    render(<MediaBlock heading="No image" />);
    expect(
      document.querySelector('.usa-media-block__img')
    ).not.toBeInTheDocument();
  });

  it('renders children inside the body area', () => {
    render(
      <MediaBlock>
        <span>Child content</span>
      </MediaBlock>
    );
    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('applies headingId to the heading element', () => {
    render(<MediaBlock heading="Labelled" headingId="block-heading" />);
    expect(document.getElementById('block-heading')).toHaveTextContent(
      'Labelled'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <MediaBlock heading="Media heading">
        <p>Media content</p>
      </MediaBlock>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── HTML rendering regression (same defect pattern as ProcessList) ───────
  // body renders via dangerouslySetInnerHTML/safeHtml, not as a text node.

  it('renders body HTML markup rather than exposing raw tags as text', () => {
    render(<MediaBlock body="<strong>Bold body</strong>" />);
    expect(screen.queryByText('<strong>Bold body</strong>')).not.toBeInTheDocument();
    expect(document.querySelector('strong')).toBeInTheDocument();
    expect(document.querySelector('strong')).toHaveTextContent('Bold body');
  });

  // ── Heading class regression (MB-1) ──────────────────────────────────────
  // The heading must use usa-media-block__heading, not usa-graphic-list__heading
  // (a class from a different USWDS component). The wrong class was a copy-paste
  // bug found during the Comet audit.

  it('[MB-1] heading uses usa-media-block__heading class', () => {
    render(<MediaBlock heading="Title" />);
    expect(document.querySelector('.usa-media-block__heading')).toBeInTheDocument();
  });

  it('[MB-1] heading does not use usa-graphic-list__heading class', () => {
    render(<MediaBlock heading="Title" />);
    expect(document.querySelector('.usa-graphic-list__heading')).not.toBeInTheDocument();
  });

  it('sanitizes XSS payloads in body via DOMPurify', () => {
    render(
      <MediaBlock body="<script>window.__xss=1</script>Safe content" />
    );
    expect(document.querySelector('script')).not.toBeInTheDocument();
    expect(screen.getByText('Safe content')).toBeInTheDocument();
  });
});
