/**
 * ServiceListItem — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-service-list__item, usa-card__container, usa-service-list__title,
 *            usa-service-list__details, usa-alert usa-alert--error, usa-card__footer
 *   [A11Y]   <li> semantics; title link; <dl> pairs; role="alert" for critical;
 *            icon aria-hidden; action labeling; WCAG 2.1 AA
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/service-list-item.md
 *
 * HOW TO IMPLEMENT: Create ServiceListItem.tsx in this directory. The component
 * renders as an <li> (must be placed inside a <ul>). It displays a service
 * title (optionally linked with a chevron), a StatusBadge, up to 5 detail pairs
 * in a <dl>, an optional critical message in a red alert with role="alert",
 * and primary/secondary action buttons.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/service-list-item.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ServiceListItem.tsx alongside this file. All tests below will fail.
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
import { ServiceListItem } from './ServiceListItem';

// Helper: wrap in <ul> since ServiceListItem renders as <li>
function renderInList(ui: React.ReactElement) {
  return render(<ul>{ui}</ul>);
}

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ServiceListItem — USWDS class names', () => {
  test('root <li> has usa-service-list__item class', () => {
    const { container } = renderInList(
      <ServiceListItem title="Disability Benefits" />
    );
    assertUSWDSClass(container, 'usa-service-list__item');
  });

  test('card container has usa-card__container class', () => {
    const { container } = renderInList(
      <ServiceListItem title="Disability Benefits" />
    );
    assertUSWDSClass(container, 'usa-card__container');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ServiceListItem — Rendering', () => {
  test('renders as an <li> element', () => {
    const { container } = renderInList(
      <ServiceListItem title="Disability Benefits" />
    );
    const li = container.querySelector('li');
    expect(li).toBeInTheDocument();
    expect(li).toHaveClass('usa-service-list__item');
  });

  test('title text is rendered', () => {
    renderInList(<ServiceListItem title="Disability Benefits" />);
    expect(screen.getByText('Disability Benefits')).toBeInTheDocument();
  });

  test('title renders as link with chevron when titleHref provided', () => {
    const { container } = renderInList(
      <ServiceListItem title="Disability Benefits" titleHref="/benefits/123" />
    );
    const link = screen.getByRole('link', { name: /Disability Benefits/i });
    expect(link).toHaveAttribute('href', '/benefits/123');
    // Chevron icon should be adjacent to the title link
    const chevron = container.querySelector('[aria-hidden="true"]');
    expect(chevron).toBeInTheDocument();
  });

  test('title is plain text when titleHref not provided', () => {
    const { container } = renderInList(
      <ServiceListItem title="Disability Benefits" />
    );
    expect(container.querySelector('a')).toBeNull();
    expect(screen.getByText('Disability Benefits')).toBeInTheDocument();
  });

  test('StatusBadge shown when status prop provided', () => {
    renderInList(<ServiceListItem title="Benefits" status="In Review" />);
    expect(screen.getByText('In Review')).toBeInTheDocument();
  });

  test('no StatusBadge when status prop omitted', () => {
    const { container } = renderInList(
      <ServiceListItem title="Benefits" />
    );
    // No status badge element
    expect(screen.queryByText(/in review|pending|approved|denied/i)).not.toBeInTheDocument();
  });
});

// ─── Detail Pairs ──────────────────────────────────────────────────────────

describe('ServiceListItem — Detail pairs', () => {
  test('detail pairs render in <dl> with <dt> and <dd>', () => {
    const { container } = renderInList(
      <ServiceListItem
        title="Benefits"
        details={[
          { label: 'Claim ID', value: 'CLM-001' },
          { label: 'Type', value: 'Medical' },
        ]}
      />
    );
    const dl = container.querySelector('dl');
    expect(dl).toBeInTheDocument();
    const dts = container.querySelectorAll('dt');
    const dds = container.querySelectorAll('dd');
    expect(dts).toHaveLength(2);
    expect(dds).toHaveLength(2);
    expect(dts[0]).toHaveTextContent('Claim ID');
    expect(dds[0]).toHaveTextContent('CLM-001');
  });

  test('max 5 detail pairs rendered; 6th is not shown', () => {
    const details = [
      { label: 'One', value: '1' },
      { label: 'Two', value: '2' },
      { label: 'Three', value: '3' },
      { label: 'Four', value: '4' },
      { label: 'Five', value: '5' },
      { label: 'Six', value: '6' },
    ];
    const { container } = renderInList(
      <ServiceListItem title="Benefits" details={details} />
    );
    const dts = container.querySelectorAll('dt');
    expect(dts).toHaveLength(5);
    expect(screen.queryByText('Six')).not.toBeInTheDocument();
  });

  test('6 detail pairs fires console.warn', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const details = Array.from({ length: 6 }, (_, i) => ({
      label: `Label ${i}`,
      value: `Value ${i}`,
    }));
    renderInList(<ServiceListItem title="Benefits" details={details} />);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});

// ─── Critical Message ──────────────────────────────────────────────────────

describe('ServiceListItem — Critical message', () => {
  test('criticalMessage renders with role="alert"', () => {
    renderInList(
      <ServiceListItem
        title="Benefits"
        criticalMessage="Action required: Upload missing document by June 30"
      />
    );
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Action required: Upload missing document by June 30');
  });

  test('criticalMessage renders above actions in red alert styling', () => {
    const { container } = renderInList(
      <ServiceListItem
        title="Benefits"
        criticalMessage="Action required"
        primaryAction={{ label: 'Upload', onClick: vi.fn() }}
      />
    );
    assertUSWDSClass(container, 'usa-alert--error');
    // Alert should come before the action area in DOM order
    const alert = container.querySelector('.usa-alert--error');
    const footer = container.querySelector('.usa-card__footer');
    if (alert && footer) {
      expect(alert.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });
});

// ─── Actions ───────────────────────────────────────────────────────────────

describe('ServiceListItem — Actions', () => {
  test('primaryAction renders and fires callback on click', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderInList(
      <ServiceListItem
        title="Housing Assistance"
        primaryAction={{ label: 'Check status', onClick }}
      />
    );
    const button = screen.getByRole('button', { name: /Check status/i });
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('secondaryAction renders and fires callback on click', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderInList(
      <ServiceListItem
        title="Housing Assistance"
        secondaryAction={{ label: 'View history', onClick }}
      />
    );
    const link = screen.getByText('View history');
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('primaryAction with href renders as a navigable element', () => {
    renderInList(
      <ServiceListItem
        title="Benefits"
        primaryAction={{ label: 'View details', href: '/case/1' }}
      />
    );
    const actionLink = screen.getByRole('link', { name: /View details/i });
    expect(actionLink).toHaveAttribute('href', '/case/1');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ServiceListItem — Accessibility', () => {
  test('icon has aria-hidden="true"', () => {
    const { container } = renderInList(
      <ServiceListItem title="Benefits" icon={<svg data-testid="sli-icon" />} />
    );
    const icon = screen.getByTestId('sli-icon');
    const ariaHiddenEl = icon.closest('[aria-hidden="true"]') || icon;
    expect(ariaHiddenEl).toHaveAttribute('aria-hidden', 'true');
  });

  test('valid <ul><li> structure with no intervening block elements', () => {
    const { container } = renderInList(
      <ServiceListItem title="Benefits" />
    );
    const ul = container.querySelector('ul');
    expect(ul).toBeInTheDocument();
    const firstChild = ul!.firstElementChild;
    expect(firstChild?.tagName.toLowerCase()).toBe('li');
  });

  test('axe: zero violations', async () => {
    const { container } = renderInList(
      <ServiceListItem
        title="Disability Benefits"
        titleHref="/benefits/123"
        status="In Review"
        details={[{ label: 'Claim ID', value: 'CLM-001' }]}
        primaryAction={{ label: 'Check status', onClick: vi.fn() }}
        criticalMessage="Upload required"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ServiceListItem — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = renderInList(
      <ServiceListItem title="Benefits" primaryAction={{ label: 'Act', onClick: vi.fn() }} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = renderInList(
      <ServiceListItem title="Benefits" />
    );
    assertNoScriptInjection(container);
  });
});
