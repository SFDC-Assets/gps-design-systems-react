/**
 * ResultsBar — Test Suite
 * [USWDS] usa-results-bar, usa-results-bar__count, usa-results-bar__controls, usa-select
 * [A11Y]  aria-live on count (polite); sort select has label; view toggle buttons
 *         aria-pressed; aria-busy when loading; WCAG 2.4.6 page context
 * [LWS]   No inline handlers; no storage writes; complementary to FiltersPanel
 * Spec: docs/component-requirements/results-bar.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ResultsBar } from './ResultsBar';

describe('ResultsBar — USWDS structure', () => {
  test('root has usa-results-bar class', () => {
    const { container } = render(<ResultsBar totalResults={247} startIndex={1} endIndex={10} />);
    assertUSWDSClass(container, 'usa-results-bar');
  });
  test('count has usa-results-bar__count class', () => {
    const { container } = render(<ResultsBar totalResults={247} startIndex={1} endIndex={10} />);
    assertUSWDSClass(container, 'usa-results-bar__count');
  });
  test('sort select has usa-select class', () => {
    const { container } = render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        sortOptions={[{ value: 'newest', label: 'Newest first' }]}
        currentSort="newest"
        onSortChange={vi.fn()}
      />
    );
    assertUSWDSClass(container, 'usa-select');
  });
});

describe('ResultsBar — Rendering', () => {
  test('shows "Showing 1–10 of 247 results"', () => {
    render(<ResultsBar totalResults={247} startIndex={1} endIndex={10} />);
    expect(screen.getByText(/showing 1.{1,3}10 of 247 results/i)).toBeInTheDocument();
  });
  test('custom itemLabel used in count text', () => {
    render(<ResultsBar totalResults={15} startIndex={1} endIndex={10} itemLabel="grants" />);
    expect(screen.getByText(/grants/i)).toBeInTheDocument();
  });
  test('sort select shown when sortOptions provided', () => {
    render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        sortOptions={[{ value: 'newest', label: 'Newest first' }, { value: 'oldest', label: 'Oldest first' }]}
        currentSort="newest"
        onSortChange={vi.fn()}
      />
    );
    expect(screen.getByRole('combobox', { name: /sort/i })).toBeInTheDocument();
  });
  test('no sort control when sortOptions omitted', () => {
    render(<ResultsBar totalResults={10} startIndex={1} endIndex={10} />);
    expect(screen.queryByRole('combobox')).toBeNull();
  });
  test('view toggle buttons shown when viewOptions provided', () => {
    render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        viewOptions={['list', 'grid']}
        currentView="list"
        onViewChange={vi.fn()}
      />
    );
    expect(screen.getByRole('button', { name: /list view/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /grid view/i })).toBeInTheDocument();
  });
  test('loading=true shows skeleton', () => {
    const { container } = render(<ResultsBar totalResults={10} startIndex={1} endIndex={10} loading />);
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });
  test('zero results: "Showing 0 results"', () => {
    render(<ResultsBar totalResults={0} startIndex={0} endIndex={0} />);
    expect(screen.getByText(/0 results/i)).toBeInTheDocument();
  });
});

describe('ResultsBar — Interactions', () => {
  test('changing sort select fires onSortChange', async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        sortOptions={[{ value: 'newest', label: 'Newest' }, { value: 'oldest', label: 'Oldest' }]}
        currentSort="newest"
        onSortChange={onSortChange}
      />
    );
    await user.selectOptions(screen.getByRole('combobox'), 'oldest');
    expect(onSortChange).toHaveBeenCalledWith('oldest');
  });
  test('clicking grid view button fires onViewChange("grid")', async () => {
    const user = userEvent.setup();
    const onViewChange = vi.fn();
    render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        viewOptions={['list', 'grid']}
        currentView="list"
        onViewChange={onViewChange}
      />
    );
    await user.click(screen.getByRole('button', { name: /grid view/i }));
    expect(onViewChange).toHaveBeenCalledWith('grid');
  });
});

describe('ResultsBar — Accessibility', () => {
  test('count region has aria-live="polite"', () => {
    const { container } = render(<ResultsBar totalResults={247} startIndex={1} endIndex={10} />);
    const countEl = container.querySelector('.usa-results-bar__count');
    expect(countEl?.closest('[aria-live="polite"]') ?? countEl).toHaveAttribute('aria-live', 'polite');
  });
  test('active view button has aria-pressed="true"', () => {
    render(
      <ResultsBar
        totalResults={10}
        startIndex={1}
        endIndex={10}
        viewOptions={['list', 'grid']}
        currentView="list"
        onViewChange={vi.fn()}
      />
    );
    expect(screen.getByRole('button', { name: /list view/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /grid view/i })).toHaveAttribute('aria-pressed', 'false');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<ResultsBar totalResults={247} startIndex={1} endIndex={10} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ResultsBar — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ResultsBar totalResults={10} startIndex={1} endIndex={10} />);
    assertNoInlineEventHandlers(container);
  });
});
