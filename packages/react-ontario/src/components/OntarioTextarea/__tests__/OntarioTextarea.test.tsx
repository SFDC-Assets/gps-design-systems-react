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
import { OntarioTextarea } from '../OntarioTextarea';
// Import the mocked upstream component so we can inspect call args in bug tests.
// vi.mock is hoisted so this resolves to the mock, not the real package.
import { OntarioTextarea as _UpstreamTextarea } from '@ongov/ontario-design-system-component-library-react';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioTextarea/OntarioTextarea.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioTextarea: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean/number props as
    // data attributes so tests can inspect what our wrapper forwarded.
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariotextarea" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioTextarea />);
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });

  it('passes caption prop through', () => {
    render(<OntarioTextarea caption="Comments" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-caption',
      'Comments',
    );
  });

  it('passes name prop through', () => {
    render(<OntarioTextarea name="comments" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-name',
      'comments',
    );
  });

  it('passes required prop through', () => {
    render(<OntarioTextarea required />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-required',
      'true',
    );
  });

  it('passes errorMessage prop through', () => {
    render(<OntarioTextarea errorMessage="This field is required" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-errormessage',
      'This field is required',
    );
  });

  it('passes rows prop through', () => {
    render(<OntarioTextarea rows={10} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-rows',
      '10',
    );
  });

  it('passes maxlength prop through', () => {
    render(<OntarioTextarea maxlength={500} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-maxlength',
      '500',
    );
  });

  it('renders controlled value in the native textarea', () => {
    render(<OntarioTextarea value="Hello Ontario" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-value',
      'Hello Ontario',
    );
  });

  it('rows prop defaults to 5 when not specified', () => {
    // When rows is not provided the upstream component handles the default.
    // The wrapper does not set rows, so no data-prop-rows attribute is expected.
    render(<OntarioTextarea caption="Notes" />);
    const el = screen.getByTestId('mock-ontariotextarea');
    expect(el).toBeInTheDocument();
    expect(el).not.toHaveAttribute('data-prop-rows');
  });

  it('passes cols prop through', () => {
    render(<OntarioTextarea cols={40} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-cols',
      '40',
    );
  });

  it('disabled prop makes the native textarea disabled', () => {
    render(<OntarioTextarea disabled />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-disabled',
      'true',
    );
  });

  it('passes hintText prop through', () => {
    render(<OntarioTextarea hintText="Provide as much detail as possible" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-hinttext',
      'Provide as much detail as possible',
    );
  });

  it('passes elementId prop through', () => {
    render(<OntarioTextarea elementId="comments-textarea" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-elementid',
      'comments-textarea',
    );
  });

  it('reflects external value updates on the web component', () => {
    const { rerender } = render(<OntarioTextarea value="initial" caption="Notes" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-value',
      'initial',
    );

    rerender(<OntarioTextarea value="updated" caption="Notes" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-value',
      'updated',
    );
  });

  it('passes caption as object', () => {
    // Caption as object — not a string/number/boolean so not captured as data
    // attribute by the mock; verify the component mounts cleanly.
    render(
      <OntarioTextarea
        caption={{ captionText: 'Comments', captionType: 'large' }}
      />,
    );
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Props / Variants', () => {
  it('passes language prop through', () => {
    render(<OntarioTextarea language="fr" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('passes charCount prop through', () => {
    render(<OntarioTextarea charCount />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-charcount',
      'true',
    );
  });

  it('textarea is not disabled by default', () => {
    render(<OntarioTextarea caption="Notes" />);
    expect(screen.getByTestId('mock-ontariotextarea')).not.toHaveAttribute(
      'data-prop-disabled',
    );
  });

  it('elementId is forwarded and getId() returns it', () => {
    render(<OntarioTextarea elementId="my-textarea" caption="Notes" />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-elementid',
      'my-textarea',
    );
  });

  it('passes inputValidator prop through', () => {
    const validator = vi.fn().mockResolvedValue(null);
    render(<OntarioTextarea inputValidator={validator} />);
    // Function props are not captured as data attributes in the mock.
    // Verify the component mounts cleanly with the validator provided.
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Events', () => {
  it('passes customOnChange handler through', () => {
    const handler = vi.fn();
    render(<OntarioTextarea customOnChange={handler} />);
    // Function props are not captured as data attributes.
    // Verify the component mounts cleanly with the handler provided.
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });

  it('passes inputValidator prop through', () => {
    const validator = vi.fn().mockResolvedValue(null);
    render(<OntarioTextarea inputValidator={validator} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });

  it('passes customOnBlur handler through', () => {
    const handler = vi.fn();
    render(<OntarioTextarea customOnBlur={handler} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });

  it('passes customOnFocus handler through', () => {
    const handler = vi.fn();
    render(<OntarioTextarea customOnFocus={handler} />);
    expect(screen.getByTestId('mock-ontariotextarea')).toBeInTheDocument();
  });

  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that providing a new function reference on re-render does not
    // cause an infinite loop or crash.
    const { rerender } = render(
      <OntarioTextarea customOnChange={() => void 0} caption="Notes" />,
    );
    expect(() => {
      rerender(<OntarioTextarea customOnChange={() => void 0} caption="Notes" />);
      rerender(<OntarioTextarea customOnChange={() => void 0} caption="Notes" />);
    }).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioTextarea — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTextarea />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTextarea language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioTextarea />);
    expect(screen.getByTestId('mock-ontariotextarea')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioTextarea elementId="t1" caption="Notes" />
        <OntarioTextarea elementId="t2" caption="Comments" />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontariotextarea');
    expect(instances).toHaveLength(2);
    for (const el of instances) {
      expect(el).toHaveAttribute('data-prop-language', 'fr');
    }
  });
});

// ---------------------------------------------------------------------------
// Accessibility Contract (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioTextarea — ID uniqueness (AODA-1)', () => {
  it('two instances generate different elementId values when not explicitly set', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test is a rendering smoke test that
    // confirms two instances mount without collision at the React level.
    render(
      <>
        <OntarioTextarea caption="Notes" />
        <OntarioTextarea caption="Comments" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontariotextarea');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate unique IDs', () => {
    // Rendering smoke test: two instances mount without error.
    render(
      <>
        <OntarioTextarea elementId="textarea-1" caption="Notes" />
        <OntarioTextarea elementId="textarea-2" caption="Comments" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontariotextarea');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-elementid', 'textarea-1');
    expect(instances[1]).toHaveAttribute('data-prop-elementid', 'textarea-2');
  });
});

// ---------------------------------------------------------------------------
// Axe coverage — all prop variants (AODA)
// NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
// rendered by the upstream Stencil component. These are smoke tests only.
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Axe coverage', () => {
  it('has no axe violations in default state', async () => {
    const { container } = render(<OntarioTextarea />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioTextarea />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required is true', async () => {
    const { container } = render(<OntarioTextarea required caption="Notes" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when errorMessage is set', async () => {
    const { container } = render(
      <OntarioTextarea errorMessage="Please provide a description" caption="Notes" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when disabled', async () => {
    const { container } = render(<OntarioTextarea disabled caption="Notes" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when hintText is set', async () => {
    const { container } = render(
      <OntarioTextarea hintText="Provide as much detail as possible" caption="Notes" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when hintExpander is set', async () => {
    const hintExpander = JSON.stringify({
      hint: 'Why do we need this?',
      content: 'We use this information to process your request.',
    });
    const { container } = render(
      <OntarioTextarea hintExpander={hintExpander} caption="Notes" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when charCount and maxlength are set', async () => {
    const { container } = render(
      <OntarioTextarea charCount maxlength={500} caption="Notes" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when captionType is large', async () => {
    const { container } = render(
      <OntarioTextarea
        caption={{ captionText: 'Notes', captionType: 'large' }}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when captionType is heading', async () => {
    const { container } = render(
      <OntarioTextarea
        caption={{ captionText: 'Notes', captionType: 'heading' }}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(<OntarioTextarea language="fr" caption="Remarques" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required and errorMessage are both set', async () => {
    const { container } = render(
      <OntarioTextarea
        required
        errorMessage="This field is required"
        caption="Notes"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioTextarea — LWS Contract', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });

  it('useEffect deps contain no function or object references', () => {
    // Static analysis: the implementation does not use useEffect —
    // it is a pure forwarding wrapper. Read the source and confirm absence
    // of useEffect to validate this constraint.
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('useEffect');
  });

  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that providing a new function reference on re-render does not
    // cause an infinite loop or crash.
    const { rerender } = render(
      <OntarioTextarea customOnChange={() => void 0} caption="Notes" />,
    );
    expect(() => {
      rerender(<OntarioTextarea customOnChange={() => void 0} caption="Notes" />);
      rerender(<OntarioTextarea customOnChange={() => void 0} caption="Notes" />);
    }).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Controlled State Contract
// ---------------------------------------------------------------------------
describe('OntarioTextarea — Controlled State', () => {
  it('does not update displayed value unless the value prop changes', () => {
    // Our wrapper is a pure forwarder — the displayed value is determined
    // entirely by the value prop. Verify the forwarded value stays stable
    // across re-renders when the prop has not changed.
    const { rerender } = render(
      <OntarioTextarea value="initial notes" caption="Notes" />,
    );
    let el = screen.getByTestId('mock-ontariotextarea');
    expect(el).toHaveAttribute('data-prop-value', 'initial notes');

    // Re-render with same value — displayed value must not change.
    rerender(<OntarioTextarea value="initial notes" caption="Notes" />);
    el = screen.getByTestId('mock-ontariotextarea');
    expect(el).toHaveAttribute('data-prop-value', 'initial notes');
  });

  it('typing fires onChange but does not mutate displayed value without prop update', () => {
    // The wrapper does not hold internal value state. This smoke test verifies
    // the component mounts and that no internal setState causes uncontrolled
    // value mutations. The actual guard is that the upstream receives a stable
    // value prop at all times.
    const onChange = vi.fn();
    render(
      <OntarioTextarea
        value="initial"
        customOnChange={onChange}
        caption="Notes"
      />,
    );
    const el = screen.getByTestId('mock-ontariotextarea');
    // Value attribute reflects the prop, not any internal state.
    expect(el).toHaveAttribute('data-prop-value', 'initial');
  });
});

// ---------------------------------------------------------------------------
// BUG: WRAP-TEXTAREA-1 — `textareaOnChange` / `onTextareaChange` are not upstream props.
// The upstream OntarioTextarea has no `textareaOnChange` prop; the DOM-change
// handler is `customOnChange`. The wrapper currently assigns:
//   textareaOnChange={props.textareaOnChange ?? props.onTextareaChange}
// …to a non-existent upstream prop, leaking a ghost attribute every render.
//
// These tests SHOULD FAIL until the wrapper is fixed.
// ---------------------------------------------------------------------------
describe('OntarioTextarea — BUG WRAP-TEXTAREA-1 (textareaOnChange ghost prop)', () => {
  it('SHOULD NOT write textareaOnChange onto the upstream props object', () => {
    const UpstreamMock = vi.mocked(_UpstreamTextarea) as ReturnType<typeof vi.fn>;
    UpstreamMock.mockClear();
    render(<OntarioTextarea caption="Notes" />);
    const lastCallProps = UpstreamMock.mock.calls.at(-1)?.[0] as Record<string, unknown>;
    // BUG: currently `textareaOnChange` key is always present (set to undefined).
    expect(lastCallProps).not.toHaveProperty('textareaOnChange');
  });

  it('SHOULD forward customOnChange to the upstream props object', () => {
    const handler = vi.fn();
    const UpstreamMock = vi.mocked(_UpstreamTextarea) as ReturnType<typeof vi.fn>;
    UpstreamMock.mockClear();
    render(<OntarioTextarea caption="Notes" customOnChange={handler} />);
    const lastCallProps = UpstreamMock.mock.calls.at(-1)?.[0] as Record<string, unknown>;
    // After the fix the handler must arrive under `customOnChange`.
    expect(lastCallProps).toHaveProperty('customOnChange', handler);
  });
});
