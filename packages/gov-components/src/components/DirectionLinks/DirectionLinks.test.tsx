/**
 * DirectionLinks — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-direction-links root, usa-direction-links__link on each link
 *   [A11Y]   Arrow icons aria-hidden; descriptive link text; axe zero violations
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/direction-links.md
 *
 * HOW TO IMPLEMENT: Create DirectionLinks.tsx in this directory. The component renders
 * 1-4 directional links with arrow icons. `prev`/`back` gets left arrow, `next` gets
 * right arrow, `up` gets upward arrow, `down` gets downward arrow. Layout defaults to
 * 'horizontal' (flex, space-between). 'vertical' stacks links. A single link renders
 * without any empty placeholder for the missing direction. Icons are aria-hidden.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { DirectionLinks } from './DirectionLinks';

const prevNextLinks = [
  { direction: 'prev' as const, href: '/ch1', label: 'Chapter 1' },
  { direction: 'next' as const, href: '/ch3', label: 'Chapter 3' },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('DirectionLinks — USWDS class names', () => {
  test('root element has usa-direction-links class', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    assertRootClass(container, 'usa-direction-links');
  });

  test('each link has usa-direction-links__link class', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    const linkEls = container.querySelectorAll('.usa-direction-links__link');
    expect(linkEls.length).toBe(2);
  });

  test('prev link has direction modifier class', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    const prevEl = container.querySelector('.usa-direction-links__link--prev');
    expect(prevEl).not.toBeNull();
  });

  test('next link has direction modifier class', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    const nextEl = container.querySelector('.usa-direction-links__link--next');
    expect(nextEl).not.toBeNull();
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('DirectionLinks — Rendering', () => {
  test('prev/next pair: both links rendered with correct hrefs', () => {
    render(<DirectionLinks links={prevNextLinks} />);
    const prevLink = screen.getByRole('link', { name: /chapter 1/i });
    const nextLink = screen.getByRole('link', { name: /chapter 3/i });
    expect(prevLink).toHaveAttribute('href', '/ch1');
    expect(nextLink).toHaveAttribute('href', '/ch3');
  });

  test('single next link: one link rendered', () => {
    render(
      <DirectionLinks links={[{ direction: 'next', href: '/ch2', label: 'Next chapter' }]} />
    );
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/ch2');
  });

  test('single link: no empty placeholder for missing direction', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'next', href: '/ch2', label: 'Next' }]} />
    );
    const allLinkEls = container.querySelectorAll('.usa-direction-links__link');
    expect(allLinkEls.length).toBe(1);
  });

  test('sublabel renders below main label', () => {
    render(
      <DirectionLinks
        links={[{ direction: 'next', href: '/ch2', label: 'Next', sublabel: 'Introduction to Benefits' }]}
      />
    );
    expect(screen.getByText('Introduction to Benefits')).toBeInTheDocument();
  });

  test('layout="vertical" applies stacking modifier class', () => {
    const { container } = render(
      <DirectionLinks links={prevNextLinks} layout="vertical" />
    );
    const root = container.firstElementChild;
    // Check for a vertical modifier class (e.g., usa-direction-links--vertical)
    expect(
      root!.classList.contains('usa-direction-links--vertical')
    ).toBe(true);
  });

  test('layout="horizontal" (default): no vertical modifier', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    const root = container.firstElementChild;
    expect(
      root!.classList.contains('usa-direction-links--vertical')
    ).toBe(false);
  });

  test('up direction renders with upward arrow', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'up', href: '/parent', label: 'Up to parent' }]} />
    );
    const upEl = container.querySelector('.usa-direction-links__link--up');
    expect(upEl).not.toBeNull();
  });

  test('down direction renders with downward arrow', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'down', href: '/child', label: 'Down to child' }]} />
    );
    const downEl = container.querySelector('.usa-direction-links__link--down');
    expect(downEl).not.toBeNull();
  });

  test('all four directions provided renders all four links', () => {
    const fourLinks = [
      { direction: 'prev' as const, href: '/p', label: 'Prev' },
      { direction: 'next' as const, href: '/n', label: 'Next' },
      { direction: 'up' as const, href: '/u', label: 'Up' },
      { direction: 'down' as const, href: '/d', label: 'Down' },
    ];
    render(<DirectionLinks links={fourLinks} />);
    expect(screen.getAllByRole('link')).toHaveLength(4);
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('DirectionLinks — Interactions', () => {
  test('each link navigates to its href on click', async () => {
    const user = userEvent.setup();
    render(<DirectionLinks links={prevNextLinks} />);
    const prevLink = screen.getByRole('link', { name: /chapter 1/i });
    await user.click(prevLink);
    // Standard link behavior — we verify the element is an anchor with proper href
    expect(prevLink.tagName.toLowerCase()).toBe('a');
    expect(prevLink).toHaveAttribute('href', '/ch1');
  });

  test('links are keyboard-navigable via Tab', async () => {
    const user = userEvent.setup();
    render(<DirectionLinks links={prevNextLinks} />);
    await user.tab();
    const firstLink = screen.getByRole('link', { name: /chapter 1/i });
    expect(firstLink).toHaveFocus();
    await user.tab();
    const secondLink = screen.getByRole('link', { name: /chapter 3/i });
    expect(secondLink).toHaveFocus();
  });

  test('Enter key activates link', async () => {
    const user = userEvent.setup();
    render(<DirectionLinks links={prevNextLinks} />);
    const link = screen.getByRole('link', { name: /chapter 1/i });
    link.focus();
    await user.keyboard('{Enter}');
    // Standard anchor behavior — Enter activates links natively
    expect(link).toHaveAttribute('href', '/ch1');
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('DirectionLinks — Accessibility', () => {
  test('arrow icons have aria-hidden="true"', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    const hiddenIcons = container.querySelectorAll('[aria-hidden="true"]');
    expect(hiddenIcons.length).toBeGreaterThanOrEqual(2);
  });

  test('links have descriptive accessible names from label text', () => {
    render(<DirectionLinks links={prevNextLinks} />);
    expect(screen.getByRole('link', { name: /chapter 1/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /chapter 3/i })).toBeInTheDocument();
  });

  test('axe: zero violations', async () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with vertical layout', async () => {
    const { container } = render(
      <DirectionLinks links={prevNextLinks} layout="vertical" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations with sublabels', async () => {
    const { container } = render(
      <DirectionLinks
        links={[
          { direction: 'prev', href: '/ch1', label: 'Previous', sublabel: 'Chapter 1: Intro' },
          { direction: 'next', href: '/ch3', label: 'Next', sublabel: 'Chapter 3: Advanced' },
        ]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('DirectionLinks — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<DirectionLinks links={prevNextLinks} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('DirectionLinks — Edge cases', () => {
  test('single "up" link renders alone without mirrored placeholder', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'up', href: '/parent', label: 'Parent page' }]} />
    );
    const linkEls = container.querySelectorAll('.usa-direction-links__link');
    expect(linkEls.length).toBe(1);
  });

  test('className prop is applied to root', () => {
    const { container } = render(
      <DirectionLinks links={prevNextLinks} className="custom-class" />
    );
    expect(container.firstElementChild).toHaveClass('custom-class');
  });

  test('unknown direction value logs console.warn', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <DirectionLinks links={[{ direction: 'sideways' as any, href: '/x', label: 'Sideways' }]} />
    );
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });
});

// ─── Security (href sanitization) ─────────────────────────────────────────

describe('DirectionLinks — href security (SEC-4)', () => {
  test('[SEC-4A] javascript: href is blocked — link renders href="#"', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'next', href: 'javascript:alert(1)', label: 'Next' }]} />
    );
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4A] mixed-case JaVaScRiPt: href bypass is blocked', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'prev', href: 'JaVaScRiPt:alert(1)', label: 'Prev' }]} />
    );
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4D] safe https:// href passes through unchanged', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'next', href: 'https://example.gov/next', label: 'Next' }]} />
    );
    const link = container.querySelector('.usa-direction-links__link--next');
    expect(link?.getAttribute('href')).toBe('https://example.gov/next');
  });

  test('[SEC-4D] relative /page href passes through unchanged', () => {
    const { container } = render(
      <DirectionLinks links={[{ direction: 'prev', href: '/ch1', label: 'Chapter 1' }]} />
    );
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/ch1');
  });
});
