/**
 * MultiChannelContact — Test Suite
 * [USWDS] usa-contact, usa-contact__channel, usa-contact__hours, usa-link
 * [A11Y]  section aria-labelledby; phone as tel: link; TTY accessible label;
 *         hours associated with channel; icons aria-hidden
 * [LWS]   No inline handlers; tel: and mailto: links are plain <a> elements
 * Spec: docs/component-requirements/multi-channel-contact.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { MultiChannelContact } from './MultiChannelContact';

const channels = [
  {
    type: 'phone' as const,
    label: 'Call us',
    primary: { value: '1-800-555-1234', href: 'tel:18005551234' },
    hours: 'Monday–Friday, 8 a.m.–8 p.m. ET',
  },
  {
    type: 'tty' as const,
    label: 'TTY',
    primary: { value: '711', href: 'tel:711' },
  },
  {
    type: 'email' as const,
    label: 'Email',
    primary: { value: 'help@agency.gov', href: 'mailto:help@agency.gov' },
  },
];

describe('MultiChannelContact — USWDS structure', () => {
  test('root has usa-contact class', () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    assertUSWDSClass(container, 'usa-contact');
  });
  test('each channel has usa-contact__channel class', () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    expect(container.querySelectorAll('.usa-contact__channel')).toHaveLength(3);
  });
  test('phone links have usa-link class', () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    assertUSWDSClass(container, 'usa-link');
  });
});

describe('MultiChannelContact — Rendering', () => {
  test('phone channel renders as tel: link', () => {
    render(<MultiChannelContact channels={channels} />);
    expect(screen.getByRole('link', { name: /1-800-555-1234/i })).toHaveAttribute('href', 'tel:18005551234');
  });
  test('email channel renders as mailto: link', () => {
    render(<MultiChannelContact channels={channels} />);
    expect(screen.getByRole('link', { name: /help@agency.gov/i })).toHaveAttribute('href', 'mailto:help@agency.gov');
  });
  test('hours text visible when provided', () => {
    render(<MultiChannelContact channels={channels} />);
    expect(screen.getByText(/Monday–Friday/)).toBeInTheDocument();
  });
  test('no hours element when hours not provided', () => {
    render(<MultiChannelContact channels={[channels[1]]} />);
    expect(screen.queryByText(/Monday/)).toBeNull();
  });
  test('default heading "Contact us" renders', () => {
    render(<MultiChannelContact channels={channels} />);
    expect(screen.getByText(/contact us/i)).toBeInTheDocument();
  });
  test('custom heading renders', () => {
    render(<MultiChannelContact channels={channels} heading="Get support" />);
    expect(screen.getByText('Get support')).toBeInTheDocument();
  });
  test('notes render when provided', () => {
    const withNotes = [{ ...channels[0], notes: ['Free from US landlines'] }];
    render(<MultiChannelContact channels={withNotes} />);
    expect(screen.getByText(/free from us landlines/i)).toBeInTheDocument();
  });
});

describe('MultiChannelContact — Accessibility', () => {
  test('root is a section with aria-labelledby', () => {
    render(<MultiChannelContact channels={channels} heading="Contact us" />);
    const section = screen.getByRole('region', { name: /contact us/i });
    expect(section).toBeInTheDocument();
  });
  test('TTY label in accessible name includes "TTY"', () => {
    render(<MultiChannelContact channels={channels} />);
    const ttyLink = screen.getByRole('link', { name: /tty.*711|711.*tty/i });
    expect(ttyLink).toBeInTheDocument();
  });
  test('channel icons have aria-hidden="true"', () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    container.querySelectorAll('.usa-icon, svg').forEach(icon => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('MultiChannelContact — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<MultiChannelContact channels={channels} />);
    assertNoInlineEventHandlers(container);
  });
});

// ── [SEC-4G] Link href sanitization ───────────────────────────────────────────
// Channel hrefs flow from external data (CMS/CMT). Primary and secondary hrefs
// must be sanitized before reaching the DOM.

describe('MultiChannelContact — [SEC-4G] href sanitization', () => {
  test('[SEC-4G] blocks javascript: in primary channel href', () => {
    const bad = [{
      type: 'phone' as const,
      label: 'Call',
      primary: { value: 'Call us', href: 'javascript:alert(1)' },
    }];
    render(<MultiChannelContact channels={bad} />);
    const link = screen.getByRole('link', { name: 'Call us' });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  test('[SEC-4G] blocks javascript: in secondary channel href', () => {
    const bad = [{
      type: 'phone' as const,
      label: 'Call',
      primary: { value: 'Primary', href: 'tel:15005551234' },
      secondary: { value: 'Secondary', href: 'javascript:alert(1)' },
    }];
    render(<MultiChannelContact channels={bad} />);
    const link = screen.getByRole('link', { name: 'Secondary' });
    expect(link.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link.getAttribute('href')).toBe('#');
  });

  test('[SEC-4G] passes safe tel: href through unchanged', () => {
    render(<MultiChannelContact channels={channels} />);
    expect(screen.getByRole('link', { name: /1-800-555-1234/i })).toHaveAttribute('href', 'tel:18005551234');
  });
});
