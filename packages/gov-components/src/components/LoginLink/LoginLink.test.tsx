/**
 * LoginLink — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-login-link root, usa-login-link__providers list
 *   [A11Y]   Provider icons have alt=""; recommended badge accessible; heading semantics;
 *            axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/login-link.md
 *
 * HOW TO IMPLEMENT: Create LoginLink.tsx in this directory. The component renders a heading
 * ("Sign in" by default), optional description, and a <ul> of identity provider links.
 * Each provider renders as an <a> with icon + label + optional description + chevron.
 * `returnTo` is URL-encoded and appended to each provider's href. Providers with
 * `recommended=true` show a usa-tag badge. Empty providers array renders no <ul>.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { LoginLink } from './LoginLink';

const providers = [
  {
    id: 'logingov',
    label: 'Login.gov',
    href: '/auth/logingov',
    iconSrc: '/icons/logingov.svg',
    description: 'Use your existing Login.gov account',
    recommended: true,
  },
  {
    id: 'idme',
    label: 'ID.me',
    href: '/auth/idme',
    iconSrc: '/icons/idme.svg',
    description: 'Verify with ID.me',
    recommended: false,
  },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('LoginLink — USWDS class names', () => {
  test('root element has usa-login-link class', () => {
    const { container } = render(<LoginLink providers={providers} />);
    assertRootClass(container, 'usa-login-link');
  });

  test('provider list has usa-login-link__providers class', () => {
    const { container } = render(<LoginLink providers={providers} />);
    assertUSWDSClass(container, 'usa-login-link__providers');
  });

  test('recommended provider shows usa-tag badge', () => {
    const { container } = render(<LoginLink providers={providers} />);
    assertUSWDSClass(container, 'usa-tag');
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('LoginLink — Rendering', () => {
  test('renders one <a> per provider in a <ul>', () => {
    render(<LoginLink providers={providers} />);
    const list = screen.getByRole('list');
    expect(list.tagName.toLowerCase()).toBe('ul');
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
  });

  test('provider label text is visible', () => {
    render(<LoginLink providers={providers} />);
    expect(screen.getByText('Login.gov')).toBeInTheDocument();
    expect(screen.getByText('ID.me')).toBeInTheDocument();
  });

  test('returnTo appended to each provider href as encoded query param', () => {
    render(<LoginLink providers={providers} returnTo="/dashboard" />);
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/auth/logingov?returnTo=%2Fdashboard');
    expect(links[1]).toHaveAttribute('href', '/auth/idme?returnTo=%2Fdashboard');
  });

  test('returnTo with special characters is URL-encoded', () => {
    render(<LoginLink providers={providers} returnTo="/path with spaces&key=val" />);
    const links = screen.getAllByRole('link');
    const href = links[0].getAttribute('href')!;
    expect(href).toContain('returnTo=');
    expect(href).toContain('%2Fpath');
    // Should be properly encoded
    expect(href).not.toContain(' ');
  });

  test('provider with recommended=true shows "Recommended" badge text', () => {
    render(<LoginLink providers={providers} />);
    expect(screen.getByText(/recommended/i)).toBeInTheDocument();
  });

  test('provider without recommended=true does not show badge', () => {
    const nonRecommended = [{ id: 'x', label: 'Provider X', href: '/auth/x' }];
    const { container } = render(<LoginLink providers={nonRecommended} />);
    expect(container.querySelector('.usa-tag')).toBeNull();
  });

  test('description text renders below provider label', () => {
    render(<LoginLink providers={providers} />);
    expect(screen.getByText('Use your existing Login.gov account')).toBeInTheDocument();
    expect(screen.getByText('Verify with ID.me')).toBeInTheDocument();
  });

  test('default heading "Sign in" renders when heading not provided', () => {
    render(<LoginLink providers={providers} />);
    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
  });

  test('custom heading renders when provided', () => {
    render(<LoginLink providers={providers} heading="Choose your provider" />);
    expect(screen.getByRole('heading', { name: /choose your provider/i })).toBeInTheDocument();
  });

  test('description prop renders introductory text', () => {
    render(
      <LoginLink providers={providers} description="Choose how you'd like to sign in." />
    );
    expect(screen.getByText("Choose how you'd like to sign in.")).toBeInTheDocument();
  });

  test('empty providers array: no <ul> rendered', () => {
    render(<LoginLink providers={[]} />);
    expect(screen.queryByRole('list')).toBeNull();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('LoginLink — Interactions', () => {
  test('clicking a provider link navigates to its href', async () => {
    const user = userEvent.setup();
    render(<LoginLink providers={providers} />);
    const link = screen.getByRole('link', { name: /login\.gov/i });
    await user.click(link);
    expect(link.tagName.toLowerCase()).toBe('a');
    expect(link).toHaveAttribute('href', '/auth/logingov');
  });

  test('Tab moves focus through each provider link in order', async () => {
    const user = userEvent.setup();
    render(<LoginLink providers={providers} />);
    const links = screen.getAllByRole('link');
    await user.tab();
    expect(links[0]).toHaveFocus();
    await user.tab();
    expect(links[1]).toHaveFocus();
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('LoginLink — Accessibility', () => {
  test('provider icon has alt="" (decorative; label provides accessible name)', () => {
    const { container } = render(<LoginLink providers={providers} />);
    const imgs = container.querySelectorAll('img');
    imgs.forEach((img) => {
      expect(img).toHaveAttribute('alt', '');
    });
  });

  test('each provider entry is an <a> element (navigation semantics)', () => {
    render(<LoginLink providers={providers} />);
    const links = screen.getAllByRole('link');
    links.forEach((link) => {
      expect(link.tagName.toLowerCase()).toBe('a');
    });
  });

  test('axe: zero violations', async () => {
    const { container } = render(<LoginLink providers={providers} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with returnTo', async () => {
    const { container } = render(
      <LoginLink providers={providers} returnTo="/dashboard" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with empty providers', async () => {
    const { container } = render(<LoginLink providers={[]} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('LoginLink — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<LoginLink providers={providers} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<LoginLink providers={providers} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('LoginLink — Edge cases', () => {
  test('single provider renders same as multiple (no special layout)', () => {
    const single = [{ id: 'x', label: 'Provider X', href: '/auth/x' }];
    render(<LoginLink providers={single} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('link', { name: /provider x/i })).toBeInTheDocument();
  });

  test('provider with no icon does not render empty img', () => {
    const noIcon = [{ id: 'x', label: 'Provider X', href: '/auth/x' }];
    const { container } = render(<LoginLink providers={noIcon} />);
    expect(container.querySelectorAll('img')).toHaveLength(0);
  });

  test('className prop is applied to root element', () => {
    const { container } = render(
      <LoginLink providers={providers} className="custom-class" />
    );
    expect(container.firstElementChild).toHaveClass('custom-class');
  });
});
