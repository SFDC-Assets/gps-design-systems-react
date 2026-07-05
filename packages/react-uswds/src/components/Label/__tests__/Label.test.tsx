/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Label } from '../Label';

describe('Label', () => {
  it('renders a label element', () => {
    render(<Label htmlFor="name">Name</Label>);
    expect(screen.getByText('Name').closest('label')).toBeInTheDocument();
  });

  it('applies usa-label class', () => {
    render(<Label htmlFor="name">Name</Label>);
    expect(document.querySelector('.usa-label')).toBeInTheDocument();
  });

  it('sets htmlFor attribute', () => {
    render(<Label htmlFor="email">Email</Label>);
    expect(document.querySelector('label')).toHaveAttribute('for', 'email');
  });

  it('renders children as label text', () => {
    render(<Label htmlFor="name">Full name</Label>);
    expect(screen.getByText('Full name')).toBeInTheDocument();
  });

  it('does not render required marker by default', () => {
    render(<Label htmlFor="name">Name</Label>);
    expect(document.querySelector('abbr')).not.toBeInTheDocument();
  });

  it('renders required marker when required=true', () => {
    render(<Label htmlFor="name" required>Name</Label>);
    const abbr = document.querySelector('abbr');
    expect(abbr).toBeInTheDocument();
    expect(abbr).toHaveAttribute('title', 'required');
    expect(abbr).toHaveTextContent('*');
  });

  it('does not apply error class by default', () => {
    render(<Label htmlFor="name">Name</Label>);
    expect(document.querySelector('.usa-label--error')).not.toBeInTheDocument();
  });

  it('applies usa-label--error when error=true', () => {
    render(<Label htmlFor="name" error>Name</Label>);
    expect(document.querySelector('.usa-label--error')).toBeInTheDocument();
  });

  it('applies custom className alongside usa-label', () => {
    render(<Label htmlFor="name" className="my-label">Name</Label>);
    const el = document.querySelector('label');
    expect(el).toHaveClass('usa-label');
    expect(el).toHaveClass('my-label');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <div>
        <Label htmlFor="name">Full name</Label>
        <input id="name" type="text" />
      </div>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
