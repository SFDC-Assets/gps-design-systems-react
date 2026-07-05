/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Card } from '../Card';

describe('Card', () => {
  it('renders without crashing', () => {
    render(<Card />);
    expect(document.querySelector('.usa-card')).toBeInTheDocument();
  });

  it('has the usa-card class', () => {
    render(<Card heading="My card" />);
    expect(document.querySelector('.usa-card')).toBeInTheDocument();
  });

  it('renders heading text', () => {
    render(<Card heading="Card title" />);
    expect(screen.getByText('Card title')).toBeInTheDocument();
  });

  it('renders heading as a link when href is provided', () => {
    render(<Card heading="Linked card" href="/details" />);
    const link = screen.getByText('Linked card').closest('a');
    expect(link).toHaveAttribute('href', '/details');
  });

  it('renders heading text directly inside the heading element when no href', () => {
    render(<Card heading="Plain card" />);
    // Heading text is a direct text node in the heading element — no wrapping span
    const heading = document.querySelector('.usa-card__heading')!;
    expect(heading.textContent).toBe('Plain card');
    expect(heading.querySelector('span')).not.toBeInTheDocument();
    expect(heading.querySelector('a')).not.toBeInTheDocument();
  });

  it('renders body HTML via dangerouslySetInnerHTML', () => {
    render(<Card body="<p>Card body text</p>" />);
    expect(screen.getByText('Card body text')).toBeInTheDocument();
  });

  it('strips <script> tags from body (DOMPurify)', () => {
    render(<Card body="<p>Safe</p><script>evil()</script>" />);
    expect(screen.getByText('Safe')).toBeInTheDocument();
    expect(document.querySelector('script')).not.toBeInTheDocument();
  });

  it('renders media image when mediaUrl is provided', () => {
    render(<Card mediaUrl="/img/photo.jpg" mediaAlt="A photo" />);
    const img = document.querySelector(
      '.usa-card__media img'
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain('/img/photo.jpg');
    expect(img.alt).toBe('A photo');
  });

  it('applies flag variant class', () => {
    render(<Card variant="flag" />);
    expect(document.querySelector('.usa-card--flag')).toBeInTheDocument();
  });

  it('applies header-first variant class', () => {
    render(<Card variant="header-first" />);
    expect(
      document.querySelector('.usa-card--header-first')
    ).toBeInTheDocument();
  });

  it('renders children in the card body', () => {
    render(
      <Card>
        <span>child content</span>
      </Card>
    );
    expect(screen.getByText('child content')).toBeInTheDocument();
  });

  it('renders footer slot', () => {
    render(<Card footer={<button type="button">Action</button>} />);
    expect(screen.getByText('Action')).toBeInTheDocument();
  });

  // ── USWDS CRD-2: empty footer div should not be rendered ─────────────────
  // An empty usa-card__footer is announced as an empty element by some AT.
  // The div should be omitted when no footer content is provided.
  // Ref: packages/usa-card/src/usa-card.twig

  it('[CRD-2] does not render usa-card__footer when no footer prop is given', () => {
    render(<Card heading="No footer card" />);
    expect(document.querySelector('.usa-card__footer')).not.toBeInTheDocument();
  });

  it('[CRD-2] renders usa-card__footer when footer prop is provided', () => {
    render(<Card heading="Has footer" footer={<button>Action</button>} />);
    expect(document.querySelector('.usa-card__footer')).toBeInTheDocument();
  });

  // ── USWDS CRD-3: heading should not wrap text in an extra <span> ──────────
  // USWDS spec renders text directly inside the heading tag.
  // Ref: packages/usa-card/src/usa-card.twig line 16

  it('[CRD-3] card heading does not wrap plain text in an extra <span> when no href', () => {
    render(<Card heading="Card title" />);
    const heading = document.querySelector('.usa-card__heading')!;
    // The heading wrapper span is for the link text; when no href the heading
    // text should be a direct text node, not wrapped in another span.
    expect(heading.querySelector('span')).not.toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <ul>
        <Card heading="Card title" headingLevel="h3">
          <p>Card body content</p>
        </Card>
      </ul>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SEC-4H: href sanitization in Card heading link ────────────────────────
  it('[SEC-4H] blocks javascript: href in card heading link', () => {
    render(<ul><Card heading="Title" href="javascript:alert(1)" /></ul>);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4H] blocks data: href in card heading link', () => {
    render(<ul><Card heading="Title" href="data:text/html,<script>evil()</script>" /></ul>);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  it('[SEC-4H] passes safe relative href in card heading link', () => {
    render(<ul><Card heading="Title" href="/programs/detail" /></ul>);
    const link = document.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/programs/detail');
  });
});
