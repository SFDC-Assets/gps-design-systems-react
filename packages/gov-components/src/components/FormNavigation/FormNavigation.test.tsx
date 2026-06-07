/**
 * FormNavigation — Test Suite
 * [USWDS] usa-form-nav, usa-form-nav__list, usa-form-nav__item + status modifiers
 * [A11Y]  <nav aria-label>; <ol> ordered; aria-current="step" on active;
 *         locked sections not navigable; error badges sr-only text
 * [LWS]   No inline handlers; controlled via currentSectionId prop
 * Spec: docs/component-requirements/form-navigation.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { FormNavigation } from './FormNavigation';

const sections = [
  { id: 'personal', label: 'Personal information', status: 'completed' as const },
  { id: 'address', label: 'Address', status: 'in-progress' as const },
  { id: 'review', label: 'Review', status: 'not-started' as const },
  { id: 'submit', label: 'Submit', status: 'locked' as const },
];

describe('FormNavigation — USWDS structure', () => {
  test('root has usa-form-nav class', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-form-nav');
  });
  test('section list has usa-form-nav__list class', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-form-nav__list');
  });
  test('each item has usa-form-nav__item class', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelectorAll('.usa-form-nav__item')).toHaveLength(4);
  });
  test('completed item has --completed modifier', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelector('.usa-form-nav__item--completed')).not.toBeNull();
  });
  test('locked item has --locked modifier', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelector('.usa-form-nav__item--locked')).not.toBeNull();
  });
  test('current item has --current modifier', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelector('.usa-form-nav__item--current')).not.toBeNull();
  });
});

describe('FormNavigation — Rendering', () => {
  test('section list is <ol>', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelector('ol')).not.toBeNull();
  });
  test('navigable sections render as <a> links', () => {
    render(<FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />);
    expect(screen.getByRole('link', { name: /personal information/i })).toBeInTheDocument();
  });
  test('locked section renders as <span> not <a>', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    const lockedItem = container.querySelector('.usa-form-nav__item--locked');
    expect(lockedItem?.querySelector('a')).toBeNull();
    expect(lockedItem?.querySelector('span')).not.toBeNull();
  });
  test('error badge shown when errorCount > 0', () => {
    const withError = [
      ...sections.slice(0, 1),
      { id: 'address', label: 'Address', status: 'in-progress' as const, errorCount: 2 },
      ...sections.slice(2),
    ];
    const { container } = render(
      <FormNavigation sections={withError} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(container.querySelector('.usa-badge--error, .usa-form-nav__error-badge')).not.toBeNull();
  });
});

describe('FormNavigation — Interactions', () => {
  test('clicking navigable section fires onNavigate with section id', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<FormNavigation sections={sections} currentSectionId="address" onNavigate={onNavigate} />);
    await user.click(screen.getByRole('link', { name: /personal information/i }));
    expect(onNavigate).toHaveBeenCalledWith('personal');
  });
  test('clicking locked section does not fire onNavigate', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<FormNavigation sections={sections} currentSectionId="address" onNavigate={onNavigate} />);
    const submitText = screen.getByText('Submit');
    await user.click(submitText);
    expect(onNavigate).not.toHaveBeenCalled();
  });
});

describe('FormNavigation — Accessibility', () => {
  test('<nav> has aria-label', () => {
    render(<FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} heading="Application sections" />);
    expect(screen.getByRole('navigation', { name: /application sections/i })).toBeInTheDocument();
  });
  test('current section has aria-current="step"', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    const current = container.querySelector('[aria-current="step"]');
    expect(current?.textContent).toMatch(/Address/);
  });
  test('locked section has aria-disabled="true"', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    const locked = container.querySelector('.usa-form-nav__item--locked [aria-disabled]');
    expect(locked).toHaveAttribute('aria-disabled', 'true');
  });
  test('error badge has sr-only text with count', () => {
    const withError = [
      sections[0],
      { id: 'address', label: 'Address', status: 'in-progress' as const, errorCount: 3 },
      ...sections.slice(2),
    ];
    const { container } = render(
      <FormNavigation sections={withError} currentSectionId="address" onNavigate={vi.fn()} />
    );
    const srOnly = container.querySelector('.usa-sr-only');
    expect(srOnly?.textContent).toMatch(/3.*error/i);
  });
  test('axe: zero violations', async () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('FormNavigation — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <FormNavigation sections={sections} currentSectionId="address" onNavigate={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });
});
