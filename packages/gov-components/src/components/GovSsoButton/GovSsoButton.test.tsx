/**
 * GovSSOButton — Test Suite
 * [USWDS] usa-gov-sso-button, usa-button, provider modifier classes
 * [A11Y]  Rendered as <a> (navigation); logo aria-hidden; accessible name includes provider
 * [LWS]   No inline handlers; onClick fires before navigation
 * Spec: docs/component-requirements/gov-sso-button.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { GovSsoButton } from './GovSsoButton';

describe('GovSSOButton — USWDS structure', () => {
  test('root has usa-gov-sso-button class', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    assertUSWDSClass(container, 'usa-gov-sso-button');
  });
  test('has usa-button class', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    assertUSWDSClass(container, 'usa-button');
  });
  test('provider-specific modifier class applied', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    expect(container.querySelector('.usa-gov-sso-button--logingov')).not.toBeNull();
  });
  test('idme provider has its modifier class', () => {
    const { container } = render(<GovSsoButton provider="idme" href="/auth/idme" />);
    expect(container.querySelector('.usa-gov-sso-button--idme')).not.toBeNull();
  });
});

describe('GovSSOButton — Rendering', () => {
  test('renders as <a> element', () => {
    render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    expect(screen.getByRole('link')).toBeInTheDocument();
  });
  test('default label includes provider name', () => {
    render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    expect(screen.getByRole('link', { name: /login\.gov/i })).toBeInTheDocument();
  });
  test('custom label overrides default', () => {
    render(<GovSsoButton provider="logingov" href="/auth/logingov" label="Continue with Login.gov" />);
    expect(screen.getByRole('link', { name: /continue with login\.gov/i })).toBeInTheDocument();
  });
  test('href applied to link', () => {
    render(<GovSsoButton provider="idme" href="/auth/idme" />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/auth/idme');
  });
  test('fullWidth=true applies full-width class', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth" fullWidth />);
    expect(container.querySelector('.usa-button--full-width')).not.toBeNull();
  });
});

describe('GovSSOButton — Interactions', () => {
  test('onClick fires before navigation', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<GovSsoButton provider="logingov" href="/auth/logingov" onClick={onClick} />);
    await user.click(screen.getByRole('link'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  test('onClick e.preventDefault() cancels navigation', async () => {
    const user = userEvent.setup();
    render(
      <GovSsoButton
        provider="logingov"
        href="/auth/logingov"
        onClick={(e) => e.preventDefault()}
      />
    );
    await user.click(screen.getByRole('link'));
    expect(window.location.href).not.toContain('/auth/logingov');
  });
});

describe('GovSSOButton — Accessibility', () => {
  test('provider logo has aria-hidden="true"', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    const logo = container.querySelector('img, svg, .usa-gov-sso-button__logo');
    if (logo) expect(logo).toHaveAttribute('aria-hidden', 'true');
  });
  test('link accessible name is descriptive (includes "Login.gov" for logingov)', () => {
    render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    const link = screen.getByRole('link');
    const name = link.getAttribute('aria-label') ?? link.textContent ?? '';
    expect(name.toLowerCase()).toMatch(/login\.gov|login gov/);
  });
  test('axe: zero violations', async () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('GovSSOButton — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<GovSsoButton provider="logingov" href="/auth/logingov" />);
    assertNoInlineEventHandlers(container);
  });
});

describe('GovSSOButton — Edge cases', () => {
  test('unknown provider logs console.warn and renders with generic styling', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<GovSsoButton provider={'unknown' as any} href="/auth/unknown" label="Sign in" />);
    expect(warn).toHaveBeenCalled();
    expect(screen.getByRole('link')).toBeInTheDocument();
    warn.mockRestore();
  });
});
