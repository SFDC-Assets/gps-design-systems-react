/**
 * TrendingServices — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-trending-services, usa-trending-services__list,
 *            usa-trending-services__item, usa-trending-services__rank,
 *            usa-trending-services__skeleton
 *   [A11Y]   <ol> ordered list; aria-busy on loading; skeleton aria-hidden;
 *            rank sr-only prefix; heading aria-labelledby; link purpose
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/trending-services.md
 *
 * HOW TO IMPLEMENT: Create TrendingServices.tsx in this directory. The component
 * renders a ranked list of popular services as an <ol> (order is meaningful).
 * Items are truncated by maxItems. In loading state, skeleton rows are shown
 * with aria-busy="true". When showRanks=true, rank badges display with sr-only
 * "Rank N: " prefix before each link text. Empty items show heading only, no list.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/trending-services.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create TrendingServices.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { TrendingServices } from './TrendingServices';

const mockItems = [
  { label: 'Renew your license', href: '/renew-license' },
  { label: 'Register a vehicle', href: '/register-vehicle' },
  { label: 'Apply for benefits', href: '/apply-benefits' },
  { label: 'File taxes', href: '/file-taxes' },
  { label: 'Check permit status', href: '/permit-status' },
  { label: 'Update address', href: '/update-address' },
  { label: 'Request records', href: '/request-records' },
  { label: 'Schedule appointment', href: '/schedule' },
  { label: 'Pay fine', href: '/pay-fine' },
  { label: 'Report issue', href: '/report' },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('TrendingServices — USWDS class names', () => {
  test('root element has usa-trending-services class', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} />
    );
    assertUSWDSClass(container, 'usa-trending-services');
  });

  test('list has usa-trending-services__list class', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} />
    );
    assertUSWDSClass(container, 'usa-trending-services__list');
  });

  test('each item has usa-trending-services__item class', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 3)} />
    );
    const items = container.querySelectorAll('.usa-trending-services__item');
    expect(items).toHaveLength(3);
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('TrendingServices — Rendering', () => {
  test('root is <ol> (order is meaningful)', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} />
    );
    const ol = container.querySelector('ol');
    expect(ol).toBeInTheDocument();
  });

  test('5 items with labels and hrefs render as links', () => {
    render(<TrendingServices items={mockItems.slice(0, 5)} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(5);
    expect(links[0]).toHaveAttribute('href', '/renew-license');
    expect(links[0]).toHaveTextContent('Renew your license');
  });

  test('maxItems=5 with 10 items: only first 5 rendered', () => {
    render(<TrendingServices items={mockItems} maxItems={5} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(5);
    expect(screen.queryByText('Update address')).not.toBeInTheDocument();
  });

  test('description text visible when provided on item', () => {
    const itemsWithDesc = [
      { label: 'Renew your license', href: '/renew', description: 'Renew in under 5 minutes' },
    ];
    render(<TrendingServices items={itemsWithDesc} />);
    expect(screen.getByText('Renew in under 5 minutes')).toBeInTheDocument();
  });

  test('heading renders', () => {
    render(<TrendingServices items={mockItems.slice(0, 3)} heading="Popular Services" />);
    expect(screen.getByText('Popular Services')).toBeInTheDocument();
  });
});

// ─── Rank Badges ───────────────────────────────────────────────────────────

describe('TrendingServices — Rank badges', () => {
  test('showRanks=true: rank badges visible', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 3)} showRanks />
    );
    // Rank badges should show numbers
    expect(container.textContent).toContain('1');
    expect(container.textContent).toContain('2');
    expect(container.textContent).toContain('3');
  });

  test('showRanks=true: sr-only "Rank 1: " prefix before first link text', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 3)} showRanks />
    );
    const srOnly = container.querySelector('.usa-sr-only');
    expect(srOnly).toBeInTheDocument();
    expect(srOnly).toHaveTextContent(/Rank 1/i);
  });

  test('showRanks=false (default): no rank badges', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 3)} />
    );
    expect(container.querySelector('.usa-trending-services__rank')).toBeNull();
  });
});

// ─── Loading State ─────────────────────────────────────────────────────────

describe('TrendingServices — Loading state', () => {
  test('loading=true: skeleton rows rendered', () => {
    const { container } = render(
      <TrendingServices items={[]} loading maxItems={5} />
    );
    assertUSWDSClass(container, 'usa-trending-services__skeleton');
  });

  test('loading=true: aria-busy="true" on list', () => {
    const { container } = render(
      <TrendingServices items={[]} loading maxItems={5} />
    );
    const list = container.querySelector('ol');
    expect(list).toHaveAttribute('aria-busy', 'true');
  });

  test('loading=false: real items shown, no skeletons', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 3)} loading={false} />
    );
    expect(screen.getAllByRole('link')).toHaveLength(3);
    expect(container.querySelector('.usa-trending-services__skeleton')).toBeNull();
  });
});

// ─── Empty State ───────────────────────────────────────────────────────────

describe('TrendingServices — Empty state', () => {
  test('empty items array: no <ol> in DOM', () => {
    const { container } = render(
      <TrendingServices items={[]} />
    );
    expect(container.querySelector('ol')).toBeNull();
  });

  test('empty items array: heading still rendered', () => {
    render(<TrendingServices items={[]} heading="Trending" />);
    expect(screen.getByText('Trending')).toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('TrendingServices — Accessibility', () => {
  test('axe: zero violations — default state', async () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} heading="Trending Services" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with ranks', async () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} heading="Trending" showRanks />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — loading state', async () => {
    const { container } = render(
      <TrendingServices items={[]} loading heading="Trending" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('TrendingServices — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <TrendingServices items={mockItems.slice(0, 5)} />
    );
    assertNoScriptInjection(container);
  });
});
