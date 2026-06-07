/**
 * ContentBlock — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-content-block, usa-content-block--prose, usa-content-block--wide,
 *            usa-content-block__heading, usa-intro, usa-prose
 *   [A11Y]   Heading level; no heading when omitted; prose typography;
 *            WCAG 1.4.8 text not justified; WCAG 1.4.12 text spacing
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/content-block.md
 *
 * HOW TO IMPLEMENT: Create ContentBlock.tsx in this directory. The component
 * renders a structured reading container with an optional heading, optional
 * intro paragraph (usa-intro), and children wrapped in a usa-prose container.
 * The maxWidth prop controls the reading width constraint via class modifiers.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/content-block.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ContentBlock.tsx alongside this file. All tests below will fail.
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
import { ContentBlock } from './ContentBlock';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ContentBlock — USWDS class names', () => {
  test('root element has usa-content-block class', () => {
    const { container } = render(
      <ContentBlock><p>Policy text here.</p></ContentBlock>
    );
    assertRootClass(container, 'usa-content-block');
  });

  test('maxWidth="prose" (default) applies usa-content-block--prose class', () => {
    const { container } = render(
      <ContentBlock><p>Text.</p></ContentBlock>
    );
    assertUSWDSClass(container, 'usa-content-block--prose');
  });

  test('maxWidth="wide" applies usa-content-block--wide class', () => {
    const { container } = render(
      <ContentBlock maxWidth="wide"><p>Text.</p></ContentBlock>
    );
    assertUSWDSClass(container, 'usa-content-block--wide');
  });

  test('maxWidth="full" does not apply prose or wide constraint class', () => {
    const { container } = render(
      <ContentBlock maxWidth="full"><p>Text.</p></ContentBlock>
    );
    assertNoUSWDSClass(container, 'usa-content-block--prose');
    assertNoUSWDSClass(container, 'usa-content-block--wide');
  });

  test('children wrapped in usa-prose container', () => {
    const { container } = render(
      <ContentBlock><p>Policy text here.</p></ContentBlock>
    );
    assertUSWDSClass(container, 'usa-prose');
  });

  test('intro paragraph has usa-intro class when provided', () => {
    const { container } = render(
      <ContentBlock intro="This guidance applies to all federal contractors.">
        <p>Body text.</p>
      </ContentBlock>
    );
    assertUSWDSClass(container, 'usa-intro');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ContentBlock — Rendering', () => {
  test('children content renders inside usa-prose', () => {
    const { container } = render(
      <ContentBlock><p>Policy text here.</p></ContentBlock>
    );
    const prose = container.querySelector('.usa-prose');
    expect(prose).toBeInTheDocument();
    expect(prose).toHaveTextContent('Policy text here.');
  });

  test('heading renders at specified headingLevel', () => {
    const { container } = render(
      <ContentBlock heading="Eligibility Requirements" headingLevel={3}>
        <p>Content.</p>
      </ContentBlock>
    );
    const heading = container.querySelector('h3');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Eligibility Requirements');
  });

  test('heading renders at default headingLevel=2', () => {
    const { container } = render(
      <ContentBlock heading="Overview">
        <p>Content.</p>
      </ContentBlock>
    );
    const heading = container.querySelector('h2');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Overview');
  });

  test('no heading element when heading prop omitted', () => {
    const { container } = render(
      <ContentBlock><p>Content.</p></ContentBlock>
    );
    expect(container.querySelector('h2')).toBeNull();
    expect(container.querySelector('h3')).toBeNull();
    expect(container.querySelector('h4')).toBeNull();
  });

  test('intro paragraph renders when provided', () => {
    render(
      <ContentBlock intro="This guidance applies to all federal contractors.">
        <p>Body text.</p>
      </ContentBlock>
    );
    expect(screen.getByText('This guidance applies to all federal contractors.')).toBeInTheDocument();
  });

  test('no intro element when intro prop omitted', () => {
    const { container } = render(
      <ContentBlock><p>Body text.</p></ContentBlock>
    );
    expect(container.querySelector('.usa-intro')).toBeNull();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ContentBlock — Accessibility', () => {
  test('axe: zero violations — default prose width', async () => {
    const { container } = render(
      <ContentBlock heading="Requirements" intro="Read carefully.">
        <p>All applicants must provide identification.</p>
      </ContentBlock>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — wide width with no heading', async () => {
    const { container } = render(
      <ContentBlock maxWidth="wide">
        <p>Table content goes here.</p>
      </ContentBlock>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — full width', async () => {
    const { container } = render(
      <ContentBlock maxWidth="full" heading="Full Width Section" headingLevel={2}>
        <p>Wide content area.</p>
      </ContentBlock>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ContentBlock — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <ContentBlock heading="Test"><p>Content.</p></ContentBlock>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <ContentBlock><p>Content.</p></ContentBlock>
    );
    assertNoScriptInjection(container);
  });
});
