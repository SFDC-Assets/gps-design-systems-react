/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Form } from '../Form';

describe('Form', () => {
  it('renders a form element', () => {
    render(<Form />);
    expect(document.querySelector('form')).toBeInTheDocument();
  });

  it('applies usa-form class', () => {
    render(<Form />);
    expect(document.querySelector('.usa-form')).toBeInTheDocument();
  });

  it('sets noValidate=true by default', () => {
    render(<Form />);
    expect(document.querySelector('form')).toHaveAttribute('novalidate');
  });

  it('allows noValidate to be overridden to false', () => {
    render(<Form noValidate={false} />);
    expect(document.querySelector('form')).not.toHaveAttribute('novalidate');
  });

  it('renders children', () => {
    render(<Form><button type="submit">Submit</button></Form>);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('applies custom className alongside usa-form', () => {
    render(<Form className="my-form" />);
    const el = document.querySelector('form');
    expect(el).toHaveClass('usa-form');
    expect(el).toHaveClass('my-form');
  });

  it('applies id when provided', () => {
    render(<Form id="contact-form" />);
    expect(document.querySelector('form')).toHaveAttribute('id', 'contact-form');
  });

  it('calls onSubmit when form is submitted', () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(<Form onSubmit={onSubmit}><button type="submit">Submit</button></Form>);
    fireEvent.submit(document.querySelector('form')!);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <Form>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" />
      </Form>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
