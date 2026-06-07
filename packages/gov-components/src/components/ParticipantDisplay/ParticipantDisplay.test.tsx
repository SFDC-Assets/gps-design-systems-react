/**
 * ParticipantDisplay — Test Suite
 * [USWDS] usa-participant-display, usa-table usa-table--borderless (table layout),
 *         usa-button--unstyled for action buttons
 * [A11Y]  <table> with <caption>; th scope="col"; action buttons include participant name;
 *         empty state message; list layout alternative
 * [LWS]   No inline handlers; controlled via participants prop
 * Spec: docs/component-requirements/participant-display.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ParticipantDisplay } from './ParticipantDisplay';

const participants = [
  { id: '1', role: 'Complainant', name: 'Jane Smith', organization: 'ACME Corp' },
  { id: '2', role: 'Respondent', name: 'John Doe' },
];

describe('ParticipantDisplay — USWDS structure', () => {
  test('root has usa-participant-display class', () => {
    const { container } = render(<ParticipantDisplay participants={participants} />);
    assertUSWDSClass(container, 'usa-participant-display');
  });
  test('table layout: usa-table class present', () => {
    const { container } = render(<ParticipantDisplay participants={participants} layout="table" />);
    assertUSWDSClass(container, 'usa-table');
  });
});

describe('ParticipantDisplay — Rendering', () => {
  test('table with 2 data rows for 2 participants', () => {
    const { container } = render(<ParticipantDisplay participants={participants} layout="table" />);
    expect(container.querySelectorAll('tbody tr')).toHaveLength(2);
  });
  test('participant names visible', () => {
    render(<ParticipantDisplay participants={participants} />);
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
  test('participant roles visible', () => {
    render(<ParticipantDisplay participants={participants} />);
    expect(screen.getByText('Complainant')).toBeInTheDocument();
    expect(screen.getByText('Respondent')).toBeInTheDocument();
  });
  test('organization visible when provided', () => {
    render(<ParticipantDisplay participants={participants} />);
    expect(screen.getByText('ACME Corp')).toBeInTheDocument();
  });
  test('empty message shown when participants array is empty', () => {
    render(<ParticipantDisplay participants={[]} />);
    expect(screen.getByText(/no participants added/i)).toBeInTheDocument();
  });
  test('no edit/remove buttons when showActions=false (default)', () => {
    render(<ParticipantDisplay participants={participants} />);
    expect(screen.queryAllByRole('button', { name: /edit|remove/i })).toHaveLength(0);
  });
  test('edit and remove buttons shown when showActions=true', () => {
    render(<ParticipantDisplay participants={participants} showActions onEdit={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getAllByRole('button', { name: /edit/i })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: /remove/i })).toHaveLength(2);
  });
  test('no Organization column when no participant has organization', () => {
    const noOrg = [{ id: '1', role: 'Witness', name: 'Pat Lee' }];
    const { container } = render(<ParticipantDisplay participants={noOrg} layout="table" />);
    const headers = Array.from(container.querySelectorAll('th')).map(th => th.textContent?.toLowerCase());
    expect(headers).not.toContain('organization');
  });
});

describe('ParticipantDisplay — Interactions', () => {
  test('Edit button fires onEdit with participant', async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<ParticipantDisplay participants={participants} showActions onEdit={onEdit} onRemove={vi.fn()} />);
    await user.click(screen.getAllByRole('button', { name: /edit jane smith/i })[0]);
    expect(onEdit).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
  });
  test('Remove button fires onRemove with participant', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<ParticipantDisplay participants={participants} showActions onEdit={vi.fn()} onRemove={onRemove} />);
    await user.click(screen.getAllByRole('button', { name: /remove jane smith/i })[0]);
    expect(onRemove).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
  });
});

describe('ParticipantDisplay — Accessibility', () => {
  test('table has caption equal to heading', () => {
    render(<ParticipantDisplay participants={participants} layout="table" heading="Case participants" />);
    expect(screen.getByRole('table', { name: /case participants/i })).toBeInTheDocument();
  });
  test('action buttons include participant name in accessible label', () => {
    render(<ParticipantDisplay participants={participants} showActions onEdit={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByRole('button', { name: /edit jane smith/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /remove jane smith/i })).toBeInTheDocument();
  });
  test('axe: zero violations (table layout)', async () => {
    const { container } = render(
      <ParticipantDisplay participants={participants} layout="table" heading="Participants" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (list layout)', async () => {
    const { container } = render(<ParticipantDisplay participants={participants} layout="list" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ParticipantDisplay — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ParticipantDisplay participants={participants} />);
    assertNoInlineEventHandlers(container);
  });
});
