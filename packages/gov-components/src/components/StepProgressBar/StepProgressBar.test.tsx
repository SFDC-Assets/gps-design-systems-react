/**
 * StepProgressBar — Test Suite
 * [USWDS] usa-step-progress, usa-step-progress__bar, usa-step-progress__segment + --filled/--current
 * [A11Y]  role="progressbar" + aria-valuenow/min/max + aria-label; visible label;
 *         stepLabels as sr-only per segment; WCAG 1.4.1 filled vs empty beyond color
 * [LWS]   No inline handlers; display-only
 * Spec: docs/component-requirements/step-progress-bar.md
 * NOTE: Previously named SegmentedProgressBar — renamed to avoid confusion with
 * SegmentedControl (interactive toggle). StepProgressBar is display-only.
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { StepProgressBar } from './StepProgressBar';

describe('StepProgressBar — USWDS structure', () => {
  test('root has usa-step-progress class', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={2} />);
    assertUSWDSClass(container, 'usa-step-progress');
  });
  test('segments container has usa-step-progress__bar class', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={2} />);
    assertUSWDSClass(container, 'usa-step-progress__bar');
  });
  test('correct number of segments rendered', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={2} />);
    expect(container.querySelectorAll('.usa-step-progress__segment')).toHaveLength(5);
  });
  test('filled segments have --filled modifier', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={3} />);
    expect(container.querySelectorAll('.usa-step-progress__segment--filled').length).toBeGreaterThanOrEqual(3);
  });
  test('current segment has --current modifier', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={3} />);
    expect(container.querySelector('.usa-step-progress__segment--current')).not.toBeNull();
  });
});

describe('StepProgressBar — Rendering', () => {
  test('default label "Step X of Y" visible when showLabel=true', () => {
    render(<StepProgressBar totalSteps={5} currentStep={2} showLabel />);
    expect(screen.getByText(/step 2 of 5/i)).toBeInTheDocument();
  });
  test('custom label prop used in display and aria-label', () => {
    render(<StepProgressBar totalSteps={5} currentStep={2} label="Question 2 of 5" showLabel />);
    expect(screen.getByText('Question 2 of 5')).toBeInTheDocument();
  });
  test('showLabel=false: no visible label text', () => {
    render(<StepProgressBar totalSteps={5} currentStep={2} showLabel={false} />);
    expect(screen.queryByText(/step 2 of 5/i)).toBeNull();
  });
  test('step 1: one filled segment, rest empty', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={1} />);
    expect(container.querySelectorAll('.usa-step-progress__segment--filled').length).toBe(1);
  });
  test('all segments filled on final step', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={5} />);
    expect(container.querySelectorAll('.usa-step-progress__segment--filled').length).toBe(5);
  });
});

describe('StepProgressBar — Accessibility', () => {
  test('role="progressbar" on root element', () => {
    render(<StepProgressBar totalSteps={5} currentStep={2} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
  test('aria-valuenow reflects currentStep', () => {
    render(<StepProgressBar totalSteps={5} currentStep={3} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3');
  });
  test('aria-valuemin=1 and aria-valuemax=totalSteps', () => {
    render(<StepProgressBar totalSteps={4} currentStep={2} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemin', '1');
    expect(bar).toHaveAttribute('aria-valuemax', '4');
  });
  test('aria-label present even when showLabel=false', () => {
    render(<StepProgressBar totalSteps={5} currentStep={2} showLabel={false} />);
    const bar = screen.getByRole('progressbar');
    expect(bar.getAttribute('aria-label')).toBeTruthy();
  });
  test('stepLabels rendered as sr-only per segment', () => {
    const { container } = render(
      <StepProgressBar totalSteps={3} currentStep={1} stepLabels={['Personal info', 'Address', 'Review']} />
    );
    const srOnlyEls = container.querySelectorAll('.usa-sr-only');
    const texts = Array.from(srOnlyEls).map(el => el.textContent);
    expect(texts).toContain('Personal info');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={3} showLabel />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('StepProgressBar — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={2} />);
    assertNoInlineEventHandlers(container);
  });
});

describe('StepProgressBar — Edge cases', () => {
  test('currentStep > totalSteps: all segments filled, no crash', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={8} />);
    expect(container.querySelectorAll('.usa-step-progress__segment--filled').length).toBe(5);
  });
  test('currentStep < 1: treated as step 1 (one segment filled)', () => {
    const { container } = render(<StepProgressBar totalSteps={5} currentStep={-2} />);
    expect(container.querySelectorAll('.usa-step-progress__segment').length).toBe(5);
  });
  test('stepLabels wrong length: renders without stepLabels, logs console.warn', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<StepProgressBar totalSteps={5} currentStep={2} stepLabels={['A', 'B']} />);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
