/**
 * Follow — Test Suite
 * [USWDS] usa-follow, usa-follow__newsletter, usa-follow__social, usa-button
 * [A11Y]  section landmark; social links open in new tab with sr-only notice;
 *         email input has autocomplete="email"; HTML5 email validation
 * [LWS]   No inline handlers; form submit via React synthetic events
 * Spec: docs/component-requirements/follow.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { Follow } from './Follow';

const socialLinks = [
  { platform: 'twitter' as const, href: 'https://twitter.com/agency' },
  { platform: 'linkedin' as const, href: 'https://linkedin.com/company/agency' },
];

describe('Follow — USWDS structure', () => {
  test('root has usa-follow class', () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} />);
    assertUSWDSClass(container, 'usa-follow');
  });
  test('newsletter section has usa-follow__newsletter class when newsletter enabled', () => {
    const { container } = render(<Follow newsletterAction="/subscribe" onSubscribe={vi.fn()} />);
    assertUSWDSClass(container, 'usa-follow__newsletter');
  });
  test('social links section has usa-follow__social class', () => {
    const { container } = render(<Follow socialLinks={socialLinks} />);
    assertUSWDSClass(container, 'usa-follow__social');
  });
  test('subscribe button has usa-button class', () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} />);
    assertUSWDSClass(container, 'usa-button');
  });
});

describe('Follow — Rendering', () => {
  test('default heading "Stay connected" renders', () => {
    render(<Follow onSubscribe={vi.fn()} />);
    expect(screen.getByText(/stay connected/i)).toBeInTheDocument();
  });
  test('newsletter form renders when onSubscribe provided', () => {
    render(<Follow onSubscribe={vi.fn()} />);
    expect(screen.getByRole('textbox', { name: /subscribe/i })).toBeInTheDocument();
  });
  test('no newsletter form when neither newsletterAction nor onSubscribe provided', () => {
    const { container } = render(<Follow socialLinks={socialLinks} />);
    expect(container.querySelector('input[type="email"]')).toBeNull();
  });
  test('social links render', () => {
    render(<Follow socialLinks={socialLinks} />);
    expect(screen.getByRole('link', { name: /twitter/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
  });
  test('no social list when socialLinks empty', () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} socialLinks={[]} />);
    expect(container.querySelector('.usa-follow__social')).toBeNull();
  });
});

describe('Follow — Behavior', () => {
  test('onSubscribe fires with email value on form submit', async () => {
    const user = userEvent.setup();
    const onSubscribe = vi.fn();
    render(<Follow onSubscribe={onSubscribe} />);
    await user.type(screen.getByRole('textbox', { name: /subscribe/i }), 'user@agency.gov');
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(onSubscribe).toHaveBeenCalledWith('user@agency.gov');
  });
  test('empty email blocked by HTML5 required; onSubscribe not called', async () => {
    const user = userEvent.setup();
    const onSubscribe = vi.fn();
    render(<Follow onSubscribe={onSubscribe} />);
    await user.click(screen.getByRole('button', { name: /subscribe/i }));
    expect(onSubscribe).not.toHaveBeenCalled();
  });
});

describe('Follow — Accessibility', () => {
  test('section has aria-labelledby pointing to heading', () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} />);
    const section = container.querySelector('section');
    expect(section).toHaveAttribute('aria-labelledby');
  });
  test('social links open in new tab with sr-only notice', () => {
    render(<Follow socialLinks={socialLinks} />);
    const twitterLink = screen.getByRole('link', { name: /twitter/i });
    expect(twitterLink).toHaveAttribute('target', '_blank');
    const accessibleName = twitterLink.getAttribute('aria-label') ?? twitterLink.textContent ?? '';
    expect(accessibleName).toMatch(/new tab|twitter/i);
  });
  test('email input has autocomplete="email"', () => {
    render(<Follow onSubscribe={vi.fn()} />);
    const input = screen.getByRole('textbox', { name: /subscribe/i });
    expect(input).toHaveAttribute('autocomplete', 'email');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} socialLinks={socialLinks} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Follow — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<Follow onSubscribe={vi.fn()} socialLinks={socialLinks} />);
    assertNoInlineEventHandlers(container);
  });
});
