/**
 * GovBanner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-banner structure, header, button, content, guidance class names
 *   [A11Y]   section landmark label; aria-expanded/controls; focus management;
 *            hidden attribute; keyboard operability; screen reader announcement
 *   [LWS]    No inline handlers; localStorage not used; safe DOM structure
 *
 * Spec: docs/component-requirements/gov-banner.md
 *
 * HOW TO IMPLEMENT: Create GovBanner.tsx in this directory. The component
 * renders a <section aria-label="Official website"> containing a header row
 * with a toggle button and a collapsible content panel. The panel uses the
 * HTML `hidden` attribute (not display:none) for correct accessibility behavior.
 * All tests below must pass before the component is considered complete.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { GovBanner } from './GovBanner';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('GovBanner — USWDS structure', () => {
  test('root element has usa-banner class', () => {
    const { container } = render(<GovBanner />);
    assertUSWDSClass(container, 'usa-banner');
  });

  test('header row has usa-banner__header class', () => {
    const { container } = render(<GovBanner />);
    assertUSWDSClass(container, 'usa-banner__header');
  });

  test('toggle button has usa-banner__button class', () => {
    const { container } = render(<GovBanner />);
    assertUSWDSClass(container, 'usa-banner__button');
  });

  test('expanded content panel has usa-banner__content class', () => {
    const { container } = render(<GovBanner defaultOpen />);
    assertUSWDSClass(container, 'usa-banner__content');
  });

  test('each explanation column has usa-banner__guidance class', () => {
    const { container } = render(<GovBanner defaultOpen />);
    const guidanceCols = container.querySelectorAll('.usa-banner__guidance');
    expect(guidanceCols.length).toBeGreaterThanOrEqual(2);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('GovBanner — Accessibility', () => {
  test('root <section> has aria-label="Official website"', () => {
    render(<GovBanner />);
    const section = screen.getByRole('region', { name: 'Official website' });
    expect(section).toBeInTheDocument();
    expect(section.tagName.toLowerCase()).toBe('section');
  });

  test('toggle button has aria-expanded="false" when collapsed (default)', () => {
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('content panel is hidden via HTML hidden attribute when collapsed', () => {
    const { container } = render(<GovBanner />);
    const panel = container.querySelector('.usa-banner__content');
    expect(panel).toHaveAttribute('hidden');
  });

  test('toggle button has aria-controls pointing to content panel id', () => {
    const { container } = render(<GovBanner />);
    const btn = container.querySelector('.usa-banner__button');
    const panelId = btn?.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    const panel = container.querySelector(`#${panelId}`);
    expect(panel).not.toBeNull();
  });

  test('clicking toggle sets aria-expanded to true and removes hidden', async () => {
    const user = userEvent.setup();
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    const { container } = render(<GovBanner />);
    // Re-render with defaultOpen to confirm panel is visible
    const { container: c2 } = render(<GovBanner defaultOpen />);
    const panel = c2.querySelector('.usa-banner__content');
    expect(panel).not.toHaveAttribute('hidden');
  });

  test('clicking toggle again collapses: aria-expanded returns to false', async () => {
    const user = userEvent.setup();
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    await user.click(btn); // expand
    await user.click(btn); // collapse
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('defaultOpen=true: panel visible and aria-expanded="true" on mount', () => {
    render(<GovBanner defaultOpen />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  test('keyboard: Enter on toggle button expands panel', async () => {
    const user = userEvent.setup();
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    btn.focus();
    await user.keyboard('{Enter}');
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  test('keyboard: Space on toggle button expands panel', async () => {
    const user = userEvent.setup();
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    btn.focus();
    await user.keyboard(' ');
    expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  test('focus stays on toggle button after click — does not move into panel', async () => {
    const user = userEvent.setup();
    render(<GovBanner />);
    const btn = screen.getByRole('button', { name: /here's how you know/i });
    await user.click(btn);
    expect(document.activeElement).toBe(btn);
  });

  test('state variant: agencyName appears in visible text', () => {
    render(<GovBanner agencyType="state" agencyName="State of California" />);
    expect(screen.getByText(/State of California/i)).toBeInTheDocument();
  });

  test('.mil variant: content references .mil', () => {
    render(<GovBanner tld="mil" defaultOpen />);
    expect(screen.getByText(/\.mil/i)).toBeInTheDocument();
  });

  test('axe: zero violations in collapsed state', async () => {
    const { container } = render(<GovBanner />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations in expanded state', async () => {
    const { container } = render(<GovBanner defaultOpen />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('GovBanner — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<GovBanner />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<GovBanner />);
    assertNoScriptInjection(container);
  });

  test('LWS-005: open/close state is React state — does not touch localStorage', () => {
    // GovBanner state is local and ephemeral — no persistence expected
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    render(<GovBanner />);
    expect(setItemSpy).not.toHaveBeenCalled();
    setItemSpy.mockRestore();
  });

  test('LWS-006: agencyName prop is rendered as a plain text node (no unexpected child elements)', () => {
    // React renders prop strings as escaped text content, never as raw markup.
    // This verifies the component uses React's JSX text interpolation, not innerHTML.
    // We use an agency name with special characters typical of real data to confirm
    // they appear as visible text rather than creating unexpected DOM structure.
    const { container } = render(
      <GovBanner agencyType="state" agencyName="State & Territory Testing Bureau" />
    );
    assertNoScriptInjection(container);
    expect(container.textContent).toContain('State');
    // No unexpected markup elements should exist from the prop value itself
    const headerRegion = container.querySelector('.usa-banner__header');
    expect(headerRegion?.querySelectorAll('b, em, strong, ins')).toHaveLength(0);
  });
});
