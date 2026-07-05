/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { FormGroup } from '../FormGroup';

describe('FormGroup', () => {
  it('renders a div element', () => {
    render(<FormGroup />);
    expect(document.querySelector('div')).toBeInTheDocument();
  });

  it('applies usa-form-group class', () => {
    render(<FormGroup />);
    expect(document.querySelector('.usa-form-group')).toBeInTheDocument();
  });

  it('does not apply error class by default', () => {
    render(<FormGroup />);
    expect(document.querySelector('.usa-form-group--error')).not.toBeInTheDocument();
  });

  it('applies usa-form-group--error when error=true', () => {
    render(<FormGroup error />);
    expect(document.querySelector('.usa-form-group--error')).toBeInTheDocument();
  });

  it('does not apply error class when error=false', () => {
    render(<FormGroup error={false} />);
    expect(document.querySelector('.usa-form-group--error')).not.toBeInTheDocument();
  });

  it('renders children', () => {
    render(<FormGroup><input type="text" aria-label="Name" /></FormGroup>);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('applies custom className alongside usa-form-group', () => {
    render(<FormGroup className="my-group" />);
    const el = document.querySelector('.usa-form-group');
    expect(el).toHaveClass('my-group');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <FormGroup>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" />
      </FormGroup>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
