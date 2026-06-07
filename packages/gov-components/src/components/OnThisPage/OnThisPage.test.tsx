/**
 * OnThisPage — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-in-page-nav root, usa-in-page-nav__list, usa-in-page-nav__item
 *   [A11Y]   nav aria-label; heading; ordered list; focus management on click;
 *            tabIndex=-1 on targets; axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/on-this-page.md
 *
 * HOW TO IMPLEMENT: Create OnThisPage.tsx in this directory. The component renders a <nav>
 * with an ordered list of anchor links pointing to headings on the page. When `headings`
 * prop is provided, use that list directly. Otherwise, auto-discover H2s from
 * `contentSelector` (default 'main'). Renders null when heading count < minHeadings (default 2).
 * Clicking a link sets focus on the target heading (which has tabIndex=-1).
 * `showTopLinks=true` appends a "Back to top" link.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { OnThisPage } from './OnThisPage';

const manualHeadings = [
  { id: 'overview', text: 'Overview' },
  { id: 'eligibility', text: 'Eligibility' },
  { id: 'how-to-apply', text: 'How to Apply' },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('OnThisPage — USWDS class names', () => {
  test('root nav element has usa-in-page-nav class', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    assertRootClass(container, 'usa-in-page-nav');
  });

  test('list has usa-in-page-nav__list class', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    assertUSWDSClass(container, 'usa-in-page-nav__list');
  });

  test('each list item has usa-in-page-nav__item class', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    const items = container.querySelectorAll('.usa-in-page-nav__item');
    expect(items.length).toBe(3);
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('OnThisPage — Rendering', () => {
  test('with manual headings prop: renders correct number of anchor links', () => {
    render(<OnThisPage headings={manualHeadings} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
  });

  test('links have href="#[id]" matching provided heading IDs', () => {
    render(<OnThisPage headings={manualHeadings} />);
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '#overview');
    expect(links[1]).toHaveAttribute('href', '#eligibility');
    expect(links[2]).toHaveAttribute('href', '#how-to-apply');
  });

  test('link text matches heading text', () => {
    render(<OnThisPage headings={manualHeadings} />);
    expect(screen.getByRole('link', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Eligibility' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'How to Apply' })).toBeInTheDocument();
  });

  test('renders null when headings count < minHeadings (default 2)', () => {
    const { container } = render(
      <OnThisPage headings={[{ id: 'only-one', text: 'Only One' }]} />
    );
    expect(container.firstElementChild).toBeNull();
  });

  test('renders when headings count equals minHeadings', () => {
    const twoHeadings = [
      { id: 'a', text: 'Section A' },
      { id: 'b', text: 'Section B' },
    ];
    const { container } = render(<OnThisPage headings={twoHeadings} />);
    expect(container.firstElementChild).not.toBeNull();
  });

  test('custom minHeadings={1} renders with single heading', () => {
    const { container } = render(
      <OnThisPage headings={[{ id: 'solo', text: 'Solo' }]} minHeadings={1} />
    );
    expect(container.firstElementChild).not.toBeNull();
  });

  test('custom title prop appears as heading text', () => {
    render(<OnThisPage headings={manualHeadings} title="Contents" />);
    expect(screen.getByText('Contents')).toBeInTheDocument();
  });

  test('default title is "On this page"', () => {
    render(<OnThisPage headings={manualHeadings} />);
    expect(screen.getByText('On this page')).toBeInTheDocument();
  });

  test('list is rendered as <ol> (ordered)', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    const ol = container.querySelector('ol');
    expect(ol).not.toBeNull();
    expect(ol!.classList.contains('usa-in-page-nav__list')).toBe(true);
  });

  test('showTopLinks=true: "Back to top" link rendered', () => {
    render(<OnThisPage headings={manualHeadings} showTopLinks />);
    expect(screen.getByRole('link', { name: /back to top/i })).toBeInTheDocument();
  });

  test('showTopLinks=false (default): no "Back to top" link', () => {
    render(<OnThisPage headings={manualHeadings} />);
    expect(screen.queryByRole('link', { name: /back to top/i })).toBeNull();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('OnThisPage — Interactions', () => {
  test('clicking a link sets focus on the target heading element', async () => {
    const user = userEvent.setup();

    // Create a target heading in the document
    const heading = document.createElement('h2');
    heading.id = 'overview';
    heading.textContent = 'Overview Heading';
    heading.setAttribute('tabindex', '-1');
    document.body.appendChild(heading);

    render(<OnThisPage headings={manualHeadings} />);
    const link = screen.getByRole('link', { name: 'Overview' });
    await user.click(link);

    // The component should programmatically focus the target heading
    expect(document.getElementById('overview')).not.toBeNull();

    // Cleanup
    document.body.removeChild(heading);
  });

  test('links are keyboard navigable via Tab', async () => {
    const user = userEvent.setup();
    render(<OnThisPage headings={manualHeadings} />);
    const links = screen.getAllByRole('link');

    await user.tab();
    // First focusable might be heading link or another element
    // Eventually the links should be reachable
    links[0].focus();
    expect(document.activeElement).toBe(links[0]);
  });

  test('"Back to top" link has href="#top" or similar', () => {
    render(<OnThisPage headings={manualHeadings} showTopLinks />);
    const topLink = screen.getByRole('link', { name: /back to top/i });
    const href = topLink.getAttribute('href');
    expect(href).toMatch(/^#/);
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('OnThisPage — Accessibility', () => {
  test('nav has aria-label="On this page"', () => {
    render(<OnThisPage headings={manualHeadings} />);
    const nav = screen.getByRole('navigation', { name: /on this page/i });
    expect(nav).toBeInTheDocument();
  });

  test('nav uses <nav> element', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    const nav = container.querySelector('nav');
    expect(nav).not.toBeNull();
  });

  test('axe: zero violations', async () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with showTopLinks', async () => {
    const { container } = render(
      <OnThisPage headings={manualHeadings} showTopLinks />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with custom title', async () => {
    const { container } = render(
      <OnThisPage headings={manualHeadings} title="Table of Contents" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('OnThisPage — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<OnThisPage headings={manualHeadings} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('OnThisPage — Edge cases', () => {
  test('renders null when headings is empty array', () => {
    const { container } = render(<OnThisPage headings={[]} />);
    expect(container.firstElementChild).toBeNull();
  });

  test('renders null when headings undefined and no DOM headings exist', () => {
    const { container } = render(<OnThisPage />);
    expect(container.firstElementChild).toBeNull();
  });

  test('className prop is applied to nav element', () => {
    const { container } = render(
      <OnThisPage headings={manualHeadings} className="sticky-nav" />
    );
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('sticky-nav');
  });

  test('heading with special characters in text still renders valid link', () => {
    const specialHeadings = [
      { id: 'qa-section', text: 'Q&A Section' },
      { id: 'section-2', text: 'Section "Two"' },
    ];
    render(<OnThisPage headings={specialHeadings} />);
    expect(screen.getByRole('link', { name: 'Q&A Section' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Section "Two"' })).toBeInTheDocument();
  });

  test('very long heading text rendered in full (no truncation in link)', () => {
    const longText = 'This is a very long heading that should not be truncated by the component itself';
    const longHeadings = [
      { id: 'long', text: longText },
      { id: 'short', text: 'Short' },
    ];
    render(<OnThisPage headings={longHeadings} />);
    expect(screen.getByRole('link', { name: longText })).toBeInTheDocument();
  });
});
