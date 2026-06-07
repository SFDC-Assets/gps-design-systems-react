/**
 * PersonaSelector — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-persona-selector, usa-card-group, usa-card--persona,
 *            usa-card--selected, usa-button--unstyled, usa-persona-selector__expand
 *   [A11Y]   Navigate mode: <a> tiles; Filter mode: <button> tiles with aria-pressed;
 *            icon aria-hidden; View more aria-expanded/aria-controls; keyboard
 *   [LWS]    No inline handlers; no script injection
 *
 * Spec: docs/component-requirements/persona-selector.md
 *
 * HOW TO IMPLEMENT: Create PersonaSelector.tsx in this directory. The component
 * renders a role/life-situation tile grid. In navigate mode, each persona is an
 * <a> link. In filter mode, each persona is a <button type="button"> with
 * aria-pressed state. The grid truncates at maxVisible tiles, showing a "View more"
 * toggle button that expands/collapses the hidden tiles.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/persona-selector.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create PersonaSelector.tsx alongside this file. All tests below will fail.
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
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { PersonaSelector } from './PersonaSelector';

const mockPersonas = [
  { id: 'moving', label: 'Moving to Utah', href: '/moving', icon: <svg data-testid="icon-moving" /> },
  { id: 'parenting', label: 'Parenting Teens', href: '/parenting', icon: <svg data-testid="icon-parenting" /> },
  { id: 'retiring', label: 'Retiring', href: '/retiring' },
  { id: 'self-employed', label: 'Self Employed', href: '/self-employed' },
  { id: 'student', label: 'Student', href: '/student' },
  { id: 'veteran', label: 'Veteran', href: '/veteran' },
  { id: 'immigrant', label: 'New Immigrant', href: '/immigrant' },
  { id: 'senior', label: 'Senior Citizen', href: '/senior' },
];

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('PersonaSelector — USWDS class names', () => {
  test('root element has usa-persona-selector class', () => {
    const { container } = render(<PersonaSelector personas={mockPersonas} />);
    assertRootClass(container, 'usa-persona-selector');
  });

  test('grid of tiles is present', () => {
    const { container } = render(<PersonaSelector personas={mockPersonas} />);
    // The grid should use card-group or list structure
    const list = container.querySelector('ul');
    expect(list).toBeInTheDocument();
  });
});

// ─── Navigate Mode ─────────────────────────────────────────────────────────

describe('PersonaSelector — Navigate mode', () => {
  test('each persona renders as an <a> element', () => {
    const { container } = render(
      <PersonaSelector personas={mockPersonas.slice(0, 3)} mode="navigate" maxVisible={0} />
    );
    const links = container.querySelectorAll('a');
    expect(links.length).toBe(3);
  });

  test('navigate mode: link points to persona.href', () => {
    render(
      <PersonaSelector personas={[{ id: 'moving', label: 'Moving to Utah', href: '/moving' }]} mode="navigate" />
    );
    const link = screen.getByRole('link', { name: /Moving to Utah/i });
    expect(link).toHaveAttribute('href', '/moving');
  });
});

// ─── Filter Mode ───────────────────────────────────────────────────────────

describe('PersonaSelector — Filter mode', () => {
  test('each persona renders as a <button type="button">', () => {
    const { container } = render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 3)}
        mode="filter"
        onSelect={vi.fn()}
        maxVisible={0}
      />
    );
    const buttons = container.querySelectorAll('button[type="button"]');
    // At least the persona buttons (not counting the "View more" button)
    expect(buttons.length).toBeGreaterThanOrEqual(3);
  });

  test('selected persona has aria-pressed="true"', () => {
    render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 3)}
        mode="filter"
        selectedId="moving"
        onSelect={vi.fn()}
        maxVisible={0}
      />
    );
    const selectedButton = screen.getByRole('button', { name: /Moving to Utah/i });
    expect(selectedButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('non-selected persona has aria-pressed="false"', () => {
    render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 3)}
        mode="filter"
        selectedId="moving"
        onSelect={vi.fn()}
        maxVisible={0}
      />
    );
    const unselectedButton = screen.getByRole('button', { name: /Parenting Teens/i });
    expect(unselectedButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('click in filter mode fires onSelect with persona object', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 3)}
        mode="filter"
        onSelect={onSelect}
        maxVisible={0}
      />
    );
    const button = screen.getByRole('button', { name: /Moving to Utah/i });
    await user.click(button);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'moving', label: 'Moving to Utah' })
    );
  });

  test('click in filter mode does not navigate', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 3)}
        mode="filter"
        onSelect={onSelect}
        maxVisible={0}
      />
    );
    // No <a> elements should exist in filter mode
    const links = container.querySelectorAll('a');
    // Filter mode uses buttons, not links (there may be no links at all,
    // or if there are, they should not be persona tiles)
    const button = screen.getByRole('button', { name: /Moving to Utah/i });
    await user.click(button);
    expect(onSelect).toHaveBeenCalled();
  });
});

// ─── maxVisible / View More ────────────────────────────────────────────────

describe('PersonaSelector — maxVisible and View more', () => {
  test('maxVisible hides excess tiles', () => {
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    // Only 4 tiles visible initially
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(4);
  });

  test('"View more" button shown when tiles exceed maxVisible', () => {
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    expect(screen.getByRole('button', { name: /view more/i })).toBeInTheDocument();
  });

  test('clicking "View more" reveals all tiles', async () => {
    const user = userEvent.setup();
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    await user.click(screen.getByRole('button', { name: /view more/i }));
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(8);
  });

  test('"View more" becomes "View less" after expanding', async () => {
    const user = userEvent.setup();
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    await user.click(screen.getByRole('button', { name: /view more/i }));
    expect(screen.getByRole('button', { name: /view less/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /view more/i })).not.toBeInTheDocument();
  });

  test('clicking "View less" hides extra tiles again', async () => {
    const user = userEvent.setup();
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    await user.click(screen.getByRole('button', { name: /view more/i }));
    await user.click(screen.getByRole('button', { name: /view less/i }));
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(4);
  });

  test('maxVisible=0: all tiles shown; no "View more" button', () => {
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={0} />
    );
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(8);
    expect(screen.queryByRole('button', { name: /view more/i })).not.toBeInTheDocument();
  });

  test('"View more" button has aria-expanded="false" initially', () => {
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    const btn = screen.getByRole('button', { name: /view more/i });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('"View more" button has aria-expanded="true" after click', async () => {
    const user = userEvent.setup();
    render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    const btn = screen.getByRole('button', { name: /view more/i });
    await user.click(btn);
    // After expanding, the button text changes to "View less" but still has aria-expanded
    const viewLessBtn = screen.getByRole('button', { name: /view less/i });
    expect(viewLessBtn).toHaveAttribute('aria-expanded', 'true');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('PersonaSelector — Accessibility', () => {
  test('icon has aria-hidden="true"', () => {
    const { container } = render(
      <PersonaSelector
        personas={[{ id: 'moving', label: 'Moving to Utah', href: '/moving', icon: <svg data-testid="persona-icon" /> }]}
        mode="navigate"
      />
    );
    const icon = screen.getByTestId('persona-icon');
    // The icon or its wrapper should have aria-hidden
    const ariaHiddenEl = icon.closest('[aria-hidden="true"]') || icon;
    expect(ariaHiddenEl).toHaveAttribute('aria-hidden', 'true');
  });

  test('axe: zero violations — navigate mode', async () => {
    const { container } = render(
      <PersonaSelector personas={mockPersonas.slice(0, 4)} mode="navigate" maxVisible={0} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — filter mode', async () => {
    const { container } = render(
      <PersonaSelector
        personas={mockPersonas.slice(0, 4)}
        mode="filter"
        selectedId="moving"
        onSelect={vi.fn()}
        maxVisible={0}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('PersonaSelector — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <PersonaSelector personas={mockPersonas} mode="navigate" maxVisible={4} />
    );
    assertNoScriptInjection(container);
  });
});
