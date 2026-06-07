/**
 * ProgressCircle — Test Suite
 * [USWDS] usa-progress-circle; size modifiers; color modifiers
 * [A11Y]  role="progressbar" + aria-valuenow/min/max; aria-label; center text aria-hidden;
 *         indeterminate mode (no valuenow); prefers-reduced-motion
 * [LWS]   No inline handlers; display-only
 * Spec: docs/component-requirements/progress-circle.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ProgressCircle } from './ProgressCircle';

describe('ProgressCircle — USWDS structure', () => {
  test('root has usa-progress-circle class', () => {
    const { container } = render(<ProgressCircle value={50} label="Profile completion" />);
    assertUSWDSClass(container, 'usa-progress-circle');
  });
  test('size="sm" applies modifier', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" size="sm" />);
    assertUSWDSClass(container, 'usa-progress-circle--sm');
  });
  test('size="lg" applies modifier', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" size="lg" />);
    assertUSWDSClass(container, 'usa-progress-circle--lg');
  });
  test('color="success" applies modifier', () => {
    const { container } = render(<ProgressCircle value={100} label="Complete" color="success" />);
    assertUSWDSClass(container, 'usa-progress-circle--success');
  });
});

describe('ProgressCircle — Rendering', () => {
  test('percentage text shown inside circle when showValue=true (default)', () => {
    render(<ProgressCircle value={75} label="Progress" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });
  test('custom valueFormat used for center text', () => {
    render(<ProgressCircle value={3} max={10} label="Steps" valueFormat={(v, m) => `${v}/${m}`} />);
    expect(screen.getByText('3/10')).toBeInTheDocument();
  });
  test('showValue=false: no center text', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" showValue={false} />);
    expect(container.querySelector('.usa-progress-circle__value')).toBeNull();
  });
  test('SVG arc element present', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" />);
    expect(container.querySelector('svg, .usa-progress-circle__svg')).not.toBeNull();
  });
});

describe('ProgressCircle — Behavior', () => {
  test('value=0: 0% displayed', () => {
    render(<ProgressCircle value={0} label="Not started" />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });
  test('value=100: 100% displayed', () => {
    render(<ProgressCircle value={100} label="Complete" />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
  test('value clamped at max: 110 with max=100 shows 100%', () => {
    render(<ProgressCircle value={110} max={100} label="Complete" />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
  test('value clamped at 0: negative shows 0%', () => {
    render(<ProgressCircle value={-5} label="Progress" />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });
  test('indeterminate mode (no value): spinning animation', () => {
    const { container } = render(<ProgressCircle label="Loading" />);
    const circle = container.querySelector('.usa-progress-circle');
    expect(circle?.className).toMatch(/indeterminate|spinning/);
  });
});

describe('ProgressCircle — Accessibility', () => {
  test('role="progressbar" on root', () => {
    render(<ProgressCircle value={50} label="Profile completion" />);
    expect(screen.getByRole('progressbar', { name: 'Profile completion' })).toBeInTheDocument();
  });
  test('aria-valuenow reflects current value', () => {
    render(<ProgressCircle value={75} label="Progress" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
  });
  test('aria-valuemin and aria-valuemax present', () => {
    render(<ProgressCircle value={50} max={100} label="Progress" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });
  test('indeterminate: no aria-valuenow', () => {
    render(<ProgressCircle label="Loading" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });
  test('center text value has aria-hidden="true"', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" />);
    const valueEl = container.querySelector('.usa-progress-circle__value');
    if (valueEl) expect(valueEl).toHaveAttribute('aria-hidden', 'true');
  });
  test('axe: zero violations (determinate)', async () => {
    const { container } = render(<ProgressCircle value={50} label="Profile completion" />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (indeterminate)', async () => {
    const { container } = render(<ProgressCircle label="Loading your data" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ProgressCircle — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ProgressCircle value={50} label="Progress" />);
    assertNoInlineEventHandlers(container);
  });
});
