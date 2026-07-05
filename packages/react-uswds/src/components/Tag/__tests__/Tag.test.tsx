/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Tag } from '../Tag';

describe('Tag', () => {
  it('renders without crashing', () => {
    render(<Tag />);
    expect(document.querySelector('.usa-tag')).toBeInTheDocument();
  });

  it('has the usa-tag class', () => {
    render(<Tag label="Beta" />);
    expect(document.querySelector('.usa-tag')).toBeInTheDocument();
  });

  it('renders label text', () => {
    render(<Tag label="New" />);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('renders a <span> element', () => {
    render(<Tag label="Draft" />);
    expect(screen.getByText('Draft').tagName).toBe('SPAN');
  });

  it('does not apply big class by default', () => {
    render(<Tag label="Default" />);
    expect(document.querySelector('.usa-tag--big')).not.toBeInTheDocument();
  });

  it('applies usa-tag--big class when variant=big', () => {
    render(<Tag label="Large" variant="big" />);
    expect(document.querySelector('.usa-tag--big')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<Tag label="New" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── HTML attribute passthrough (P2-9) ─────────────────────────────────────

  it('[P2-9] passes data-testid through to the span', () => {
    render(<Tag label="Active" data-testid="my-tag" />);
    expect(screen.getByTestId('my-tag')).toBeInTheDocument();
  });

  it('[P2-9] merges consumer className with usa-tag', () => {
    render(<Tag label="Active" className="my-custom" />);
    const el = document.querySelector('.usa-tag');
    expect(el).toHaveClass('my-custom');
  });
});
