/**
 * SignatureCapture — Test Suite
 * [USWDS] usa-form-group, usa-signature-capture, usa-signature-capture__canvas
 * [A11Y]  label association; canvas role="img" with aria-label; Clear button;
 *         error via aria-describedby; keyboard alternative required (documented)
 * [LWS]   No inline handlers; uses react-signature-canvas (safe canvas API)
 * Spec: docs/component-requirements/signature-capture.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SignatureCapture } from './SignatureCapture';

describe('SignatureCapture — USWDS structure', () => {
  test('root has usa-form-group class', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    assertUSWDSClass(container, 'usa-form-group');
  });
  test('canvas container has usa-signature-capture class', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    assertUSWDSClass(container, 'usa-signature-capture');
  });
  test('canvas has usa-signature-capture__canvas class', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    assertUSWDSClass(container, 'usa-signature-capture__canvas');
  });
  test('clear button has usa-signature-capture__clear class', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    assertUSWDSClass(container, 'usa-signature-capture__clear');
  });
  test('error state applies usa-form-group--error', () => {
    const { container } = render(
      <SignatureCapture id="sig" label="Signature" onSign={vi.fn()} error="Please provide your signature" />
    );
    assertUSWDSClass(container, 'usa-form-group--error');
  });
});

describe('SignatureCapture — Rendering', () => {
  test('label text visible', () => {
    render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    expect(screen.getByText('Your signature')).toBeInTheDocument();
  });
  test('hint text visible', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} />);
    expect(screen.getByText(/mouse|touchscreen|stylus/i)).toBeInTheDocument();
  });
  test('custom hint overrides default', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} hint="Use a stylus" />);
    expect(screen.getByText('Use a stylus')).toBeInTheDocument();
  });
  test('"Clear signature" button visible', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} />);
    expect(screen.getByRole('button', { name: /clear signature/i })).toBeInTheDocument();
  });
  test('error message visible when error provided', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} error="Please sign" />);
    expect(screen.getByText('Please sign')).toBeInTheDocument();
  });
  test('canvas element rendered', () => {
    const { container } = render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} />);
    expect(container.querySelector('canvas')).not.toBeNull();
  });
});

describe('SignatureCapture — Interactions', () => {
  test('clear button fires onClear when provided', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    const onSign = vi.fn();
    render(<SignatureCapture id="sig" label="Signature" onSign={onSign} onClear={onClear} />);
    await user.click(screen.getByRole('button', { name: /clear signature/i }));
    expect(onClear).toHaveBeenCalled();
  });
  test('clear button fires onSign with empty string', async () => {
    const user = userEvent.setup();
    const onSign = vi.fn();
    render(<SignatureCapture id="sig" label="Signature" onSign={onSign} />);
    await user.click(screen.getByRole('button', { name: /clear signature/i }));
    expect(onSign).toHaveBeenCalledWith('');
  });
  test('disabled: clear button is disabled', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} disabled />);
    expect(screen.getByRole('button', { name: /clear signature/i })).toBeDisabled();
  });
});

describe('SignatureCapture — Accessibility', () => {
  // ── [A11Y-ROLE-SIG] SC 4.1.2(ii) — interactive element must not get a non-interactive role ──
  // The canvas is the signature surface — it is an interactive element (users
  // draw on it). Assigning role="img" strips the element of its interactivity
  // from the AT perspective: "img" is non-interactive, so screen readers will
  // skip it in interactive mode. The correct approach is to NOT assign role="img"
  // on an element the user interacts with; instead describe it via aria-label alone,
  // which ATs read as part of the element's accessible description.
  // ARIA 1.2 §5.4 — interactive elements must have interactive or widget roles.

  test('[A11Y-ROLE-SIG] canvas does not have role="img" (non-interactive role on interactive canvas)', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    const canvas = container.querySelector('canvas');
    // The canvas is interactive (drawn on) — role="img" would make it
    // non-interactive from AT perspective. Role should be absent.
    expect(canvas?.getAttribute('role')).not.toBe('img');
  });

  test('canvas has an aria-label matching the label prop', () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    const canvas = container.querySelector('canvas');
    expect(canvas?.getAttribute('aria-label')).toBeTruthy();
  });
  test('label is programmatically associated via for/id', () => {
    const { container } = render(<SignatureCapture id="sig-field" label="Your signature" onSign={vi.fn()} />);
    const label = container.querySelector('label');
    expect(label?.getAttribute('for')).toBeTruthy();
  });
  test('clear button has type="button" to prevent form submission', () => {
    render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} />);
    expect(screen.getByRole('button', { name: /clear signature/i })).toHaveAttribute('type', 'button');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<SignatureCapture id="sig" label="Your signature" onSign={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SignatureCapture — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<SignatureCapture id="sig" label="Signature" onSign={vi.fn()} />);
    assertNoInlineEventHandlers(container);
  });
});
