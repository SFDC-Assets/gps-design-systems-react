/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Section } from '../Section';

describe('Section', () => {
  it('renders without crashing', () => {
    render(<Section />);
    expect(document.querySelector('.usa-section')).toBeInTheDocument();
  });

  it('has the usa-section class', () => {
    render(<Section />);
    expect(document.querySelector('.usa-section')).toBeInTheDocument();
  });

  it('does not apply background modifier by default', () => {
    render(<Section />);
    const section = document.querySelector('.usa-section')!;
    expect(section).not.toHaveClass('usa-section--dark');
    expect(section).not.toHaveClass('usa-section--light');
  });

  it('applies usa-section--dark when background=dark', () => {
    render(<Section background="dark" />);
    expect(document.querySelector('.usa-section--dark')).toBeInTheDocument();
  });

  it('applies usa-section--light when background=light', () => {
    render(<Section background="light" />);
    expect(document.querySelector('.usa-section--light')).toBeInTheDocument();
  });

  it('renders children inside the grid-container', () => {
    render(
      <Section>
        <p>Section content</p>
      </Section>
    );
    expect(screen.getByText('Section content')).toBeInTheDocument();
    expect(
      screen.getByText('Section content').closest('.grid-container')
    ).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Section>
        <p>Section content</p>
      </Section>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
