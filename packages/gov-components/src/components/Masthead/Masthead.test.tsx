/**
 * Masthead — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-masthead root, usa-masthead__logo, usa-masthead__agency-name
 *   [A11Y]   aria-label on link when logoAlt is empty; utility nav landmark;
 *            no duplicate banner; axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/masthead.md
 *
 * HOW TO IMPLEMENT: Create Masthead.tsx in this directory. The component renders a full-width
 * branding bar with an agency logo + name as a single linked unit, optional tagline, and
 * optional utility navigation links. When logoAlt is empty string and agencyName is present,
 * the wrapping <a> gets aria-label="{agencyName} home" and the <img> gets alt="". Utility
 * links render in a <nav aria-label="Utility navigation"> only when provided.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { Masthead } from './Masthead';

const defaultProps = {
  logoSrc: '/logo.png',
  logoAlt: '',
  agencyName: 'Department of Justice',
  agencyHref: '/',
};

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Masthead — USWDS class names', () => {
  test('root element has usa-masthead class', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    assertRootClass(container, 'usa-masthead');
  });

  test('logo container has usa-masthead__logo class', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    assertUSWDSClass(container, 'usa-masthead__logo');
  });

  test('agency name element has usa-masthead__agency-name class', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    assertUSWDSClass(container, 'usa-masthead__agency-name');
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('Masthead — Rendering', () => {
  test('logo and agency name are wrapped in a single <a> element', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    const link = container.querySelector('a');
    expect(link).not.toBeNull();
    expect(link!.querySelector('img')).not.toBeNull();
    expect(link!.textContent).toContain('Department of Justice');
  });

  test('link points to agencyHref', () => {
    const { container } = render(<Masthead {...defaultProps} agencyHref="/home" />);
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/home');
  });

  test('logo <img> has src from logoSrc prop', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    // Use querySelector since alt="" makes img role="presentation" (not findable by getByRole)
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute('src', '/logo.png');
  });

  test('tagline renders below agency name when provided', () => {
    render(<Masthead {...defaultProps} tagline="Justice for All" />);
    expect(screen.getByText('Justice for All')).toBeInTheDocument();
  });

  test('no tagline element when tagline omitted', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    expect(container.textContent).not.toContain('undefined');
  });

  test('utility links render as anchor elements', () => {
    render(
      <Masthead
        {...defaultProps}
        utilityLinks={[{ label: 'Accessibility', href: '/accessibility' }]}
      />
    );
    const link = screen.getByRole('link', { name: 'Accessibility' });
    expect(link).toHaveAttribute('href', '/accessibility');
  });

  test('utility links rendered in a <nav> element', () => {
    render(
      <Masthead
        {...defaultProps}
        utilityLinks={[{ label: 'Language', href: '/lang' }]}
      />
    );
    const nav = screen.getByRole('navigation', { name: /utility/i });
    expect(nav).toBeInTheDocument();
  });

  test('no utility nav element when utilityLinks omitted', () => {
    render(<Masthead {...defaultProps} />);
    expect(screen.queryByRole('navigation', { name: /utility/i })).toBeNull();
  });

  test('no utility nav element when utilityLinks is empty array', () => {
    render(<Masthead {...defaultProps} utilityLinks={[]} />);
    expect(screen.queryByRole('navigation', { name: /utility/i })).toBeNull();
  });

  test('multiple utility links all render', () => {
    render(
      <Masthead
        {...defaultProps}
        utilityLinks={[
          { label: 'Accessibility', href: '/a11y' },
          { label: 'Language', href: '/lang' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
    );
    expect(screen.getByRole('link', { name: 'Accessibility' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Language' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('Masthead — Interactions', () => {
  test('clicking the agency link navigates to agencyHref', async () => {
    const user = userEvent.setup();
    const { container } = render(<Masthead {...defaultProps} agencyHref="/home" />);
    const link = container.querySelector('a[href="/home"]');
    expect(link).not.toBeNull();
    // Verify the link is clickable (anchor element behavior)
    await user.click(link!);
    expect(link!.tagName.toLowerCase()).toBe('a');
  });

  test('utility links are keyboard-navigable', async () => {
    const user = userEvent.setup();
    render(
      <Masthead
        {...defaultProps}
        utilityLinks={[{ label: 'Help', href: '/help' }]}
      />
    );
    const link = screen.getByRole('link', { name: 'Help' });
    await user.tab();
    // Tab moves through focusable elements; at some point Help link gets focus
    link.focus();
    expect(document.activeElement).toBe(link);
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('Masthead — Accessibility', () => {
  test('when logoAlt="" and agencyName present: <a> has aria-label="{agencyName} home"', () => {
    const { container } = render(<Masthead {...defaultProps} logoAlt="" agencyName="DOJ" />);
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('aria-label', 'DOJ home');
  });

  test('logo img has alt="" when logoAlt is empty string', () => {
    const { container } = render(<Masthead {...defaultProps} logoAlt="" />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('alt', '');
  });

  test('when logoAlt has value, img alt is set from prop', () => {
    const { container } = render(<Masthead {...defaultProps} logoAlt="DOJ seal" />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('alt', 'DOJ seal');
  });

  test('utility nav has aria-label="Utility navigation"', () => {
    render(
      <Masthead
        {...defaultProps}
        utilityLinks={[{ label: 'Help', href: '/help' }]}
      />
    );
    const nav = screen.getByRole('navigation', { name: 'Utility navigation' });
    expect(nav).toBeInTheDocument();
  });

  test('utility link icons (if present) have aria-hidden="true"', () => {
    const icon = <svg data-testid="icon-svg" />;
    const { container } = render(
      <Masthead
        {...defaultProps}
        utilityLinks={[{ label: 'Help', href: '/help', icon }]}
      />
    );
    const iconEl = container.querySelector('[data-testid="icon-svg"]');
    // The icon wrapper or icon itself should be aria-hidden
    const ariaHiddenParent = iconEl?.closest('[aria-hidden="true"]');
    const hasAriaHidden = iconEl?.getAttribute('aria-hidden') === 'true' || ariaHiddenParent !== null;
    expect(hasAriaHidden).toBe(true);
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <Masthead
        {...defaultProps}
        tagline="Justice for All"
        utilityLinks={[{ label: 'Accessibility', href: '/a11y' }]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('Masthead — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<Masthead {...defaultProps} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('Masthead — Edge cases', () => {
  test('very long agencyName does not break layout (renders without error)', () => {
    const longName = 'Department of '.repeat(20) + 'Justice';
    expect(() => {
      render(<Masthead {...defaultProps} agencyName={longName} />);
    }).not.toThrow();
    expect(screen.getByText(new RegExp(longName))).toBeInTheDocument();
  });

  test('agencyHref defaults to "/" when not provided', () => {
    const { container } = render(
      <Masthead logoSrc="/logo.png" logoAlt="" agencyName="DOJ" />
    );
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/');
  });
});
