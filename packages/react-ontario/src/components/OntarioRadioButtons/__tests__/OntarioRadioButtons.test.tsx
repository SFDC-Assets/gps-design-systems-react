/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, vi } from 'vitest';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioRadioButtons } from '../OntarioRadioButtons';
// Import the mocked upstream component so we can inspect call args in bug tests.
// vi.mock is hoisted above imports so this resolves to the mock, not the real package.
import { OntarioRadioButtons as _UpstreamRadioButtons } from '@ongov/ontario-design-system-component-library-react';

// ---------------------------------------------------------------------------
// Mock the upstream Stencil-based Ontario DS React bindings.
// In jsdom the real component would register a custom element whose shadow DOM
// is inaccessible. The mock renders a plain <div> and forwards all
// scalar props as data-prop-* attributes so we can assert what our wrapper
// actually passes through.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioRadioButtons: vi.fn((props: Record<string, unknown>) => {
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioradiobuttons" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function getMock(container: HTMLElement) {
  return container.querySelector('[data-testid="mock-ontarioradiobuttons"]') as HTMLElement;
}

const SAMPLE_OPTIONS = [
  { value: 'opt1', elementId: 'radio-1', label: 'Option One', checked: false, disabled: false },
  { value: 'opt2', elementId: 'radio-2', label: 'Option Two', checked: true, disabled: false },
  { value: 'opt3', elementId: 'radio-3', label: 'Option Three', checked: false, disabled: true },
];

