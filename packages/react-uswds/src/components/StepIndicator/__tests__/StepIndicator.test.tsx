/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { StepIndicator } from '../StepIndicator';
import type { StepInput } from '../StepIndicator';

const STEPS: StepInput[] = [
  { label: 'Personal info', status: 'complete' },
  { label: 'Account setup', status: 'current' },
  { label: 'Review', status: 'incomplete' },
];

describe('StepIndicator', () => {
  it('renders without crashing', () => {
    render(<StepIndicator />);
    expect(document.querySelector('.usa-step-indicator')).toBeInTheDocument();
  });

  it('has the usa-step-indicator class', () => {
    render(<StepIndicator steps={STEPS} />);
    expect(document.querySelector('.usa-step-indicator')).toBeInTheDocument();
  });

  it('renders step labels', () => {
    render(<StepIndicator steps={STEPS} />);
    expect(screen.getAllByText('Personal info')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Account setup')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Review')[0]).toBeInTheDocument();
  });

  it('marks the current step segment with aria-current=step', () => {
    render(<StepIndicator steps={STEPS} />);
    const segments = document.querySelectorAll('.usa-step-indicator__segment');
    expect(segments[1]).toHaveAttribute('aria-current', 'step');
  });

  it('applies complete class to finished steps', () => {
    render(<StepIndicator steps={STEPS} />);
    const segments = document.querySelectorAll('.usa-step-indicator__segment');
    expect(segments[0]).toHaveClass('usa-step-indicator__segment--complete');
  });

  it('applies current class to the active step', () => {
    render(<StepIndicator steps={STEPS} />);
    const segments = document.querySelectorAll('.usa-step-indicator__segment');
    expect(segments[1]).toHaveClass('usa-step-indicator__segment--current');
  });

  it('renders current step count in heading', () => {
    render(<StepIndicator steps={STEPS} />);
    expect(
      document.querySelector('.usa-step-indicator__current-step')?.textContent
    ).toBe('2');
  });

  it('renders total steps count in heading', () => {
    render(<StepIndicator steps={STEPS} />);
    expect(
      document.querySelector('.usa-step-indicator__total-steps')?.textContent
    ).toBe(' of 3');
  });

  it('adds counters class when counters=true', () => {
    render(<StepIndicator steps={STEPS} counters />);
    expect(
      document.querySelector('.usa-step-indicator--counters')
    ).toBeInTheDocument();
  });

  it('adds no-labels class when noLabels=true', () => {
    render(<StepIndicator steps={STEPS} noLabels />);
    expect(
      document.querySelector('.usa-step-indicator--no-labels')
    ).toBeInTheDocument();
  });

  it('accepts steps as a JSON string', () => {
    render(<StepIndicator steps={JSON.stringify(STEPS)} />);
    expect(screen.getAllByText('Personal info')[0]).toBeInTheDocument();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(<StepIndicator steps={STEPS} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS structural conformance ────────────────────────────────────────────
  // When noLabels=true the <ol> gets aria-hidden="true". aria-current inside
  // an aria-hidden subtree is read by no AT — it should be omitted to avoid
  // confusing screen reader users who navigate via landmarks.
  // Ref: uswds3.13/packages/usa-step-indicator/src/usa-step-indicator.twig

  it('[USWDS S3] aria-current is absent inside the aria-hidden ol when noLabels=true', () => {
    render(<StepIndicator steps={STEPS} noLabels />);
    const ol = document.querySelector('ol[aria-hidden="true"]');
    expect(ol).toBeInTheDocument();
    const currentSegment = ol!.querySelector('[aria-current]');
    expect(currentSegment).not.toBeInTheDocument();
  });

  it('[USWDS S3] aria-current=step is still emitted on the current li when labels are shown', () => {
    render(<StepIndicator steps={STEPS} />);
    const ol = document.querySelector('ol');
    // ol should NOT have aria-hidden when labels are shown
    expect(ol).not.toHaveAttribute('aria-hidden', 'true');
    const segments = ol!.querySelectorAll('li.usa-step-indicator__segment');
    expect(segments[1]).toHaveAttribute('aria-current', 'step');
  });

  // ── SC 1.3.1(iv): wrapper must expose a landmark region ───────────────────
  it('[A11Y-2] wrapper div has role=region so the progress label is a landmark', () => {
    render(<StepIndicator steps={STEPS} />);
    const wrapper = document.querySelector('.usa-step-indicator');
    expect(wrapper).toHaveAttribute('role', 'region');
  });

  it('[A11Y-2] has no axe violations (landmark region)', async () => {
    const { container } = render(<StepIndicator steps={STEPS} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
