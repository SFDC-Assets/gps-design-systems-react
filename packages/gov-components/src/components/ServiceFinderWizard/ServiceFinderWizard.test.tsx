/**
 * ServiceFinderWizard — Test Suite
 * [USWDS] usa-service-finder; usa-fieldset+legend per question; usa-button-group for yesno
 * [A11Y]  Question as heading; fieldset+legend for radio/checkbox; StepProgressBar;
 *         focus moves to question heading on step change; error on required unanswered
 * [LWS]   No inline handlers; no storage writes; controlled step state
 * Spec: docs/component-requirements/service-finder-wizard.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ServiceFinderWizard } from './ServiceFinderWizard';

const steps = [
  {
    id: 'residency',
    question: 'Are you a California resident?',
    type: 'yesno' as const,
    options: [
      { value: 'yes', label: 'Yes', nextStepId: 'income' },
      { value: 'no', label: 'No', terminal: true },
    ],
  },
  {
    id: 'income',
    question: 'What is your household income?',
    type: 'single' as const,
    options: [
      { value: 'low', label: 'Under $30,000', terminal: true },
      { value: 'medium', label: '$30,000–$60,000', terminal: true },
      { value: 'high', label: 'Over $60,000', terminal: true },
    ],
  },
];

describe('ServiceFinderWizard — USWDS structure', () => {
  test('root has usa-service-finder class', () => {
    const { container } = render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    assertUSWDSClass(container, 'usa-service-finder');
  });
  test('yesno step uses button group', () => {
    const { container } = render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    assertUSWDSClass(container, 'usa-button-group');
  });
});

describe('ServiceFinderWizard — Rendering', () => {
  test('first question visible on mount', () => {
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    expect(screen.getByText('Are you a California resident?')).toBeInTheDocument();
  });
  test('default heading renders when heading prop provided', () => {
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} heading="Find the right service" />);
    expect(screen.getByText('Find the right service')).toBeInTheDocument();
  });
  test('StepProgressBar shown when showProgress=true (default)', () => {
    const { container } = render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} showProgress />);
    expect(container.querySelector('[role="progressbar"]')).not.toBeNull();
  });
  test('yesno step: Yes and No buttons visible', () => {
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    expect(screen.getByRole('button', { name: /yes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /no/i })).toBeInTheDocument();
  });
  test('no Back button on first step', () => {
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /back/i })).toBeNull();
  });
});

describe('ServiceFinderWizard — Interactions', () => {
  test('yesno selection advances to next step (or fires onComplete if terminal)', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<ServiceFinderWizard steps={steps} onComplete={onComplete} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    // Should advance to income question
    expect(screen.getByText('What is your household income?')).toBeInTheDocument();
  });
  test('terminal option fires onComplete with accumulated answers', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<ServiceFinderWizard steps={steps} onComplete={onComplete} />);
    await user.click(screen.getByRole('button', { name: /no/i }));
    expect(onComplete).toHaveBeenCalledWith({ residency: 'no' });
  });
  test('Back button returns to previous step with answer preserved', async () => {
    const user = userEvent.setup();
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(screen.getByText('What is your household income?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /back/i }));
    expect(screen.getByText('Are you a California resident?')).toBeInTheDocument();
  });
  test('single type: selecting option and continuing advances', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<ServiceFinderWizard steps={steps} onComplete={onComplete} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    await user.click(screen.getByRole('radio', { name: /under \$30,000/i }));
    expect(onComplete).toHaveBeenCalledWith({ residency: 'yes', income: 'low' });
  });
  test('onStepChange fires on each transition', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} onStepChange={onStepChange} />);
    await user.click(screen.getByRole('button', { name: /yes/i }));
    expect(onStepChange).toHaveBeenCalledWith('income', expect.objectContaining({ residency: 'yes' }));
  });
});

describe('ServiceFinderWizard — Accessibility', () => {
  test('question rendered as heading', () => {
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    const heading = screen.getByRole('heading', { name: /are you a california resident/i });
    expect(heading).toBeInTheDocument();
  });
  test('axe: zero violations on first step', async () => {
    const { container } = render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ServiceFinderWizard — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<ServiceFinderWizard steps={steps} onComplete={vi.fn()} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