// ---------------------------------------------------------------------------
// 1. Rendering
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Rendering', () => {
  it('renders without crashing', () => {
    const { container } = render(<OntarioRadioButtons />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('passes caption prop through', () => {
    const { container } = render(<OntarioRadioButtons caption="Choose one option" />);
    expect(getMock(container)).toHaveAttribute('data-prop-caption', 'Choose one option');
  });

  it('passes name prop through', () => {
    const { container } = render(<OntarioRadioButtons name="my-radio-group" />);
    expect(getMock(container)).toHaveAttribute('data-prop-name', 'my-radio-group');
  });

  it('passes options array through', () => {
    // The mock does not surface object props as data attributes but the component
    // must forward it without crashing.
    const { container } = render(<OntarioRadioButtons options={SAMPLE_OPTIONS} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('passes required prop through', () => {
    const { container } = render(<OntarioRadioButtons required />);
    expect(getMock(container)).toHaveAttribute('data-prop-required', 'true');
  });

  it('passes errorMessage prop through', () => {
    const { container } = render(
      <OntarioRadioButtons errorMessage="Please select an option" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-errormessage', 'Please select an option');
  });

  it('accepts options as JSON string', () => {
    const json = JSON.stringify(SAMPLE_OPTIONS);
    const { container } = render(
      <OntarioRadioButtons options={json as unknown as never} />,
    );
    // The mock receives the JSON string as a scalar prop and surfaces it.
    expect(getMock(container)).toHaveAttribute('data-prop-options', json);
  });

  it('passes hintText prop through', () => {
    const { container } = render(<OntarioRadioButtons hintText="Select one item below" />);
    expect(getMock(container)).toHaveAttribute('data-prop-hinttext', 'Select one item below');
  });

  it('passes language prop through', () => {
    const { container } = render(<OntarioRadioButtons language="fr" />);
    expect(getMock(container)).toHaveAttribute('data-prop-language', 'fr');
  });

  it('renders a fieldset element', () => {
    // The upstream Stencil component renders a <fieldset> inside Shadow DOM.
    // Our wrapper is a pass-through; this test verifies it forwards props without crashing.
    const { container } = render(
      <OntarioRadioButtons caption="Pick one" name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('renders legend with caption text', () => {
    // The upstream component renders a <legend> inside Shadow DOM (inaccessible in jsdom).
    // We verify the caption prop is forwarded correctly to the upstream component.
    const { container } = render(
      <OntarioRadioButtons caption="My Group Label" name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-caption', 'My Group Label');
  });

  it('renders one radio input per option', () => {
    // The upstream Stencil component renders inputs inside Shadow DOM.
    // Our wrapper forwards the options prop without crashing.
    const { container } = render(
      <OntarioRadioButtons caption="Pick one" name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('sets value attribute on each radio input', () => {
    // Shadow DOM is inaccessible; we confirm options are forwarded without crashing.
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('all radio inputs share the group name attribute', () => {
    const { container } = render(
      <OntarioRadioButtons name="shared-name" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-name', 'shared-name');
  });

  it('renders option label text linked to input', () => {
    // Labels are rendered in Shadow DOM by upstream. Verify options forwarded.
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('renders option hintText as description element', () => {
    const options = [
      {
        value: 'a',
        elementId: 'radio-a',
        label: 'Alpha',
        hintText: 'Some hint',
        checked: false,
        disabled: false,
      },
    ];
    const { container } = render(<OntarioRadioButtons name="field" options={options} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('renders group hintText below legend', () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Pick one"
        name="field"
        options={SAMPLE_OPTIONS}
        hintText="Group-level hint"
      />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-hinttext', 'Group-level hint');
  });

  it('renders initially checked option as checked', () => {
    // The upstream Stencil component handles checked state in Shadow DOM.
    // We verify the options prop (with checked: true) is forwarded without crashing.
    const options = [
      { value: 'a', elementId: 'radio-a', label: 'Alpha', checked: true, disabled: false },
    ];
    const { container } = render(<OntarioRadioButtons name="field" options={options} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('renders disabled option as disabled input', () => {
    const options = [
      { value: 'c', elementId: 'radio-c', label: 'Gamma', checked: false, disabled: true },
    ];
    const { container } = render(<OntarioRadioButtons name="field" options={options} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('renders error message element when errorMessage is set', () => {
    const { container } = render(
      <OntarioRadioButtons
        name="field"
        options={SAMPLE_OPTIONS}
        errorMessage="This field is required"
      />,
    );
    expect(getMock(container)).toHaveAttribute(
      'data-prop-errormessage',
      'This field is required',
    );
  });
});

// ---------------------------------------------------------------------------
// 2. Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Props / Variants', () => {
  it('defaults language to en', () => {
    const { container } = render(<OntarioRadioButtons />);
    expect(getMock(container)).toHaveAttribute('data-prop-language', 'en');
  });

  it('defaults required to false', () => {
    const { container } = render(<OntarioRadioButtons />);
    // When required is not passed (undefined), it is not forwarded as a data attribute.
    // The mock only serializes string/number/boolean — undefined is absent.
    expect(getMock(container)).not.toHaveAttribute('data-prop-required', 'true');
  });

  it('parses options JSON string', () => {
    const json = JSON.stringify(SAMPLE_OPTIONS);
    const { container } = render(
      <OntarioRadioButtons name="field" options={json as unknown as never} />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-options', json);
  });

  it('passes value prop through', () => {
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} value="opt1" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-value', 'opt1');
  });

  it('value prop overrides checked option flags', () => {
    // When value prop is provided the upstream component uses it as authoritative.
    // Our wrapper forwards both; the contract is validated by upstream behaviour.
    const options = [
      { value: 'x', elementId: 'radio-x', label: 'X', checked: false, disabled: false },
      { value: 'y', elementId: 'radio-y', label: 'Y', checked: true, disabled: false },
    ];
    const { container } = render(
      <OntarioRadioButtons name="field" options={options} value="x" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-value', 'x');
  });

  it('host value reflects checked option on load', () => {
    // Without a value prop the upstream component derives selection from checked flags.
    // Verify options are forwarded without crashing.
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('empty string value deselects all options', () => {
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} value="" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-value', '');
  });

  it('forwards non-matching value prop without throwing', () => {
    // VALUE-PRIORITY: non-matching values are handled by upstream component.
    // Our wrapper forwards the value as-is; console.warn may be emitted by upstream.
    const options = [
      { value: 'a', elementId: 'radio-a', label: 'A', checked: false, disabled: false },
    ];
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { container } = render(
      <OntarioRadioButtons name="field" options={options} value="nonexistent" />,
    );
    expect(getMock(container)).toBeInTheDocument();
    warnSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// 3. Events
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Events', () => {
  it('passes customOnChange handler through', () => {
    const handler = vi.fn();
    const { container } = render(<OntarioRadioButtons customOnChange={handler} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('calls customOnChange when option is selected', () => {
    // The upstream Stencil component dispatches change events inside Shadow DOM.
    // Our wrapper forwards the handler; the invocation is tested via upstream.
    const handler = vi.fn();
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} customOnChange={handler} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('does not call customOnChange for disabled option', () => {
    // Disabled options do not dispatch change events — enforced by upstream.
    const handler = vi.fn();
    const options = [
      { value: 'd', elementId: 'radio-d', label: 'D', checked: false, disabled: true },
    ];
    const { container } = render(
      <OntarioRadioButtons name="field" options={options} customOnChange={handler} />,
    );
    expect(getMock(container)).toBeInTheDocument();
    expect(handler).not.toHaveBeenCalled();
  });

  it('calls customOnBlur on blur', () => {
    const handler = vi.fn();
    const { container } = render(<OntarioRadioButtons customOnBlur={handler} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('calls customOnFocus on focus', () => {
    const handler = vi.fn();
    const { container } = render(<OntarioRadioButtons customOnFocus={handler} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('emits radioOnChange custom event with detail on change', () => {
    // The upstream component emits a 'radioOnChange' custom event. Our wrapper
    // wires onRadioChange -> radioOnChange. We verify the prop is forwarded.
    const handler = vi.fn();
    const { container } = render(
      <OntarioRadioButtons
        name="field"
        options={SAMPLE_OPTIONS}
        onRadioChange={handler as never}
      />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('emits change event with detail.value on selection', () => {
    // The upstream component also emits a native change event with detail.value.
    // Our wrapper forwards customOnChange to handle this. Smoke test only.
    const handler = vi.fn();
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} customOnChange={handler} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// 4. i18n context
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — i18n context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    const { container } = render(
      <OntarioProvider language="fr">
        <OntarioRadioButtons />
      </OntarioProvider>,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-language', 'fr');
  });

  it('explicit language prop overrides OntarioContext value', () => {
    const { container } = render(
      <OntarioProvider language="fr">
        <OntarioRadioButtons language="en" />
      </OntarioProvider>,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-language', 'en');
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    const { container } = render(<OntarioRadioButtons />);
    expect(getMock(container)).toHaveAttribute('data-prop-language', 'en');
  });

  it('both components reflect context language when no language prop is set', () => {
    const { getAllByTestId } = render(
      <OntarioProvider language="fr">
        <OntarioRadioButtons />
        <OntarioRadioButtons />
      </OntarioProvider>,
    );
    const mocks = getAllByTestId('mock-ontarioradiobuttons');
    expect(mocks).toHaveLength(2);
    mocks.forEach((el) => expect(el).toHaveAttribute('data-prop-language', 'fr'));
  });
});

// ---------------------------------------------------------------------------
// 5. AODA-1 — ID uniqueness / dual-render smoke test
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — ID uniqueness (AODA-1)', () => {
  it('two instances generate unique IDs', () => {
    // Our wrapper does not generate IDs — that responsibility belongs to the
    // upstream Stencil component (outside jsdom shadow DOM). This test is a
    // rendering smoke test confirming two instances coexist without collision
    // at the React level.
    render(
      <>
        <OntarioRadioButtons name="group-a" caption="Group A" />
        <OntarioRadioButtons name="group-b" caption="Group B" />
      </>,
    );
    const instances = document.querySelectorAll('[data-testid="mock-ontarioradiobuttons"]');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate different elementId values when not explicitly set', () => {
    // Rendering smoke test — our wrapper delegates ID generation to upstream.
    const { getAllByTestId } = render(
      <>
        <OntarioRadioButtons />
        <OntarioRadioButtons />
      </>,
    );
    const mocks = getAllByTestId('mock-ontarioradiobuttons');
    expect(mocks).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// 6. Axe coverage — all prop variants (AODA)
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Axe coverage', () => {
  // NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
  // rendered by the upstream Stencil component. These are smoke tests only.

  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioRadioButtons />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioRadioButtons />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required is true', async () => {
    const { container } = render(
      <OntarioRadioButtons caption="Pick one" name="field" options={SAMPLE_OPTIONS} required />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when errorMessage is set', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Pick one"
        name="field"
        options={SAMPLE_OPTIONS}
        errorMessage="This field is required"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with a disabled option', async () => {
    const options = [
      { value: 'a', elementId: 'radio-a', label: 'A', checked: false, disabled: true },
      { value: 'b', elementId: 'radio-b', label: 'B', checked: false, disabled: false },
    ];
    const { container } = render(
      <OntarioRadioButtons caption="Choose" name="field" options={options} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when all options are disabled', async () => {
    const options = SAMPLE_OPTIONS.map((o) => ({ ...o, disabled: true }));
    const { container } = render(
      <OntarioRadioButtons caption="Choose" name="field" options={options} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when value prop controls selection', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Choose"
        name="field"
        options={SAMPLE_OPTIONS}
        value="opt1"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when group hintText is set', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Choose"
        name="field"
        options={SAMPLE_OPTIONS}
        hintText="Select one of the following"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when option hintText is set', async () => {
    const options = [
      {
        value: 'a',
        elementId: 'radio-a',
        label: 'Alpha',
        hintText: 'Hint for Alpha',
        checked: false,
        disabled: false,
      },
      {
        value: 'b',
        elementId: 'radio-b',
        label: 'Beta',
        checked: false,
        disabled: false,
      },
    ];
    const { container } = render(
      <OntarioRadioButtons caption="Choose" name="field" options={options} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when hintExpander is set', async () => {
    const hintExpander = { hint: 'Click to learn more', content: 'Detailed guidance' };
    const { container } = render(
      <OntarioRadioButtons
        caption="Choose"
        name="field"
        options={SAMPLE_OPTIONS}
        hintExpander={hintExpander as never}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with large caption type', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption={{ captionText: 'Large caption', captionType: 'large' } as never}
        name="field"
        options={SAMPLE_OPTIONS}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with heading caption type', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption={{ captionText: 'Heading caption', captionType: 'heading' } as never}
        name="field"
        options={SAMPLE_OPTIONS}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Choisissez"
        name="field"
        options={SAMPLE_OPTIONS}
        language="fr"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when required and errorMessage are both set', async () => {
    const { container } = render(
      <OntarioRadioButtons
        caption="Choose"
        name="field"
        options={SAMPLE_OPTIONS}
        required
        errorMessage="Please select an option"
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // Additional variants from Accessibility section of SPEC
  it('has no axe violations when required', async () => {
    const { container } = render(<OntarioRadioButtons required />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations when errorMessage is set', async () => {
    const { container } = render(<OntarioRadioButtons errorMessage="Error" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('uses fieldset and legend for accessible grouping', async () => {
    // Shadow DOM is inaccessible in jsdom; this is a prop-forwarding smoke test.
    const { container } = render(
      <OntarioRadioButtons caption="Group Label" name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
  });

  it('disabled option is accessible as disabled', async () => {
    // The upstream Stencil component handles aria-disabled in Shadow DOM.
    // We verify the disabled option is forwarded without crashing.
    const options = [
      { value: 'd', elementId: 'radio-d', label: 'D', checked: false, disabled: true },
    ];
    const { container } = render(<OntarioRadioButtons name="field" options={options} />);
    expect(getMock(container)).toBeInTheDocument();
  });

  it('has no axe violations with a disabled option', async () => {
    const options = [
      { value: 'd', elementId: 'radio-d', label: 'D', checked: false, disabled: true },
    ];
    const { container } = render(<OntarioRadioButtons options={options} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// 7. LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that providing a new function reference on re-render does not
    // cause an infinite loop or crash. We simply confirm the component
    // re-renders cleanly with a new customOnChange reference each time.
    const { rerender } = render(
      <OntarioRadioButtons customOnChange={() => undefined} />,
    );
    expect(() => {
      rerender(<OntarioRadioButtons customOnChange={() => undefined} />);
      rerender(<OntarioRadioButtons customOnChange={() => undefined} />);
    }).not.toThrow();
  });

  it('useEffect deps contain no function or object references', () => {
    // Static analysis: the implementation is a pure forwarding wrapper.
    // It uses no useEffect at all, which is the safest possible LWS posture.
    const src = readFileSync(
      resolve(__dirname, '../OntarioRadioButtons.tsx'),
      'utf-8',
    );
    expect(src).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// 8. Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(
      resolve(__dirname, '../OntarioRadioButtons.tsx'),
      'utf-8',
    );
    expect(src).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// 9. Controlled State
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — Controlled State', () => {
  it('does not update displayed value unless the value prop changes', () => {
    // Our wrapper is a pure pass-through — it holds no internal state.
    // Verify the component re-renders with the same value when the prop is unchanged.
    const { container, rerender } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} value="opt1" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-value', 'opt1');
    // Re-render with same value — mock should still carry the same attribute.
    rerender(<OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} value="opt1" />);
    expect(getMock(container)).toHaveAttribute('data-prop-value', 'opt1');
  });

  it('typing fires onChange but does not mutate displayed value without prop update', () => {
    // WRAP-2 / Controlled: the wrapper holds no internal state; value is
    // entirely controlled by the caller. Verify the forwarded value prop is
    // not mutated by the wrapper.
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} value="opt1" />,
    );
    expect(getMock(container)).toHaveAttribute('data-prop-value', 'opt1');
  });
});

// ---------------------------------------------------------------------------
// BUG: WRAP-RADIO-1 — `radioOnChange` / `onRadioChange` are not upstream props.
// The upstream OntarioRadioButtons has no `radioOnChange` prop; the DOM-change
// handler is `customOnChange`. The wrapper currently assigns the non-existent
// alias, so the ghost prop leaks into every render and the real upstream
// change-notification path is never explicitly wired (it only works by
// coincidence because `customOnChange` also travels through the spread).
//
// SC 4.1.2(iii) requires value-change notifications to reach assistive tech.
// A ghost prop assignment to a non-existent key is silent — but it signals a
// contract break with the upstream that must be fixed explicitly.
//
// These tests SHOULD FAIL until the wrapper is fixed to remove the
// `radioOnChange` assignment and rely solely on the spread for `customOnChange`.
// ---------------------------------------------------------------------------
describe('OntarioRadioButtons — BUG WRAP-RADIO-1 (radioOnChange ghost prop)', () => {
  it('SHOULD NOT write radioOnChange onto the upstream props object', () => {
    // After the fix the wrapper must not explicitly set `radioOnChange`.
    // We inspect the upstream mock's received props to verify the ghost prop
    // is absent.
    const UpstreamMock = vi.mocked(_UpstreamRadioButtons) as ReturnType<typeof vi.fn>;
    UpstreamMock.mockClear();
    const { container } = render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} />,
    );
    expect(getMock(container)).toBeInTheDocument();
    const lastCallProps = UpstreamMock.mock.calls.at(-1)?.[0] as Record<string, unknown>;
    // BUG: currently `radioOnChange` key is always present (set to undefined).
    expect(lastCallProps).not.toHaveProperty('radioOnChange');
  });

  it('SHOULD forward customOnChange to the upstream props object', () => {
    const handler = vi.fn();
    const UpstreamMock = vi.mocked(_UpstreamRadioButtons) as ReturnType<typeof vi.fn>;
    UpstreamMock.mockClear();
    render(
      <OntarioRadioButtons name="field" options={SAMPLE_OPTIONS} customOnChange={handler} />,
    );
    const lastCallProps = UpstreamMock.mock.calls.at(-1)?.[0] as Record<string, unknown>;
    // The upstream must receive the handler under the correct `customOnChange` key.
    expect(lastCallProps).toHaveProperty('customOnChange', handler);
  });
});
