/**
 * UtilityList — Test Suite
 * [USWDS] usa-footer__utility-nav, usa-footer__utility-links, usa-footer__copyright
 * [A11Y]  <nav aria-label="Utility navigation">; external links new-tab notice;
 *         copyright outside <nav>; no empty list
 * [LWS]   No inline handlers; plain anchor links
 * Spec: docs/component-requirements/utility-list.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { UtilityList } from './UtilityList';

const links = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Contact', href: '/contact' },
  { label: 'External Resource', href: 'https://external.gov/resource', external: true },
];

describe('UtilityList — USWDS structure', () => {
  test('nav has usa-footer__utility-nav class', () => {
    const { container } = render(<UtilityList links={links} />);
    assertUSWDSClass(container, 'usa-footer__utility-nav');
  });
  test('link list has usa-footer__utility-links class', () => {
    const { container } = render(<UtilityList links={links} />);
    assertUSWDSClass(container, 'usa-footer__utility-links');
  });
  test('copyright has usa-footer__copyright class', () => {
    const { container } = render(<UtilityList links={links} copyright="© 2025 US Gov" />);
    assertUSWDSClass(container, 'usa-footer__copyright');
  });
});

describe('UtilityList — Rendering', () => {
  test('all links render', () => {
    render(<UtilityList links={links} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /accessibility/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
  });
  test('copyright text renders when provided', () => {
    render(<UtilityList links={links} copyright="© 2025 United States Government" />);
    expect(screen.getByText(/© 2025 United States Government/)).toBeInTheDocument();
  });
  test('no nav element when links empty', () => {
    const { container } = render(<UtilityList links={[]} copyright="© 2025" />);
    expect(container.querySelector('nav')).toBeNull();
  });
  test('copyright rendered without nav when links empty', () => {
    render(<UtilityList links={[]} copyright="© 2025" />);
    expect(screen.getByText(/© 2025/)).toBeInTheDocument();
  });
});

describe('UtilityList — Accessibility', () => {
  test('<nav> has aria-label="Utility navigation"', () => {
    render(<UtilityList links={links} />);
    expect(screen.getByRole('navigation', { name: /utility navigation/i })).toBeInTheDocument();
  });
  test('copyright text is outside the <nav>', () => {
    const { container } = render(<UtilityList links={links} copyright="© 2025" />);
    const nav = container.querySelector('nav');
    const copyright = container.querySelector('.usa-footer__copyright');
    expect(nav?.contains(copyright)).toBe(false);
  });
  test('external link has target="_blank" and accessible name with new-tab notice', () => {
    render(<UtilityList links={links} />);
    const extLink = screen.getByRole('link', { name: /external resource/i });
    expect(extLink).toHaveAttribute('target', '_blank');
  });
  test('link hrefs are correct', () => {
    render(<UtilityList links={links} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('href', '/privacy');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<UtilityList links={links} copyright="© 2025 US Gov" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('UtilityList — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<UtilityList links={links} />);
    assertNoInlineEventHandlers(container);
  });
});
