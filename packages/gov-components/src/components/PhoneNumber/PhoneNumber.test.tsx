/**
 * PhoneNumber — Test Suite
 * [USWDS] usa-phone, usa-phone__link, usa-phone--tty, usa-phone__hours
 * [A11Y]  tel: link for clickable; TTY label in accessible name; hours associated;
 *         icons aria-hidden; extension displayed but not in href
 * [LWS]   No inline handlers; plain <a> elements
 * Spec: docs/component-requirements/phone-number.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { PhoneNumber } from './PhoneNumber';

describe('PhoneNumber — USWDS structure', () => {
  test('root has usa-phone class', () => {
    const { container } = render(<PhoneNumber number="(202) 555-1234" />);
    assertUSWDSClass(container, 'usa-phone');
  });
  test('link has usa-phone__link class', () => {
    const { container } = render(<PhoneNumber number="(202) 555-1234" />);
    assertUSWDSClass(container, 'usa-phone__link');
  });
  test('TTY type applies usa-phone--tty modifier', () => {
    const { container } = render(<PhoneNumber number="711" type="tty" />);
    assertUSWDSClass(container, 'usa-phone--tty');
  });
  test('hours has usa-phone__hours class', () => {
    const { container } = render(<PhoneNumber number="202-555-1234" hours="Mon–Fri 8am–8pm" />);
    assertUSWDSClass(container, 'usa-phone__hours');
  });
});

describe('PhoneNumber — Rendering', () => {
  test('phone number visible as text', () => {
    render(<PhoneNumber number="(202) 555-1234" />);
    expect(screen.getByText(/\(202\) 555-1234/)).toBeInTheDocument();
  });
  test('link href is digits-only tel: URI', () => {
    render(<PhoneNumber number="(202) 555-1234" />);
    const link = screen.getByRole('link');
    expect(link.getAttribute('href')).toMatch(/^tel:2025551234$/);
  });
  test('extension displayed in text but not in href', () => {
    render(<PhoneNumber number="(202) 555-1234" extension="567" />);
    expect(screen.getByText(/ext\. 567/i)).toBeInTheDocument();
    expect(screen.getByRole('link').getAttribute('href')).not.toContain('567');
  });
  test('hours text visible when provided', () => {
    render(<PhoneNumber number="202-555-1234" hours="Monday–Friday, 8am–5pm" />);
    expect(screen.getByText(/Monday–Friday/)).toBeInTheDocument();
  });
  test('custom label overrides number as visible text', () => {
    render(<PhoneNumber number="(800) 555-HELP" label="Benefits hotline" />);
    expect(screen.getByText('Benefits hotline')).toBeInTheDocument();
  });
  test('clickable=false renders as <span> not <a>', () => {
    render(<PhoneNumber number="(202) 555-1234" clickable={false} />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText(/202.*555.*1234/)).toBeInTheDocument();
  });
  test('SMS type uses sms: href', () => {
    render(<PhoneNumber number="55555" type="sms" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'sms:55555');
  });
});

describe('PhoneNumber — Accessibility', () => {
  test('TTY link accessible name includes "TTY"', () => {
    render(<PhoneNumber number="711" type="tty" />);
    const link = screen.getByRole('link');
    const name = link.getAttribute('aria-label') ?? link.textContent ?? '';
    expect(name).toMatch(/tty/i);
  });
  test('axe: zero violations (standard phone)', async () => {
    const { container } = render(<PhoneNumber number="(202) 555-1234" hours="Mon–Fri 8am–5pm" />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (TTY)', async () => {
    const { container } = render(<PhoneNumber number="711" type="tty" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('PhoneNumber — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<PhoneNumber number="(202) 555-1234" />);
    assertNoInlineEventHandlers(container);
  });
});

describe('PhoneNumber — Edge cases', () => {
  test('empty number renders nothing and logs console.warn', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<PhoneNumber number="" />);
    expect(warn).toHaveBeenCalled();
    expect(container.firstChild).toBeNull();
    warn.mockRestore();
  });
});

// ── [SEC-4G] href sanitization ────────────────────────────────────────────────
// PhoneNumber constructs tel: and sms: hrefs from the number prop. tel: and
// sms: are internal constructions (safe). However, a malformed number prop like
// "javascript:alert(1)" passed as number would produce href="tel:alert(1)" via
// the digits-only filter for tel — which is safe. The sms: path uses the raw
// number, so a crafted input could yield "sms:javascript:..." (blocked by
// sanitizeHref's allowlist). Additionally, sms: itself must be on the allowlist.

describe('PhoneNumber — [SEC-4G] href sanitization', () => {
  test('[SEC-4G] sms: href is allowed (sms: is a recognised safe protocol)', () => {
    render(<PhoneNumber number="55555" type="sms" />);
    const link = screen.getByRole('link');
    expect(link.getAttribute('href')).toMatch(/^sms:/);
  });

  test('[SEC-4G] tel: href does not contain non-digit content from a crafted input', () => {
    // digitsOnly() strips non-digits before constructing the href,
    // so a crafted number can only produce numeric digits in the tel: URI.
    render(<PhoneNumber number="alert(1);javascript:void(0)" />);
    const link = screen.getByRole('link');
    const href = link.getAttribute('href') ?? '';
    // digitsOnly preserves only the digit "1" from the crafted string
    expect(href).toMatch(/^tel:\d*$/);
    expect(href).not.toContain('javascript');
    expect(href).not.toContain('alert');
  });
});
