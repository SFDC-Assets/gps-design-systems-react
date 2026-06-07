/**
 * PageFeedback — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-page-feedback, usa-page-feedback__question,
 *            usa-page-feedback__confirmation
 *   [A11Y]   role="group" with aria-label on rating buttons; thumbs accessible names;
 *            aria-live="polite" on thank-you; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/page-feedback.md
 *
 * HOW TO IMPLEMENT: Create PageFeedback.tsx in this directory. The component
 * renders a compact page-usefulness rating widget. Default type="binary" shows
 * thumbs up/down. After rating, optionally shows a follow-up textarea, then
 * transitions to a thank-you message. One-way state: initial -> rated (follow-up)
 * -> completed. No re-rating.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/page-feedback.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create PageFeedback.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  axe,
  assertUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { PageFeedback } from './PageFeedback';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('PageFeedback — USWDS class names', () => {
  test('root element has usa-page-feedback class', () => {
    const { container } = render(<PageFeedback onRate={() => {}} />);
    assertRootClass(container, 'usa-page-feedback');
  });

  test('question text has usa-page-feedback__question class', () => {
    const { container } = render(<PageFeedback onRate={() => {}} />);
    assertUSWDSClass(container, 'usa-page-feedback__question');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('PageFeedback — Rendering', () => {
  test('default question "Was this page helpful?" renders', () => {
    render(<PageFeedback onRate={() => {}} />);
    expect(screen.getByText('Was this page helpful?')).toBeInTheDocument();
  });

  test('custom question renders when provided', () => {
    render(<PageFeedback question="Did you find what you needed?" onRate={() => {}} />);
    expect(screen.getByText('Did you find what you needed?')).toBeInTheDocument();
  });

  test('type="binary": thumbs up + thumbs down buttons visible', () => {
    render(<PageFeedback type="binary" onRate={() => {}} />);
    expect(screen.getByRole('button', { name: /yes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /no/i })).toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('PageFeedback — Interactions', () => {
  test('thumbs up click fires onRate("yes")', async () => {
    const user = userEvent.setup();
    const onRate = vi.fn();
    render(<PageFeedback onRate={onRate} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(onRate).toHaveBeenCalledWith('yes');
  });

  test('thumbs down click fires onRate("no")', async () => {
    const user = userEvent.setup();
    const onRate = vi.fn();
    render(<PageFeedback onRate={onRate} />);
    await user.click(screen.getByRole('button', { name: /no/i }));
    expect(onRate).toHaveBeenCalledWith('no');
  });

  test('after rating without followUpQuestion: rating controls replaced by thank-you message', async () => {
    const user = userEvent.setup();
    render(<PageFeedback onRate={() => {}} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(screen.getByText('Thank you for your feedback.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /yes/i })).not.toBeInTheDocument();
  });

  test('followUpQuestion: textarea + Submit + Skip shown after rating', async () => {
    const user = userEvent.setup();
    render(
      <PageFeedback
        onRate={() => {}}
        followUpQuestion="What could we improve?"
        onFollowUp={() => {}}
      />
    );
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(screen.getByText('What could we improve?')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /skip/i })).toBeInTheDocument();
  });

  test('submit follow-up fires onFollowUp(text)', async () => {
    const user = userEvent.setup();
    const onFollowUp = vi.fn();
    render(
      <PageFeedback
        onRate={() => {}}
        followUpQuestion="Tell us more"
        onFollowUp={onFollowUp}
      />
    );
    await user.click(screen.getByRole('button', { name: /yes/i }));
    const textarea = screen.getByRole('textbox');
    await user.type(textarea, 'The navigation was confusing');
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(onFollowUp).toHaveBeenCalledWith('The navigation was confusing');
  });

  test('submit follow-up shows thank-you message', async () => {
    const user = userEvent.setup();
    render(
      <PageFeedback
        onRate={() => {}}
        followUpQuestion="Tell us more"
        onFollowUp={() => {}}
      />
    );
    await user.click(screen.getByRole('button', { name: /yes/i }));
    await user.type(screen.getByRole('textbox'), 'Feedback text');
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(screen.getByText('Thank you for your feedback.')).toBeInTheDocument();
  });

  test('skip goes directly to thank-you; onFollowUp not called', async () => {
    const user = userEvent.setup();
    const onFollowUp = vi.fn();
    render(
      <PageFeedback
        onRate={() => {}}
        followUpQuestion="Tell us more"
        onFollowUp={onFollowUp}
      />
    );
    await user.click(screen.getByRole('button', { name: /yes/i }));
    await user.click(screen.getByRole('button', { name: /skip/i }));
    expect(onFollowUp).not.toHaveBeenCalled();
    expect(screen.getByText('Thank you for your feedback.')).toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('PageFeedback — Accessibility', () => {
  test('rating buttons in role="group" with aria-label matching question', () => {
    render(<PageFeedback onRate={() => {}} />);
    const group = screen.getByRole('group', { name: 'Was this page helpful?' });
    expect(group).toBeInTheDocument();
  });

  test('thumbs up has accessible name including full context', () => {
    render(<PageFeedback onRate={() => {}} />);
    const yesBtn = screen.getByRole('button', { name: /yes, this page was helpful/i });
    expect(yesBtn).toBeInTheDocument();
  });

  test('thumbs down has accessible name including full context', () => {
    render(<PageFeedback onRate={() => {}} />);
    const noBtn = screen.getByRole('button', { name: /no, this page was not helpful/i });
    expect(noBtn).toBeInTheDocument();
  });

  test('thank-you message announced via aria-live="polite"', async () => {
    const user = userEvent.setup();
    const { container } = render(<PageFeedback onRate={() => {}} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
    expect(liveRegion!.textContent).toContain('Thank you for your feedback.');
  });

  test('axe: zero violations — initial state', async () => {
    const { container } = render(<PageFeedback onRate={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — follow-up state', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <PageFeedback
        onRate={() => {}}
        followUpQuestion="How can we improve?"
        onFollowUp={() => {}}
      />
    );
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — thank-you state', async () => {
    const user = userEvent.setup();
    const { container } = render(<PageFeedback onRate={() => {}} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('PageFeedback — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<PageFeedback onRate={() => {}} />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<PageFeedback onRate={() => {}} />);
    assertNoScriptInjection(container);
  });
});
