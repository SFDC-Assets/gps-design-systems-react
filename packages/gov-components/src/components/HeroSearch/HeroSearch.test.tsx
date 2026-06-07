/**
 * HeroSearch — Test Suite
 * [USWDS] usa-hero usa-hero--search, usa-hero__body, usa-hero__heading
 * [A11Y]  form role="search" with aria-label; heading level; popular searches <nav>;
 *         visible labels on inputs; contrast over background
 * [LWS]   No inline handlers; composes CompoundSearch (search logic not duplicated)
 * Spec: docs/component-requirements/hero-search.md
 * COMPOSITION NOTE: HeroSearch wraps CompoundSearch internally. SearchField type
 * is defined in CompoundSearch and re-exported. Do not re-implement search logic.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { HeroSearch } from './HeroSearch';

const searchField = { id: 'keyword', label: 'Search services' };

describe('HeroSearch — USWDS structure', () => {
  test('root has usa-hero class', () => {
    const { container } = render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    assertUSWDSClass(container, 'usa-hero');
  });
  test('has usa-hero--search modifier', () => {
    const { container } = render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    assertUSWDSClass(container, 'usa-hero--search');
  });
  test('body has usa-hero__body class', () => {
    const { container } = render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    assertUSWDSClass(container, 'usa-hero__body');
  });
  test('heading has usa-hero__heading class', () => {
    const { container } = render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    assertUSWDSClass(container, 'usa-hero__heading');
  });
});

describe('HeroSearch — Rendering', () => {
  test('heading text visible', () => {
    render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    expect(screen.getByText('Find a service')).toBeInTheDocument();
  });
  test('subheading renders when provided', () => {
    render(<HeroSearch heading="Find" subheading="We can help" searchField={searchField} onSearch={vi.fn()} />);
    expect(screen.getByText('We can help')).toBeInTheDocument();
  });
  test('search input has visible label', () => {
    render(<HeroSearch heading="Find" searchField={searchField} onSearch={vi.fn()} />);
    expect(screen.getByLabelText('Search services')).toBeInTheDocument();
  });
  test('popular searches render when provided', () => {
    render(
      <HeroSearch
        heading="Find"
        searchField={searchField}
        onSearch={vi.fn()}
        popularSearches={[{ label: 'Renew license', href: '/renew' }]}
      />
    );
    expect(screen.getByRole('link', { name: /renew license/i })).toBeInTheDocument();
  });
  test('background image applied when provided', () => {
    const { container } = render(
      <HeroSearch heading="Find" searchField={searchField} onSearch={vi.fn()} backgroundImage="/hero.jpg" />
    );
    const heroEl = container.querySelector('.usa-hero');
    const style = heroEl?.getAttribute('style') ?? (heroEl as HTMLElement)?.style?.backgroundImage ?? '';
    expect(style).toContain('hero.jpg');
  });
});

describe('HeroSearch — Behavior', () => {
  test('Search button click fires onSearch', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<HeroSearch heading="Find" searchField={searchField} onSearch={onSearch} />);
    await user.type(screen.getByLabelText('Search services'), 'permits');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(onSearch).toHaveBeenCalledWith('permits');
  });
  test('Enter in search input fires onSearch', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<HeroSearch heading="Find" searchField={searchField} onSearch={onSearch} />);
    await user.type(screen.getByLabelText('Search services'), 'grants{Enter}');
    expect(onSearch).toHaveBeenCalledWith('grants');
  });
  test('popular search link does NOT fire onSearch (it navigates)', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(
      <HeroSearch
        heading="Find"
        searchField={searchField}
        onSearch={onSearch}
        popularSearches={[{ label: 'Renew license', href: '/renew' }]}
      />
    );
    await user.click(screen.getByRole('link', { name: /renew license/i }));
    expect(onSearch).not.toHaveBeenCalled();
  });
});

describe('HeroSearch — Accessibility', () => {
  test('form has role="search"', () => {
    render(<HeroSearch heading="Find" searchField={searchField} onSearch={vi.fn()} />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });
  test('form has descriptive aria-label', () => {
    render(<HeroSearch heading="Find" searchField={searchField} onSearch={vi.fn()} />);
    expect(screen.getByRole('search')).toHaveAttribute('aria-label');
  });
  test('popular searches wrapped in <nav aria-label>', () => {
    render(
      <HeroSearch
        heading="Find"
        searchField={searchField}
        onSearch={vi.fn()}
        popularSearches={[{ label: 'Renew', href: '/renew' }]}
      />
    );
    expect(screen.getByRole('navigation', { name: /popular searches/i })).toBeInTheDocument();
  });
  test('axe: zero violations', async () => {
    const { container } = render(<HeroSearch heading="Find a service" searchField={searchField} onSearch={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('HeroSearch — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<HeroSearch heading="Find" searchField={searchField} onSearch={vi.fn()} />);
    assertNoInlineEventHandlers(container);
  });
});
