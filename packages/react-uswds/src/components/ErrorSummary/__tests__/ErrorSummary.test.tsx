/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, act } from '@testing-library/react';
import { createRef } from 'react';
import { axe } from 'vitest-axe';
import { ErrorSummary, type ErrorSummaryHandle } from '../ErrorSummary';
import type { ErrorItem } from '../ErrorSummary';

const ERRORS: ErrorItem[] = [
  { message: 'Name is required', fieldId: 'input-name' },
  { message: 'Email is invalid', fieldId: 'input-email' },
];

describe('ErrorSummary', () => {
  it('renders nothing when errors array is empty', () => {
    render(<ErrorSummary errors={[]} />);
    expect(
      document.querySelector('.usa-error-summary')
    ).not.toBeInTheDocument();
  });

  it('renders nothing when errors prop is omitted', () => {
    render(<ErrorSummary />);
    expect(
      document.querySelector('.usa-error-summary')
    ).not.toBeInTheDocument();
  });

  it('renders when errors are present', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(document.querySelector('.usa-error-summary')).toBeInTheDocument();
  });

  it('has the usa-error-summary class', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(document.querySelector('.usa-error-summary')).toBeInTheDocument();
  });

  it('renders the default heading', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(screen.getByText('There is a problem')).toBeInTheDocument();
  });

  it('renders a custom heading', () => {
    render(<ErrorSummary heading="Fix these errors" errors={ERRORS} />);
    expect(screen.getByText('Fix these errors')).toBeInTheDocument();
  });

  it('renders all error messages as links', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is invalid')).toBeInTheDocument();
  });

  it('each error link points to the corresponding field by id', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(screen.getByText('Name is required').closest('a')).toHaveAttribute(
      'href',
      '#input-name'
    );
    expect(screen.getByText('Email is invalid').closest('a')).toHaveAttribute(
      'href',
      '#input-email'
    );
  });

  it('uses role=alert so screen readers announce the summary', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<ErrorSummary errors={ERRORS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('container has tabIndex=-1 for programmatic focus', () => {
    render(<ErrorSummary errors={ERRORS} />);
    expect(document.querySelector('.usa-error-summary')).toHaveAttribute(
      'tabIndex',
      '-1'
    );
  });

  // ── Imperative focus API (HIGH-03) ────────────────────────────────────────
  // WCAG 2.4.3 Focus Order / 3.3.1 Error Identification: after a failed form
  // submit the summary must receive focus so AT announces all errors at once.
  // ref.focusSummary() is the imperative entry-point for consuming forms.

  it('[HIGH-03] focusSummary() moves focus to the summary container', () => {
    const ref = createRef<ErrorSummaryHandle>();
    render(<ErrorSummary ref={ref} errors={ERRORS} />);
    act(() => {
      ref.current!.focusSummary();
    });
    expect(document.activeElement).toBe(
      document.querySelector('.usa-error-summary')
    );
  });

  it('[HIGH-03] focusSummary() does nothing when errors list is empty (no DOM rendered)', () => {
    const ref = createRef<ErrorSummaryHandle>();
    render(<ErrorSummary ref={ref} errors={[]} />);
    expect(() => {
      act(() => {
        ref.current!.focusSummary();
      });
    }).not.toThrow();
  });
});
