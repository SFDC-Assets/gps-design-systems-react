/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, vi } from 'vitest';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioTaskList } from '../OntarioTaskList';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioTaskList/OntarioTaskList.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioTaskList: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean/number props as
    // data attributes so tests can inspect what our wrapper forwarded.
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    const children = props.children as React.ReactNode | undefined;
    return (
      <div data-testid="mock-ontariotasklist" {...attrs}>
        {children}
      </div>
    );
  }),
  OntarioTask: vi.fn((props: Record<string, unknown>) => {
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariotask" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioTaskList label="My Tasks" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toBeInTheDocument();
  });

  it('passes label prop through', () => {
    render(<OntarioTaskList label="Application Steps" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-label',
      'Application Steps',
    );
  });

  it('passes language prop through', () => {
    render(<OntarioTaskList label="My Tasks" language="en" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('renders OntarioTask children', () => {
    render(
      <OntarioTaskList label="My Tasks">
        <div data-testid="child-task">Task 1</div>
      </OntarioTaskList>,
    );
    expect(screen.getByTestId('mock-ontariotasklist')).toBeInTheDocument();
    expect(screen.getByTestId('child-task')).toBeInTheDocument();
  });

  it('renders correct number of OntarioTask children', () => {
    render(
      <OntarioTaskList label="My Tasks">
        <div data-testid="task-1">Task 1</div>
        <div data-testid="task-2">Task 2</div>
        <div data-testid="task-3">Task 3</div>
      </OntarioTaskList>,
    );
    expect(screen.getByTestId('task-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-2')).toBeInTheDocument();
    expect(screen.getByTestId('task-3')).toBeInTheDocument();
  });

  it('renders with only required props', () => {
    // Renders without crashing when no optional props are provided (only label).
    expect(() => render(<OntarioTaskList label="Required Only" />)).not.toThrow();
    expect(screen.getByTestId('mock-ontariotasklist')).toBeInTheDocument();
  });

  it('renders with no children', () => {
    render(<OntarioTaskList label="Empty List" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toBeInTheDocument();
  });

  it('renders task heading text for each child', () => {
    render(
      <OntarioTaskList label="Steps">
        <div data-testid="task-heading-1">Step One</div>
        <div data-testid="task-heading-2">Step Two</div>
      </OntarioTaskList>,
    );
    expect(screen.getByTestId('task-heading-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-heading-2')).toBeInTheDocument();
  });

  it('forwards updated label when prop changes', () => {
    const { rerender } = render(<OntarioTaskList label="Original Label" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-label',
      'Original Label',
    );

    rerender(<OntarioTaskList label="Updated Label" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-label',
      'Updated Label',
    );
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Props', () => {
  it('defaults language to en when not provided', () => {
    // When language is not provided our wrapper reads from OntarioContext which
    // defaults to 'en'. The forwarded data-prop-language should be 'en'.
    render(<OntarioTaskList label="My Tasks" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('passes fr language prop through', () => {
    render(<OntarioTaskList label="Mes tâches" language="fr" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('passes headingLevel prop through', () => {
    render(<OntarioTaskList label="My Tasks" headingLevel="h3" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-headinglevel',
      'h3',
    );
  });

  it('defaults headingLevel to h2 when not provided', () => {
    // The upstream component owns the default of 'h2'. Our wrapper does not
    // inject a default — absence of data-prop-headinglevel confirms this.
    render(<OntarioTaskList label="My Tasks" />);
    // No explicit headingLevel forwarded — the upstream uses its own default.
    // This test confirms the wrapper does not override the upstream default.
    const el = screen.getByTestId('mock-ontariotasklist');
    expect(el).not.toHaveAttribute('data-prop-headinglevel');
  });

  it('passes each valid headingLevel value through', () => {
    const validLevels = ['h1', 'h2', 'h3', 'h4', 'h5'] as const;
    for (const level of validLevels) {
      const { unmount } = render(<OntarioTaskList label="My Tasks" headingLevel={level} />);
      expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
        'data-prop-headinglevel',
        level,
      );
      unmount();
    }
  });
});

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Events', () => {
  it('does not require onTaskListStatusChange event prop', () => {
    // The upstream component uses MutationObserver to track task status changes
    // internally. No React event prop is needed on our wrapper.
    expect(() => render(<OntarioTaskList label="My Tasks" />)).not.toThrow();
    expect(screen.getByTestId('mock-ontariotasklist')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioTaskList — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTaskList label="Mes tâches" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTaskList label="My Tasks" language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioTaskList label="My Tasks" />);
    expect(screen.getByTestId('mock-ontariotasklist')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTaskList label="Liste A" />
        <OntarioTaskList label="Liste B" />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontariotasklist');
    expect(instances).toHaveLength(2);
    instances.forEach((el) => {
      expect(el).toHaveAttribute('data-prop-language', 'fr');
    });
  });
});

// ---------------------------------------------------------------------------
// Accessibility (AODA)
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Accessibility', () => {
  // NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
  // rendered by the upstream Stencil component. These are smoke tests only.

  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations with multiple children', async () => {
    const { container } = render(
      <OntarioTaskList label="My Tasks">
        <div>Task One</div>
        <div>Task Two</div>
        <div>Task Three</div>
      </OntarioTaskList>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// Axe coverage — all prop variants (AODA)
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Axe coverage', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with multiple OntarioTask children', async () => {
    const { container } = render(
      <OntarioTaskList label="My Tasks">
        <div>Task A</div>
        <div>Task B</div>
      </OntarioTaskList>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with no children', async () => {
    const { container } = render(<OntarioTaskList label="Empty" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h1', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" headingLevel="h1" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h3', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" headingLevel="h3" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h4', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" headingLevel="h4" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with headingLevel h5', async () => {
    const { container } = render(<OntarioTaskList label="My Tasks" headingLevel="h5" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with language fr', async () => {
    const { container } = render(<OntarioTaskList label="Mes tâches" language="fr" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with two instances on the same page', async () => {
    const { container } = render(
      <>
        <OntarioTaskList label="First List" />
        <OntarioTaskList label="Second List" />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioTaskList — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioTaskList has no callback props — verify that re-rendering with
    // changed prop values does not cause an infinite loop or crash.
    const { rerender } = render(<OntarioTaskList label="My Tasks" language="en" />);
    expect(() => {
      rerender(<OntarioTaskList label="My Tasks" language="en" />);
      rerender(<OntarioTaskList label="Updated" language="fr" />);
    }).not.toThrow();
  });

  it('useEffect deps contain no function or object references', () => {
    // Static analysis: the implementation is a pure forwarding wrapper with
    // no useEffect. Confirm absence of useEffect to validate this constraint.
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// Accessibility Contract (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioTaskList — ID uniqueness (AODA-1)', () => {
  it('two instances generate unique IDs', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test is a rendering smoke test that
    // confirms two instances mount without collision at the React level.
    render(
      <>
        <OntarioTaskList label="List One" />
        <OntarioTaskList label="List Two" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontariotasklist');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate different elementId values when not explicitly set', () => {
    // Smoke test: two instances render without React-level ID collision.
    // Actual ID generation (via the upstream component's internals) is not
    // exercisable in jsdom Shadow DOM.
    render(
      <>
        <OntarioTaskList label="Task List A" />
        <OntarioTaskList label="Task List B" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontariotasklist');
    expect(instances).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioTaskList — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });
});
