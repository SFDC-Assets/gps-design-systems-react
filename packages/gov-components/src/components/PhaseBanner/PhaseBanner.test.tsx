/**
 * PhaseBanner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-phase-banner root, usa-tag badge, usa-tag--alpha/usa-tag--beta modifiers
 *   [A11Y]   Keyboard-navigable feedback link; axe zero violations on alpha and beta
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/phase-banner.md
 *
 * HOW TO IMPLEMENT: Create PhaseBanner.tsx in this directory. The component renders a thin
 * strip below the site header indicating service maturity. It accepts a `phase` prop ('alpha',
 * 'beta', 'live') and renders a colored tag badge with the phase label, followed by a message
 * with an optional feedback link. When phase is 'live' and no children/message provided, render
 * null. The `children` prop overrides `message` which overrides the default copy.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoUSWDSClass, assertRootClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { PhaseBanner } from './PhaseBanner';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('PhaseBanner — USWDS class names', () => {
  test('root element has usa-phase-banner class', () => {
    const { container } = render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    assertRootClass(container, 'usa-phase-banner');
  });

  test('tag badge has usa-tag class', () => {
    const { container } = render(<PhaseBanner phase="alpha" />);
    assertUSWDSClass(container, 'usa-tag');
  });

  test('alpha phase tag has usa-tag--alpha modifier', () => {
    const { container } = render(<PhaseBanner phase="alpha" />);
    assertUSWDSClass(container, 'usa-tag--alpha');
  });

  test('beta phase tag has usa-tag--beta modifier', () => {
    const { container } = render(<PhaseBanner phase="beta" />);
    assertUSWDSClass(container, 'usa-tag--beta');
  });

  test('alpha tag does not have usa-tag--beta', () => {
    const { container } = render(<PhaseBanner phase="alpha" />);
    assertNoUSWDSClass(container, 'usa-tag--beta');
  });

  test('beta tag does not have usa-tag--alpha', () => {
    const { container } = render(<PhaseBanner phase="beta" />);
    assertNoUSWDSClass(container, 'usa-tag--alpha');
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('PhaseBanner — Rendering', () => {
  test('alpha phase renders "ALPHA" tag text', () => {
    render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    expect(screen.getByText('ALPHA')).toBeInTheDocument();
  });

  test('beta phase renders "BETA" tag text', () => {
    render(<PhaseBanner phase="beta" feedbackHref="/feedback" />);
    expect(screen.getByText('BETA')).toBeInTheDocument();
  });

  test('alpha renders tag as <strong> element', () => {
    const { container } = render(<PhaseBanner phase="alpha" />);
    const tag = container.querySelector('.usa-tag');
    expect(tag?.tagName.toLowerCase()).toBe('strong');
  });

  test('default feedback message includes "your feedback" text', () => {
    render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    expect(screen.getByText(/your feedback/i)).toBeInTheDocument();
  });

  test('feedbackHref creates an anchor link wrapping feedbackText', () => {
    render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    const link = screen.getByRole('link', { name: /your feedback/i });
    expect(link).toHaveAttribute('href', '/feedback');
  });

  test('custom feedbackText replaces default linked text', () => {
    render(<PhaseBanner phase="beta" feedbackHref="/feedback" feedbackText="send feedback" />);
    const link = screen.getByRole('link', { name: /send feedback/i });
    expect(link).toBeInTheDocument();
  });

  test('no feedback link when feedbackHref omitted', () => {
    render(<PhaseBanner phase="beta" />);
    expect(screen.queryByRole('link')).toBeNull();
  });

  test('phase="live" renders null (nothing in DOM)', () => {
    const { container } = render(<PhaseBanner phase="live" />);
    expect(container.firstElementChild).toBeNull();
  });

  test('phase="live" with children renders the strip', () => {
    const { container } = render(
      <PhaseBanner phase="live">
        <p>Service is fully live.</p>
      </PhaseBanner>
    );
    expect(container.firstElementChild).not.toBeNull();
    expect(screen.getByText('Service is fully live.')).toBeInTheDocument();
  });

  test('phase="live" with message renders the strip', () => {
    render(<PhaseBanner phase="live" message="Custom live message" />);
    expect(screen.getByText('Custom live message')).toBeInTheDocument();
  });

  test('children overrides message prop', () => {
    render(
      <PhaseBanner phase="alpha" message="This should not appear">
        <span>Custom child content</span>
      </PhaseBanner>
    );
    expect(screen.getByText('Custom child content')).toBeInTheDocument();
    expect(screen.queryByText('This should not appear')).toBeNull();
  });

  test('custom message overrides default feedback copy', () => {
    render(<PhaseBanner phase="alpha" message="This feature is experimental." />);
    expect(screen.getByText('This feature is experimental.')).toBeInTheDocument();
    expect(screen.queryByText(/your feedback/i)).toBeNull();
  });

  test('additional className prop is applied', () => {
    const { container } = render(<PhaseBanner phase="alpha" className="my-custom" />);
    expect(container.firstElementChild).toHaveClass('my-custom');
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('PhaseBanner — Interactions', () => {
  test('feedback link is keyboard-navigable via Tab', async () => {
    const user = userEvent.setup();
    render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    const link = screen.getByRole('link', { name: /your feedback/i });
    await user.tab();
    expect(link).toHaveFocus();
  });

  test('feedback link activates on Enter key', async () => {
    const user = userEvent.setup();
    render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    const link = screen.getByRole('link', { name: /your feedback/i });
    link.focus();
    await user.keyboard('{Enter}');
    // Link with href will attempt navigation; we verify it is an anchor with href
    expect(link.tagName.toLowerCase()).toBe('a');
    expect(link).toHaveAttribute('href', '/feedback');
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('PhaseBanner — Accessibility', () => {
  test('axe: zero violations on alpha phase', async () => {
    const { container } = render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations on beta phase', async () => {
    const { container } = render(<PhaseBanner phase="beta" feedbackHref="/feedback" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations on live phase with children', async () => {
    const { container } = render(
      <PhaseBanner phase="live">
        <p>Service is live.</p>
      </PhaseBanner>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('PhaseBanner — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<PhaseBanner phase="alpha" feedbackHref="/feedback" />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('PhaseBanner — Edge cases', () => {
  test('children and message both provided: children wins', () => {
    render(
      <PhaseBanner phase="beta" message="Msg text">
        <span>Children win</span>
      </PhaseBanner>
    );
    expect(screen.getByText('Children win')).toBeInTheDocument();
    expect(screen.queryByText('Msg text')).toBeNull();
  });

  test('live phase without children or message renders null — no empty div', () => {
    const { container } = render(<PhaseBanner phase="live" />);
    expect(container.innerHTML).toBe('');
  });

  test('very long custom message wraps without breaking tag badge', () => {
    const longMsg = 'A'.repeat(500);
    const { container } = render(<PhaseBanner phase="alpha" message={longMsg} />);
    const tag = container.querySelector('.usa-tag');
    expect(tag).not.toBeNull();
    expect(screen.getByText(longMsg)).toBeInTheDocument();
  });
});
