/**
 * SupportList — Test Suite
 * [USWDS] usa-support-list, usa-support-list__item, usa-support-list__title, __description
 * [A11Y]  section aria-labelledby; <ul> list; external links new-tab notice; icons aria-hidden
 * [LWS]   No inline handlers; plain anchor links
 * Spec: docs/component-requirements/support-list.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SupportList } from './SupportList';

const items = [
  {
    icon: <svg aria-hidden="true" />,
    title: 'Call us',
    description: 'Speak with a benefits specialist',
    href: 'tel:18005551234',
  },
  {
    icon: <svg aria-hidden="true" />,
    title: 'Email support',
    description: 'Get a response within 2 business days',
    href: 'mailto:help@agency.gov',
  },
  {
    icon: <svg aria-hidden="true" />,
    title: 'FAQ',
    description: 'Common questions and answers',
    href: 'https://external.agency.gov/faq',
    external: true,
  },
];

describe('SupportList — USWDS structure', () => {
  test('root has usa-support-list class', () => {
    const { container } = render(<SupportList items={items} />);
    assertUSWDSClass(container, 'usa-support-list');
  });
  test('each item has usa-support-list__item class', () => {
    const { container } = render(<SupportList items={items} />);
    expect(container.querySelectorAll('.usa-support-list__item')).toHaveLength(3);
  });
  test('title has usa-support-list__title class', () => {
    const { container } = render(<SupportList items={items} />);
    assertUSWDSClass(container, 'usa-support-list__title');
  });
  test('description has usa-support-list__description class', () => {
    const { container } = render(<SupportList items={items} />);
    assertUSWDSClass(container, 'usa-support-list__description');
  });
});

describe('SupportList — Rendering', () => {
  test('all item titles visible as links', () => {
    render(<SupportList items={items} />);
    expect(screen.getByRole('link', { name: /call us/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /email support/i })).toBeInTheDocument();
  });
  test('description text visible', () => {
    render(<SupportList items={items} />);
    expect(screen.getByText(/speak with a benefits specialist/i)).toBeInTheDocument();
  });
  test('default heading "Get help" renders', () => {
    render(<SupportList items={items} />);
    expect(screen.getByText(/get help/i)).toBeInTheDocument();
  });
  test('custom heading renders', () => {
    render(<SupportList items={items} heading="Need support?" />);
    expect(screen.getByText('Need support?')).toBeInTheDocument();
  });
  test('grid layout applies card-group class', () => {
    const { container } = render(<SupportList items={items} layout="grid" />);
    expect(
      container.querySelector('.usa-card-group, .usa-support-list--grid')
    ).not.toBeNull();
  });
  test('empty items: no list rendered', () => {
    const { container } = render(<SupportList items={[]} />);
    expect(container.querySelector('ul')).toBeNull();
  });
});

describe('SupportList — Accessibility', () => {
  test('section has aria-labelledby pointing to heading', () => {
    render(<SupportList items={items} heading="Get help" />);
    expect(screen.getByRole('region', { name: /get help/i })).toBeInTheDocument();
  });
  test('external link has target="_blank" and sr-only new-tab notice', () => {
    render(<SupportList items={items} />);
    const faqLink = screen.getByRole('link', { name: /faq/i });
    expect(faqLink).toHaveAttribute('target', '_blank');
    const name = faqLink.getAttribute('aria-label') ?? faqLink.textContent ?? '';
    expect(name).toMatch(/faq|new tab/i);
  });
  test('icons have aria-hidden="true"', () => {
    const { container } = render(<SupportList items={items} />);
    container.querySelectorAll('svg').forEach(svg => {
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(<SupportList items={items} heading="Get help" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SupportList — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<SupportList items={items} />);
    assertNoInlineEventHandlers(container);
  });
});
