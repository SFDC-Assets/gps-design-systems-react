/**
 * ArticleLayout — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-article, usa-article__heading, usa-article__meta, usa-prose,
 *            usa-intro, usa-tag-group
 *   [A11Y]   <article> root landmark; heading level; <time datetime>;
 *            hero image alt/caption; tags as links or plain text;
 *            invalid date handling; WCAG 2.4.6
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/article-layout.md
 *
 * HOW TO IMPLEMENT: Create ArticleLayout.tsx in this directory. The component
 * renders a full editorial layout as an <article> element containing: optional
 * hero image (using Figure component), heading, meta row with dates as <time>
 * elements, optional lead text in usa-intro, children in usa-prose, and
 * optional tags rendered as links or plain text in a usa-tag-group.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/article-layout.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ArticleLayout.tsx alongside this file. All tests below will fail.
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
import { ArticleLayout } from './ArticleLayout';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ArticleLayout — USWDS class names', () => {
  test('root element has usa-article class', () => {
    const { container } = render(
      <ArticleLayout heading="New Grant Program Announced">
        <p>Details here.</p>
      </ArticleLayout>
    );
    assertRootClass(container, 'usa-article');
  });

  test('heading element has usa-article__heading class', () => {
    const { container } = render(
      <ArticleLayout heading="New Grant Program Announced">
        <p>Details here.</p>
      </ArticleLayout>
    );
    assertUSWDSClass(container, 'usa-article__heading');
  });

  test('meta row has usa-article__meta class when dates provided', () => {
    const { container } = render(
      <ArticleLayout heading="Title" publishedDate="2025-06-01">
        <p>Content.</p>
      </ArticleLayout>
    );
    assertUSWDSClass(container, 'usa-article__meta');
  });

  test('body content is wrapped in usa-prose', () => {
    const { container } = render(
      <ArticleLayout heading="Title">
        <p>Content.</p>
      </ArticleLayout>
    );
    assertUSWDSClass(container, 'usa-prose');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ArticleLayout — Rendering', () => {
  test('root is <article> element', () => {
    const { container } = render(
      <ArticleLayout heading="Title">
        <p>Content.</p>
      </ArticleLayout>
    );
    const root = container.firstElementChild!;
    expect(root.tagName.toLowerCase()).toBe('article');
  });

  test('heading renders at default headingLevel=1', () => {
    const { container } = render(
      <ArticleLayout heading="New Grant Program Announced">
        <p>Content.</p>
      </ArticleLayout>
    );
    const h1 = container.querySelector('h1');
    expect(h1).toBeInTheDocument();
    expect(h1).toHaveTextContent('New Grant Program Announced');
  });

  test('heading renders at specified headingLevel=2', () => {
    const { container } = render(
      <ArticleLayout heading="Section Title" headingLevel={2}>
        <p>Content.</p>
      </ArticleLayout>
    );
    const h2 = container.querySelector('h2');
    expect(h2).toBeInTheDocument();
    expect(h2).toHaveTextContent('Section Title');
  });

  test('publishedDate renders with <time datetime="ISO-8601">', () => {
    const { container } = render(
      <ArticleLayout heading="Title" publishedDate="2025-06-01">
        <p>Content.</p>
      </ArticleLayout>
    );
    const timeEl = container.querySelector('time[datetime="2025-06-01"]');
    expect(timeEl).toBeInTheDocument();
  });

  test('updatedDate renders with <time datetime="ISO-8601"> when provided', () => {
    const { container } = render(
      <ArticleLayout heading="Title" publishedDate="2025-06-01" updatedDate="2025-06-15">
        <p>Content.</p>
      </ArticleLayout>
    );
    const timeEl = container.querySelector('time[datetime="2025-06-15"]');
    expect(timeEl).toBeInTheDocument();
  });

  test('heroImage renders as Figure component with src/alt/caption', () => {
    const { container } = render(
      <ArticleLayout
        heading="Title"
        heroImage={{ src: '/img.jpg', alt: 'Capitol', caption: 'The Capitol building' }}
      >
        <p>Content.</p>
      </ArticleLayout>
    );
    const img = container.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/img.jpg');
    expect(img).toHaveAttribute('alt', 'Capitol');
    expect(screen.getByText('The Capitol building')).toBeInTheDocument();
  });

  test('leadText renders in usa-intro styling', () => {
    const { container } = render(
      <ArticleLayout heading="Title" leadText="The federal government announced a new program.">
        <p>Body content.</p>
      </ArticleLayout>
    );
    expect(screen.getByText('The federal government announced a new program.')).toBeInTheDocument();
    assertUSWDSClass(container, 'usa-intro');
  });
});

// ─── Tags ──────────────────────────────────────────────────────────────────

describe('ArticleLayout — Tags', () => {
  test('linked tags render as <a> elements', () => {
    render(
      <ArticleLayout
        heading="Title"
        tags={[{ label: 'Housing', href: '/topics/housing' }]}
      >
        <p>Content.</p>
      </ArticleLayout>
    );
    const link = screen.getByRole('link', { name: /Housing/i });
    expect(link).toHaveAttribute('href', '/topics/housing');
  });

  test('unlinked tags render as plain text', () => {
    const { container } = render(
      <ArticleLayout
        heading="Title"
        tags={[{ label: 'Policy' }]}
      >
        <p>Content.</p>
      </ArticleLayout>
    );
    expect(screen.getByText('Policy')).toBeInTheDocument();
    // Should not be wrapped in an <a>
    const tagEl = screen.getByText('Policy');
    expect(tagEl.closest('a')).toBeNull();
  });

  test('tags are rendered in usa-tag-group container', () => {
    const { container } = render(
      <ArticleLayout
        heading="Title"
        tags={[
          { label: 'Housing', href: '/topics/housing' },
          { label: 'Policy' },
        ]}
      >
        <p>Content.</p>
      </ArticleLayout>
    );
    assertUSWDSClass(container, 'usa-tag-group');
  });
});

// ─── Edge Cases ────────────────────────────────────────────────────────────

describe('ArticleLayout — Edge cases', () => {
  test('invalid date string: no date rendered, no crash', () => {
    const { container } = render(
      <ArticleLayout heading="Title" publishedDate="not-a-date">
        <p>Content.</p>
      </ArticleLayout>
    );
    // Should not crash
    expect(container.firstElementChild).toBeInTheDocument();
    // No <time> element for invalid date
    const timeEl = container.querySelector('time');
    expect(timeEl).toBeNull();
  });

  test('no optional props: renders minimal article with heading and body', () => {
    const { container } = render(
      <ArticleLayout heading="Minimal Article">
        <p>Just body content.</p>
      </ArticleLayout>
    );
    expect(container.querySelector('article')).toBeInTheDocument();
    expect(screen.getByText('Minimal Article')).toBeInTheDocument();
    expect(screen.getByText('Just body content.')).toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ArticleLayout — Accessibility', () => {
  test('root is <article> landmark', () => {
    render(
      <ArticleLayout heading="Title">
        <p>Content.</p>
      </ArticleLayout>
    );
    const article = screen.getByRole('article');
    expect(article).toBeInTheDocument();
  });

  test('axe: zero violations — full article', async () => {
    const { container } = render(
      <ArticleLayout
        heading="New Grant Program"
        publishedDate="2025-06-01"
        updatedDate="2025-06-15"
        leadText="The government announced a new program."
        heroImage={{ src: '/img.jpg', alt: 'Hero image' }}
        tags={[
          { label: 'Housing', href: '/housing' },
          { label: 'Policy' },
        ]}
      >
        <p>Article body content goes here.</p>
      </ArticleLayout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — minimal article', async () => {
    const { container } = render(
      <ArticleLayout heading="Title">
        <p>Content.</p>
      </ArticleLayout>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ArticleLayout — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <ArticleLayout heading="Title" publishedDate="2025-06-01">
        <p>Content.</p>
      </ArticleLayout>
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <ArticleLayout heading="Title">
        <p>Content.</p>
      </ArticleLayout>
    );
    assertNoScriptInjection(container);
  });
});
