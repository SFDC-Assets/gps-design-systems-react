/**
 * Quote — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-quote, usa-quote__text, usa-quote__attribution, usa-quote__source
 *   [A11Y]   <figure> + <blockquote> + <figcaption> structure; lang attribute;
 *            source link accessibility; no figcaption when no attribution
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/quote.md
 *
 * HOW TO IMPLEMENT: Create Quote.tsx in this directory. The component renders
 * a pull-quote using proper HTML5 semantics: <figure> containing <blockquote>
 * for the quote text and <figcaption> for attribution and source. The source
 * can be plain text or a link. The lang attribute on <blockquote> supports
 * multilingual content. Size variants control font size.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/quote.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Quote.tsx alongside this file. All tests below will fail.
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
import { Quote } from './Quote';

// ─── Structure ─────────────────────────────────────────────────────────────

describe('Quote — HTML structure', () => {
  test('<figure> + <blockquote> + <figcaption> structure', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">
        The program has transformed our community.
      </Quote>
    );
    const figure = container.querySelector('figure');
    expect(figure).toBeInTheDocument();
    const blockquote = figure!.querySelector('blockquote');
    expect(blockquote).toBeInTheDocument();
    const figcaption = figure!.querySelector('figcaption');
    expect(figcaption).toBeInTheDocument();
  });

  test('quote text is inside <blockquote>', () => {
    render(
      <Quote attribution="Jane Smith">
        The program has transformed our community.
      </Quote>
    );
    const blockquote = screen.getByText('The program has transformed our community.');
    expect(blockquote.closest('blockquote')).toBeInTheDocument();
  });

  test('attribution renders inside <figcaption>', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">Quote text.</Quote>
    );
    const figcaption = container.querySelector('figcaption');
    expect(figcaption).toHaveTextContent('Jane Smith');
  });
});

// ─── Source Rendering ──────────────────────────────────────────────────────

describe('Quote — Source', () => {
  test('source as plain text when sourceHref absent', () => {
    const { container } = render(
      <Quote attribution="Jane Smith" source="Presidential Memorandum">
        Quote text.
      </Quote>
    );
    expect(screen.getByText('Presidential Memorandum')).toBeInTheDocument();
    // Should NOT be a link
    const figcaption = container.querySelector('figcaption');
    const link = figcaption?.querySelector('a');
    expect(link).toBeNull();
  });

  test('source as <a href> link when sourceHref provided', () => {
    render(
      <Quote
        attribution="Jane Smith"
        source="Annual Report 2025"
        sourceHref="/reports/2025"
      >
        Quote text.
      </Quote>
    );
    const link = screen.getByRole('link', { name: /Annual Report 2025/i });
    expect(link).toHaveAttribute('href', '/reports/2025');
  });

  test('no <figcaption> when neither attribution nor source provided', () => {
    const { container } = render(
      <Quote>The program has transformed our community.</Quote>
    );
    const figcaption = container.querySelector('figcaption');
    expect(figcaption).toBeNull();
  });
});

// ─── Lang Attribute ────────────────────────────────────────────────────────

describe('Quote — Language', () => {
  test('lang attribute set on <blockquote> when lang prop provided', () => {
    const { container } = render(
      <Quote lang="es" attribution="Maria Garcia">
        El programa ha transformado nuestra comunidad.
      </Quote>
    );
    const blockquote = container.querySelector('blockquote');
    expect(blockquote).toHaveAttribute('lang', 'es');
  });

  test('no lang attribute on <blockquote> when lang prop omitted', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">Quote text.</Quote>
    );
    const blockquote = container.querySelector('blockquote');
    expect(blockquote).not.toHaveAttribute('lang');
  });
});

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Quote — USWDS class names', () => {
  test('root <figure> has usa-quote class', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">Quote text.</Quote>
    );
    assertRootClass(container, 'usa-quote');
  });

  test('blockquote has usa-quote__text class', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">Quote text.</Quote>
    );
    assertUSWDSClass(container, 'usa-quote__text');
  });

  test('attribution has usa-quote__attribution class', () => {
    const { container } = render(
      <Quote attribution="Jane Smith">Quote text.</Quote>
    );
    assertUSWDSClass(container, 'usa-quote__attribution');
  });

  test('source has usa-quote__source class', () => {
    const { container } = render(
      <Quote attribution="Jane Smith" source="Report">Quote text.</Quote>
    );
    assertUSWDSClass(container, 'usa-quote__source');
  });
});

// ─── Size Modifier ─────────────────────────────────────────────────────────

describe('Quote — Size', () => {
  test('size="lg" applies size modifier', () => {
    const { container } = render(
      <Quote size="lg" attribution="Jane Smith">Quote text.</Quote>
    );
    const root = container.firstElementChild!;
    const blockquote = container.querySelector('blockquote');
    const hasLgClass =
      root.classList.contains('usa-quote--lg') ||
      blockquote?.classList.contains('usa-quote__text--lg');
    expect(hasLgClass).toBe(true);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Quote — Accessibility', () => {
  test('axe: zero violations — with attribution and source link', async () => {
    const { container } = render(
      <Quote
        attribution="Jane Smith"
        source="Annual Report"
        sourceHref="/reports"
      >
        The program has transformed our community.
      </Quote>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — without attribution', async () => {
    const { container } = render(
      <Quote>A quote with no attribution.</Quote>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with lang attribute', async () => {
    const { container } = render(
      <Quote lang="fr" attribution="Jean Dupont">
        Le programme a transforme notre communaute.
      </Quote>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Quote — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <Quote attribution="Jane Smith" source="Report" sourceHref="/report">
        Quote text.
      </Quote>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Quote>Quote text.</Quote>);
    assertNoScriptInjection(container);
  });
});
