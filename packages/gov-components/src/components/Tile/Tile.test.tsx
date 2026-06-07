/**
 * Tile — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-tile, usa-tile__link, usa-tile__title, usa-tile__description,
 *            usa-tile__icon, usa-tile__body, usa-tag, usa-tile--horizontal
 *   [A11Y]   Single <a> surface; aria-disabled on disabled tile; icon aria-hidden;
 *            external link announced; keyboard navigability; WCAG 2.4.4 link purpose
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/tile.md
 *
 * HOW TO IMPLEMENT: Create Tile.tsx in this directory. The component renders a
 * large interactive navigation tile where the entire surface is a single link.
 * The tile contains an icon/pictogram (decorative), a title (accessible name),
 * an optional description, and an optional tag badge. When disabled, renders as
 * a <div> with aria-disabled="true" instead of <a>. When external, adds
 * target="_blank" and announces "opens in a new tab" to screen readers.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/tile.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Tile.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Tile } from './Tile';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Tile — USWDS class names', () => {
  test('root element has usa-tile class', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertRootClass(container, 'usa-tile');
  });

  test('link element has usa-tile__link class', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertUSWDSClass(container, 'usa-tile__link');
  });

  test('title element has usa-tile__title class', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertUSWDSClass(container, 'usa-tile__title');
  });

  test('description element has usa-tile__description class when provided', () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" description="Access your benefits" />
    );
    assertUSWDSClass(container, 'usa-tile__description');
  });

  test('horizontal=true applies usa-tile--horizontal modifier', () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" horizontal icon={<svg data-testid="icon" />} />
    );
    assertUSWDSClass(container, 'usa-tile--horizontal');
  });

  test('horizontal=false does not apply usa-tile--horizontal modifier', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertNoUSWDSClass(container, 'usa-tile--horizontal');
  });

  test('tag renders with usa-tag class', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" tag="New" />);
    assertUSWDSClass(container, 'usa-tag');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Tile — Rendering', () => {
  test('full tile surface is a single <a> element', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    const links = container.querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/benefits');
  });

  test('no nested links inside the tile', () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" description="Details" tag="New" />
    );
    const links = container.querySelectorAll('a');
    expect(links).toHaveLength(1);
  });

  test('title text is rendered', () => {
    render(<Tile title="Emergency Services" href="/emergency" />);
    expect(screen.getByText('Emergency Services')).toBeInTheDocument();
  });

  test('description renders below title when provided', () => {
    render(<Tile title="Benefits" href="/benefits" description="Access your benefits" />);
    expect(screen.getByText('Access your benefits')).toBeInTheDocument();
  });

  test('description absent when prop omitted', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    expect(container.querySelector('.usa-tile__description')).toBeNull();
  });

  test('tag badge renders when provided', () => {
    render(<Tile title="Benefits" href="/benefits" tag="New" />);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  test('icon renders when provided', () => {
    render(<Tile title="Benefits" href="/benefits" icon={<svg data-testid="tile-icon" />} />);
    expect(screen.getByTestId('tile-icon')).toBeInTheDocument();
  });
});

// ─── Disabled State ────────────────────────────────────────────────────────

describe('Tile — Disabled state', () => {
  test('disabled tile renders as <div> not <a>', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" disabled />);
    const root = container.firstElementChild!;
    expect(root.tagName.toLowerCase()).toBe('div');
    expect(container.querySelector('a')).toBeNull();
  });

  test('disabled tile has aria-disabled="true"', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" disabled />);
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('aria-disabled', 'true');
  });

  test('disabled tile has no href attribute', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" disabled />);
    const root = container.firstElementChild!;
    expect(root).not.toHaveAttribute('href');
  });
});

// ─── External Link ─────────────────────────────────────────────────────────

describe('Tile — External link', () => {
  test('external=true adds target="_blank" on link', () => {
    const { container } = render(
      <Tile title="External Site" href="https://external.gov" external />
    );
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('target', '_blank');
  });

  test('external=true: accessible name includes "opens in a new tab"', () => {
    render(<Tile title="External Site" href="https://external.gov" external />);
    const link = screen.getByRole('link');
    const accessibleName =
      link.getAttribute('aria-label') || link.textContent || '';
    expect(accessibleName.toLowerCase()).toContain('opens in a new tab');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Tile — Accessibility', () => {
  test('icon has aria-hidden="true"', () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" icon={<svg data-testid="icon" />} />
    );
    const iconWrapper = container.querySelector('.usa-tile__icon');
    expect(iconWrapper).toHaveAttribute('aria-hidden', 'true');
  });

  test('title provides the accessible name of the link', () => {
    render(<Tile title="Emergency Services" href="/emergency" />);
    const link = screen.getByRole('link', { name: /Emergency Services/i });
    expect(link).toBeInTheDocument();
  });

  test('tag content is included in the link context', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" tag="New" />);
    // The tag should be inside the link (or associated via aria) so it's part of the context
    const link = container.querySelector('a');
    expect(link?.textContent).toContain('New');
  });

  test('keyboard: Enter on focused link navigates (link is focusable)', async () => {
    const user = userEvent.setup();
    render(<Tile title="Benefits" href="/benefits" />);
    const link = screen.getByRole('link', { name: /Benefits/i });
    link.focus();
    expect(document.activeElement).toBe(link);
    // Enter on a native <a> triggers navigation — no JS handler needed
    // We verify the link is focusable and receives keyboard events
    await user.keyboard('{Enter}');
    expect(link).toHaveAttribute('href', '/benefits');
  });

  test('axe: zero violations — enabled state', async () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" description="Access your benefits" tag="New" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — disabled state', async () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" disabled />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — external link', async () => {
    const { container } = render(
      <Tile title="External Site" href="https://external.gov" external />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Tile — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    assertNoScriptInjection(container);
  });
});

// ─── Security (href sanitization) ─────────────────────────────────────────

describe('Tile — href security (SEC-4)', () => {
  test('[SEC-4A] javascript: href is blocked — link renders href="#"', () => {
    const { container } = render(<Tile title="Benefits" href="javascript:void(0)" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4A] mixed-case JaVaScRiPt: href bypass is blocked', () => {
    const { container } = render(<Tile title="Benefits" href="JaVaScRiPt:alert(1)" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4D] safe https:// href passes through unchanged', () => {
    const { container } = render(<Tile title="Benefits" href="https://example.gov" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://example.gov');
  });

  test('[SEC-4D] relative /services/apply href passes through unchanged', () => {
    const { container } = render(<Tile title="Benefits" href="/services/apply" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/services/apply');
  });
});

// ─── Additional QA / A11y (augmented) ─────────────────────────────────────

describe('Tile — QA edge cases', () => {
  test('[QA-DIS] disabled tile has no href attribute — not even "#"', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" disabled />);
    const root = container.firstElementChild!;
    expect(root).not.toHaveAttribute('href');
    expect(root.tagName.toLowerCase()).toBe('div');
  });

  test('[QA-EXT] external=true sets both target="_blank" and rel="noopener noreferrer"', () => {
    const { container } = render(
      <Tile title="External Site" href="https://external.gov" external />
    );
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('[QA-PICT] pictogram icon wrapper has aria-hidden="true"', () => {
    const { container } = render(
      <Tile title="Benefits" href="/benefits" pictogram={<svg data-testid="pict" />} />
    );
    const iconWrapper = container.querySelector('.usa-tile__icon');
    expect(iconWrapper).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('Tile — A11y (augmented)', () => {
  test('[SC-2.1.1] enabled tile link has no tabIndex="-1" (keyboard reachable)', () => {
    const { container } = render(<Tile title="Benefits" href="/benefits" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('tabindex')).not.toBe('-1');
  });

  test('[A11Y-EL] external tile visually-hidden text announces "(opens in a new tab)"', () => {
    const { container } = render(
      <Tile title="External Site" href="https://external.gov" external />
    );
    const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
    expect(srOnly).not.toBeNull();
    expect(srOnly!.textContent?.toLowerCase()).toMatch(/opens in a new tab/);
  });
});
