/**
 * Highlight — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-highlight, usa-highlight--sm, usa-highlight--lg,
 *            usa-highlight--primary, usa-highlight--secondary
 *   [A11Y]   role="note"; heading level; no icon; no dismiss button;
 *            not role="alert"; WCAG 1.4.3 contrast
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/highlight.md
 *
 * HOW TO IMPLEMENT: Create Highlight.tsx in this directory. The component renders
 * a typographic emphasis block with a left border and larger-than-body text.
 * It supports size modifiers (sm/md/lg), color modifiers (default/primary/secondary),
 * an optional heading, and uses role="note" for supplementary information semantics.
 * No icon, no dismiss button, no action — purely presentational emphasis.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/highlight.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Highlight.tsx alongside this file. All tests below will fail.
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
import { Highlight } from './Highlight';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Highlight — USWDS class names', () => {
  test('root element has usa-highlight class', () => {
    const { container } = render(
      <Highlight>Applicants must submit forms by June 30, 2025.</Highlight>
    );
    assertRootClass(container, 'usa-highlight');
  });

  test('size="sm" applies usa-highlight--sm class', () => {
    const { container } = render(
      <Highlight size="sm">Small highlight text.</Highlight>
    );
    assertUSWDSClass(container, 'usa-highlight--sm');
  });

  test('size="lg" applies usa-highlight--lg class', () => {
    const { container } = render(
      <Highlight size="lg">Large highlight text.</Highlight>
    );
    assertUSWDSClass(container, 'usa-highlight--lg');
  });

  test('size="md" (default) does not apply sm or lg modifier', () => {
    const { container } = render(
      <Highlight>Default size text.</Highlight>
    );
    assertNoUSWDSClass(container, 'usa-highlight--sm');
    assertNoUSWDSClass(container, 'usa-highlight--lg');
  });

  test('color="primary" applies usa-highlight--primary class', () => {
    const { container } = render(
      <Highlight color="primary">Primary colored text.</Highlight>
    );
    assertUSWDSClass(container, 'usa-highlight--primary');
  });

  test('color="secondary" applies usa-highlight--secondary class', () => {
    const { container } = render(
      <Highlight color="secondary">Secondary colored text.</Highlight>
    );
    assertUSWDSClass(container, 'usa-highlight--secondary');
  });

  test('color="default" does not apply color modifier classes', () => {
    const { container } = render(
      <Highlight>Default color text.</Highlight>
    );
    assertNoUSWDSClass(container, 'usa-highlight--primary');
    assertNoUSWDSClass(container, 'usa-highlight--secondary');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Highlight — Rendering', () => {
  test('children text renders', () => {
    render(<Highlight>Applicants must submit forms by June 30, 2025.</Highlight>);
    expect(screen.getByText('Applicants must submit forms by June 30, 2025.')).toBeInTheDocument();
  });

  test('heading renders at specified headingLevel', () => {
    const { container } = render(
      <Highlight heading="Important deadline" headingLevel={3}>
        Submit by June 30.
      </Highlight>
    );
    const heading = container.querySelector('h3');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Important deadline');
  });

  test('heading renders at specified headingLevel=4', () => {
    const { container } = render(
      <Highlight heading="Key finding" headingLevel={4}>
        Data shows improvement.
      </Highlight>
    );
    const heading = container.querySelector('h4');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Key finding');
  });

  test('no heading element when heading prop omitted', () => {
    const { container } = render(<Highlight>Just text.</Highlight>);
    expect(container.querySelector('h3')).toBeNull();
    expect(container.querySelector('h4')).toBeNull();
    expect(container.querySelector('h5')).toBeNull();
  });

  test('no icon element in DOM', () => {
    const { container } = render(<Highlight>Content.</Highlight>);
    // Highlight does not render any icon wrapper
    expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  test('no dismiss button in DOM', () => {
    render(<Highlight>Content.</Highlight>);
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /dismiss/i })).not.toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Highlight — Accessibility', () => {
  test('root element has role="note"', () => {
    render(<Highlight>Supplementary information.</Highlight>);
    const noteEl = screen.getByRole('note');
    expect(noteEl).toBeInTheDocument();
  });

  test('axe: zero violations — default', async () => {
    const { container } = render(
      <Highlight>Applicants must submit forms by June 30, 2025.</Highlight>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — with heading and color', async () => {
    const { container } = render(
      <Highlight heading="Key Policy" headingLevel={3} color="primary" size="lg">
        All federal contractors must comply.
      </Highlight>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Highlight — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<Highlight>Content.</Highlight>);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Highlight>Content.</Highlight>);
    assertNoScriptInjection(container);
  });
});
