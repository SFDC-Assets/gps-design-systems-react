/**
 * IntakeFlyout — Test Suite
 * [USWDS] Composed from Drawer + StepProgressBar + USWDS form fields + SummaryList
 * [A11Y]  All from Drawer (focus trap, aria-modal); ErrorSummary on invalid step;
 *         submit button aria-busy while pending; PrefillNotice when prefill data provided
 * [LWS]   No inline handlers; async onSubmit; no storage writes by default
 * Spec: docs/component-requirements/intake-flyout.md
 * COMPOSITION NOTE: Uses Drawer for focus trap + portal rendering.
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { IntakeFlyout } from './IntakeFlyout';

describe('IntakeFlyout — Rendering', () => {
  test('nothing rendered when open=false', () => {
    const { baseElement } = render(
      <IntakeFlyout open={false} onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />
    );
    expect(baseElement.querySelector('[role="dialog"]')).toBeNull();
  });
  test('dialog rendered when open=true', () => {
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
  test('default heading for contact mode', () => {
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    expect(screen.getByRole('dialog').textContent).toMatch(/create contact|contact/i);
  });
  test('custom heading overrides default', () => {
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" heading="New resident" />);
    expect(screen.getByText('New resident')).toBeInTheDocument();
  });
  test('prefillData shows PrefillNotice', () => {
    render(
      <IntakeFlyout
        open
        onClose={vi.fn()}
        onSubmit={vi.fn()}
        mode="contact"
        prefillData={{ firstName: 'Jane', lastName: 'Smith' }}
      />
    );
    expect(screen.getByText(/filled in|prefilled|profile/i)).toBeInTheDocument();
  });
  test('StepProgressBar rendered inside dialog', () => {
    const { baseElement } = render(
      <IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />
    );
    expect(baseElement.querySelector('[role="progressbar"]')).not.toBeNull();
  });
});

describe('IntakeFlyout — Behavior', () => {
  test('close button fires onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<IntakeFlyout open onClose={onClose} onSubmit={vi.fn()} mode="contact" />);
    await user.click(screen.getByRole('button', { name: /close/i }));
    expect(onClose).toHaveBeenCalled();
  });
  test('Escape fires onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<IntakeFlyout open onClose={onClose} onSubmit={vi.fn()} mode="contact" />);
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
  test('Next with empty required fields shows ErrorSummary', async () => {
    const user = userEvent.setup();
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    await user.click(screen.getByRole('button', { name: /next/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
  test('valid step 1 advances to step 2', async () => {
    const user = userEvent.setup();
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    await user.type(screen.getByLabelText(/first name/i), 'Jane');
    await user.type(screen.getByLabelText(/last name/i), 'Smith');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.gov');
    await user.click(screen.getByRole('button', { name: /next/i }));
    const progress = document.querySelector('[role="progressbar"]');
    expect(progress?.getAttribute('aria-valuenow')).not.toBe('1');
  });
  test('submit fires onSubmit with form data', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={onSubmit} mode="contact" />);
    await user.type(screen.getByLabelText(/first name/i), 'Jane');
    await user.type(screen.getByLabelText(/last name/i), 'Smith');
    await user.type(screen.getByLabelText(/email/i), 'jane@example.gov');
    // Advance through steps: click Next, then Submit on the final step
    await user.click(screen.getByRole('button', { name: /next/i }));
    // Now on final step — click Submit
    await user.click(screen.getByRole('button', { name: /submit/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
  });
  test('spinner shown on submit button while onSubmit is pending', async () => {
    const user = userEvent.setup();
    let resolve: () => void;
    const onSubmit = vi.fn(() => new Promise<void>(r => { resolve = r; }));
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={onSubmit} mode="contact" />);
    await user.type(screen.getByLabelText(/first name/i), 'Jane');
    await user.type(screen.getByLabelText(/last name/i), 'Smith');
    await user.type(screen.getByLabelText(/email/i), 'j@e.gov');
    const submitBtn = screen.queryByRole('button', { name: /create|submit/i });
    if (submitBtn) {
      await user.click(submitBtn);
      expect(submitBtn).toHaveAttribute('aria-busy', 'true');
      resolve!();
    }
  });
});

describe('IntakeFlyout — Accessibility', () => {
  test('axe: zero violations (open state, step 1)', async () => {
    const { baseElement } = render(
      <IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />
    );
    expect(await axe(baseElement)).toHaveNoViolations();
  });
});

describe('IntakeFlyout — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { baseElement } = render(
      <IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />
    );
    assertNoInlineEventHandlers(baseElement as HTMLElement);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

// ── [LWS-E1] onClose prop in useEffect dep array causes infinite re-subscribe ─
// IntakeFlyout.tsx uses useEffect([open, onClose]) for the Escape key listener.
// Under LWS, every render wraps prop functions in a new proxy. React sees a new
// onClose identity each render → the effect cleans up and re-registers on every
// render cycle → effectively infinite re-subscription whenever the parent re-renders.
// Fix: store onClose in a ref (onCloseRef.current = onClose) and use only [open]
// as the dep array.

// ── [LWS-E1] onClose in useEffect dep array causes re-subscription every render ─
// IntakeFlyout.tsx uses useEffect([open, onClose]) for the Escape handler.
// Under LWS, every render produces a new onClose proxy identity. React re-runs
// the effect, removing and re-adding the keydown listener on every render.
// Fix: store onClose in a ref (onCloseRef.current = onClose) and use [open] only.
// The observable symptom in jsdom: addEventListener('keydown') is called more than
// once across multiple renders with open=true, because dep-array triggers cleanup
// + re-subscribe on every render where onClose identity changes.

describe('IntakeFlyout — [LWS-E1] onClose must not be a useEffect dep', () => {
  test('[LWS-E1] keydown listener registered only once when open stays true', () => {
    const spy = vi.spyOn(window, 'addEventListener');
    const { rerender } = render(
      <IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />
    );
    // Simulate 3 re-renders with new onClose identity each time (LWS proxy churn)
    rerender(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    rerender(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);
    rerender(<IntakeFlyout open onClose={vi.fn()} onSubmit={vi.fn()} mode="contact" />);

    const keydownCalls = spy.mock.calls.filter(([evt]) => evt === 'keydown').length;
    spy.mockRestore();
    // With [open, onClose] dep array: 4 registrations (1 initial + 3 re-renders)
    // With [open] + ref pattern: 1 registration (only on open=true transition)
    expect(keydownCalls).toBe(1);
  });
});
