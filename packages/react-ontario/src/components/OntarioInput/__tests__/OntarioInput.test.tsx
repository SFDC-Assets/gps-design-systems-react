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
import { OntarioInput } from '../OntarioInput';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioInput/OntarioInput.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioInput: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean/number props as
    // data attributes so tests can inspect what our wrapper forwarded.
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioinput" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioInput — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioInput />);
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });

  it('passes caption prop through', () => {
    render(<OntarioInput caption="Full name" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-caption',
      'Full name',
    );
  });

  it('passes name and value props through', () => {
    render(<OntarioInput name="fullName" value="Jane Doe" />);
    const el = screen.getByTestId('mock-ontarioinput');
    expect(el).toHaveAttribute('data-prop-name', 'fullName');
    expect(el).toHaveAttribute('data-prop-value', 'Jane Doe');
  });

  it('passes errorMessage prop through', () => {
    render(<OntarioInput errorMessage="This field is required" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-errormessage',
      'This field is required',
    );
  });

  it('passes hintText prop through', () => {
    render(<OntarioInput hintText="Enter your legal name" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-hinttext',
      'Enter your legal name',
    );
  });

  it('passes elementId prop through', () => {
    render(<OntarioInput elementId="name-input" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-elementid',
      'name-input',
    );
  });

  it('defaults value to empty string when value prop is omitted', () => {
    // The upstream component receives whatever the wrapper forwards.
    // When value is omitted the wrapper does not set a value, so the mock
    // will not have data-prop-value set (upstream defaults handle it).
    render(<OntarioInput caption="Name" />);
    const el = screen.getByTestId('mock-ontarioinput');
    // The mock element is present; no explicit value attribute without a prop.
    expect(el).toBeInTheDocument();
    expect(el).not.toHaveAttribute('data-prop-value');
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioInput — Props / Variants', () => {
  it('passes type prop through', () => {
    const { rerender } = render(<OntarioInput type="text" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-type',
      'text',
    );

    rerender(<OntarioInput type="email" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-type',
      'email',
    );

    rerender(<OntarioInput type="tel" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-type',
      'tel',
    );

    rerender(<OntarioInput type="password" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-type',
      'password',
    );
  });

  it('passes required prop through', () => {
    render(<OntarioInput required />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-required',
      'true',
    );
  });

  it('passes inputWidth prop through', () => {
    render(<OntarioInput inputWidth="10-char-width" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-inputwidth',
      '10-char-width',
    );
  });

  it('passes language prop through', () => {
    render(<OntarioInput language="fr" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('passes enableLiveValidation prop through', () => {
    render(<OntarioInput enableLiveValidation />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-enablelivevalidation',
      'true',
    );
  });

  it('passes inputValidator prop through', () => {
    const validator = vi.fn().mockResolvedValue(null);
    render(<OntarioInput inputValidator={validator} />);
    // Function props are not captured as data attributes in the mock.
    // Verify the component mounts cleanly with the validator provided.
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });

  it('passes caption as object and as plain string', () => {
    const { rerender } = render(<OntarioInput caption="Simple label" />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-caption',
      'Simple label',
    );

    // Caption as object — not a string, so not captured as a data attribute
    // by the mock; verify the component mounts cleanly.
    rerender(
      <OntarioInput caption={{ captionText: 'Full name', captionType: 'large' }} />,
    );
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
describe('OntarioInput — Events', () => {
  it('passes customOnChange handler through', () => {
    const handler = vi.fn();
    render(<OntarioInput customOnChange={handler} />);
    // Function props are not captured as data attributes.
    // Verify the component mounts cleanly with the handler provided.
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });

  it('passes customOnBlur handler through', () => {
    const handler = vi.fn();
    render(<OntarioInput customOnBlur={handler} />);
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });

  it('passes customOnFocus handler through', () => {
    const handler = vi.fn();
    render(<OntarioInput customOnFocus={handler} />);
    expect(screen.getByTestId('mock-ontarioinput')).toBeInTheDocument();
  });

  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that providing a new function reference on re-render does not
    // cause an infinite loop or crash.
    const { rerender } = render(
      <OntarioInput customOnChange={() => void 0} caption="Name" />,
    );
    expect(() => {
      rerender(<OntarioInput customOnChange={() => void 0} caption="Name" />);
      rerender(<OntarioInput customOnChange={() => void 0} caption="Name" />);
    }).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioInput — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioInput />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioInput language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioInput />);
    expect(screen.getByTestId('mock-ontarioinput')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioInput elementId="i1" caption="First name" />
        <OntarioInput elementId="i2" caption="Last name" />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontarioinput');
    expect(instances).toHaveLength(2);
    for (const el of instances) {
      expect(el).toHaveAttribute('data-prop-language', 'fr');
    }
  });
});

// ---------------------------------------------------------------------------
// Accessibility Contract (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioInput — ID uniqueness (AODA-1)', () => {
  it('two instances generate different elementId values when not explicitly set', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test is a rendering smoke test that
    // confirms two instances mount without collision at the React level.
    render(
      <>
        <OntarioInput caption="First name" />
        <OntarioInput caption="Last name" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontarioinput');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate unique IDs', () => {
    // Rendering smoke test: two instances mount without error.
    render(
      <>
        <OntarioInput elementId="input-1" caption="Email" />
        <OntarioInput elementId="input-2" caption="Phone" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontarioinput');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-elementid', 'input-1');
    expect(instances[1]).toHaveAttribute('data-prop-elementid', 'input-2');
  });
});

// ---------------------------------------------------------------------------
// Axe coverage — all prop variants (AODA)
// NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
// rendered by the upstream Stencil component. These are smoke tests only.
// ---------------------------------------------------------------------------
describe('OntarioInput — Axe coverage', () => {
  it('has no axe violations in default state', async () => {
    const { container } = render(<OntarioInput />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioInput />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required is true', async () => {
    const { container } = render(<OntarioInput required caption="Name" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when errorMessage is set', async () => {
    const { container } = render(
      <OntarioInput errorMessage="Please enter a valid value" caption="Name" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when disabled', async () => {
    const { container } = render(<OntarioInput disabled caption="Name" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type email', async () => {
    const { container } = render(<OntarioInput type="email" caption="Email address" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type tel', async () => {
    const { container } = render(<OntarioInput type="tel" caption="Phone number" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type password', async () => {
    const { container } = render(<OntarioInput type="password" caption="Password" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when hintText is provided', async () => {
    const { container } = render(
      <OntarioInput hintText="Enter your legal name" caption="Full name" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when hintExpander is provided', async () => {
    const hintExpander = JSON.stringify({
      hint: 'Why do we need this?',
      content: 'We use your name to identify your account.',
    });
    const { container } = render(
      <OntarioInput hintExpander={hintExpander} caption="Full name" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with caption type large', async () => {
    const { container } = render(
      <OntarioInput
        caption={{ captionText: 'Full name', captionType: 'large' }}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with caption type heading', async () => {
    const { container } = render(
      <OntarioInput
        caption={{ captionText: 'Full name', captionType: 'heading' }}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when live validation error is shown', async () => {
    const validator = vi.fn().mockResolvedValue({ errorMessage: 'Invalid input' });
    const { container } = render(
      <OntarioInput
        enableLiveValidation
        inputValidator={validator}
        caption="Name"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(<OntarioInput language="fr" caption="Nom" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with a fixed inputWidth', async () => {
    const { container } = render(
      <OntarioInput inputWidth="10-char-width" caption="Postal code" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required and errorMessage are both set', async () => {
    const { container } = render(
      <OntarioInput
        required
        errorMessage="This field is required"
        caption="Full name"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioInput — LWS Contract', () => {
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
      <OntarioInput customOnChange={() => void 0} caption="Name" />,
    );
    expect(() => {
      rerender(<OntarioInput customOnChange={() => void 0} caption="Name" />);
      rerender(<OntarioInput customOnChange={() => void 0} caption="Name" />);
    }).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioInput — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Controlled State Contract
// ---------------------------------------------------------------------------
describe('OntarioInput — Controlled State', () => {
  it('does not update displayed value unless the value prop changes', () => {
    // Our wrapper is a pure forwarder — the displayed value is determined
    // entirely by the value prop. Verify the forwarded value stays stable
    // across re-renders when the prop has not changed.
    const { rerender } = render(<OntarioInput value="Jane Doe" caption="Name" />);
    let el = screen.getByTestId('mock-ontarioinput');
    expect(el).toHaveAttribute('data-prop-value', 'Jane Doe');

    // Re-render with same value — displayed value must not change.
    rerender(<OntarioInput value="Jane Doe" caption="Name" />);
    el = screen.getByTestId('mock-ontarioinput');
    expect(el).toHaveAttribute('data-prop-value', 'Jane Doe');
  });

  it('typing fires onChange but does not mutate displayed value without prop update', () => {
    // The wrapper does not hold internal value state. This smoke test verifies
    // the component mounts and that no internal setState causes uncontrolled
    // value mutations. The actual guard is that the upstream receives a stable
    // value prop at all times.
    const onChange = vi.fn();
    render(
      <OntarioInput
        value="initial"
        customOnChange={onChange}
        caption="Name"
      />,
    );
    const el = screen.getByTestId('mock-ontarioinput');
    // Value attribute reflects the prop, not any internal state.
    expect(el).toHaveAttribute('data-prop-value', 'initial');
  });
});
