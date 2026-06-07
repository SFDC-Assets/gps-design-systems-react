/**
 * CaseCard — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-card, usa-card--case, usa-card__header, usa-card__heading,
 *            usa-card__body, usa-case-card__meta, usa-card__footer
 *   [A11Y]   Case number as link; StatusBadge; <time datetime>; parties <dl>;
 *            action labeling; max 2 actions; WCAG 2.4.6
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/case-card.md
 *
 * HOW TO IMPLEMENT: Create CaseCard.tsx in this directory. The component renders
 * a structured card for case management: prominent case number (optionally linked),
 * status badge, case type, submitted and last-updated dates using <time> elements,
 * optional parties as <dl>, and up to 2 action buttons at the card bottom.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/case-card.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create CaseCard.tsx alongside this file. All tests below will fail.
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
import { CaseCard } from './CaseCard';

const baseProps = {
  caseNumber: 'CASE-2025-00456',
  caseType: 'Permit Application',
  status: 'In Review' as const,
  submittedDate: '2025-05-15',
};

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('CaseCard — USWDS class names', () => {
  test('root element has usa-card class', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    assertUSWDSClass(container, 'usa-card');
  });

  test('root element has usa-card--case modifier', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    assertUSWDSClass(container, 'usa-card--case');
  });

  test('header section has usa-card__header class', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    assertUSWDSClass(container, 'usa-card__header');
  });

  test('case number has usa-card__heading class', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    assertUSWDSClass(container, 'usa-card__heading');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('CaseCard — Rendering', () => {
  test('case number is prominently displayed', () => {
    render(<CaseCard {...baseProps} />);
    expect(screen.getByText('CASE-2025-00456')).toBeInTheDocument();
  });

  test('case number links to href when provided', () => {
    render(<CaseCard {...baseProps} href="/cases/456" />);
    const link = screen.getByRole('link', { name: /CASE-2025-00456/i });
    expect(link).toHaveAttribute('href', '/cases/456');
  });

  test('case number is plain text when href not provided', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    expect(screen.getByText('CASE-2025-00456')).toBeInTheDocument();
    // No link wrapping the case number
    const heading = container.querySelector('.usa-card__heading');
    expect(heading?.querySelector('a')).toBeNull();
  });

  test('StatusBadge shown with correct status', () => {
    render(<CaseCard {...baseProps} />);
    expect(screen.getByText('In Review')).toBeInTheDocument();
  });

  test('submittedDate renders with <time datetime>', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    const timeEl = container.querySelector('time[datetime="2025-05-15"]');
    expect(timeEl).toBeInTheDocument();
  });

  test('lastUpdatedDate renders with <time datetime> when provided', () => {
    const { container } = render(
      <CaseCard {...baseProps} lastUpdatedDate="2025-06-01" />
    );
    const timeEl = container.querySelector('time[datetime="2025-06-01"]');
    expect(timeEl).toBeInTheDocument();
  });

  test('no lastUpdated section when lastUpdatedDate omitted', () => {
    render(<CaseCard {...baseProps} />);
    expect(screen.queryByText(/last updated/i)).not.toBeInTheDocument();
  });

  test('parties rendered as <dl> with role/name pairs', () => {
    const { container } = render(
      <CaseCard
        {...baseProps}
        parties={[
          { role: 'Applicant', name: 'Jane Smith' },
          { role: 'Case worker', name: 'Bob Jones' },
        ]}
      />
    );
    const dl = container.querySelectorAll('dl');
    expect(dl.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Applicant')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Case worker')).toBeInTheDocument();
    expect(screen.getByText('Bob Jones')).toBeInTheDocument();
  });
});

// ─── Actions ───────────────────────────────────────────────────────────────

describe('CaseCard — Actions', () => {
  test('actions render at card bottom', () => {
    render(
      <CaseCard
        {...baseProps}
        actions={[{ label: 'Upload document', href: '/upload' }]}
      />
    );
    const link = screen.getByRole('link', { name: /Upload document/i });
    expect(link).toHaveAttribute('href', '/upload');
  });

  test('action onClick fires callback', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <CaseCard
        {...baseProps}
        actions={[{ label: 'View decision', onClick }]}
      />
    );
    const button = screen.getByText('View decision');
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('max 2 actions: 3rd action omitted', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <CaseCard
        {...baseProps}
        actions={[
          { label: 'Action 1', onClick: vi.fn() },
          { label: 'Action 2', onClick: vi.fn() },
          { label: 'Action 3', onClick: vi.fn() },
        ]}
      />
    );
    expect(screen.getByText('Action 1')).toBeInTheDocument();
    expect(screen.getByText('Action 2')).toBeInTheDocument();
    expect(screen.queryByText('Action 3')).not.toBeInTheDocument();
    consoleSpy.mockRestore();
  });

  test('3 actions fires console.warn', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <CaseCard
        {...baseProps}
        actions={[
          { label: 'A1', onClick: vi.fn() },
          { label: 'A2', onClick: vi.fn() },
          { label: 'A3', onClick: vi.fn() },
        ]}
      />
    );
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('CaseCard — Accessibility', () => {
  test('axe: zero violations — full card', async () => {
    const { container } = render(
      <CaseCard
        {...baseProps}
        href="/cases/456"
        lastUpdatedDate="2025-06-01"
        parties={[{ role: 'Applicant', name: 'Jane Smith' }]}
        actions={[{ label: 'Upload', href: '/upload' }]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — minimal card', async () => {
    const { container } = render(<CaseCard {...baseProps} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('CaseCard — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <CaseCard {...baseProps} actions={[{ label: 'Act', onClick: vi.fn() }]} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<CaseCard {...baseProps} />);
    assertNoScriptInjection(container);
  });
});
