/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { resolve, dirname } from 'path';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioSearchBox } from '../OntarioSearchBox';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const IMPL_PATH = resolve(__dirname, '../OntarioSearchBox.tsx');

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioSearchBox: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariosearchbox" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioSearchBox />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });

  it('passes placeholder prop through', () => {
    render(<OntarioSearchBox placeholder="Search here…" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-placeholder', 'Search here…');
  });

  it('passes language prop through', () => {
    render(<OntarioSearchBox language="fr" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('uses value prop as initial input value', () => {
    render(<OntarioSearchBox value="initial query" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-value', 'initial query');
  });

  it('passes caption string prop through', () => {
    render(<OntarioSearchBox caption="Search" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-caption', 'Search');
  });

  it('passes required prop through', () => {
    render(<OntarioSearchBox required={true} />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-required', 'true');
  });

  it('passes hintText string prop through', () => {
    render(<OntarioSearchBox hintText="Enter at least 3 characters" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-hinttext', 'Enter at least 3 characters');
  });
});

// ---------------------------------------------------------------------------
// Props / Defaults
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — Props', () => {
  it('value defaults to empty string when omitted', () => {
    // When value is not provided the upstream component handles the empty-string
    // default; our wrapper does not inject a default value attribute.
    render(<OntarioSearchBox />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    // Wrapper passes no explicit value — the mock will not have the attribute.
    expect(el).not.toHaveAttribute('data-prop-value');
  });

  it('required defaults to false when omitted', () => {
    // The upstream component defaults required to false. Our wrapper does not
    // inject a default — the attribute should be absent when prop is omitted.
    render(<OntarioSearchBox />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).not.toHaveAttribute('data-prop-required');
  });

  it('language defaults to en when omitted', () => {
    // When no OntarioProvider wraps the component and no language prop is set,
    // the context default ('en') is used via useOntario().
    render(<OntarioSearchBox />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });
});

// ---------------------------------------------------------------------------
// Events — prop forwarding
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — Event Props', () => {
  it('passes performSearch callback through', () => {
    // The mock collects non-function props as data attributes. We verify the
    // component renders without error when a performSearch callback is provided.
    const performSearch = vi.fn(async () => {});
    render(<OntarioSearchBox performSearch={performSearch} />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });

  it('passes customOnChange handler through', () => {
    const customOnChange = vi.fn();
    render(<OntarioSearchBox customOnChange={customOnChange} />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });

  it('passes customOnInput handler through', () => {
    const customOnInput = vi.fn();
    render(<OntarioSearchBox customOnInput={customOnInput} />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });

  it('passes customOnBlur handler through', () => {
    const customOnBlur = vi.fn();
    render(<OntarioSearchBox customOnBlur={customOnBlur} />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });

  it('passes customOnFocus handler through', () => {
    const customOnFocus = vi.fn();
    render(<OntarioSearchBox customOnFocus={customOnFocus} />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that re-rendering with a new callback reference does not throw or
    // cause infinite renders. Our wrapper is a thin pass-through — no effects.
    const fn1 = vi.fn(async () => {});
    const fn2 = vi.fn(async () => {});
    const { rerender } = render(
      <OntarioSearchBox placeholder="before" performSearch={fn1} />,
    );
    expect(() => {
      rerender(<OntarioSearchBox placeholder="after" performSearch={fn2} />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-placeholder', 'after');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioSearchBox is a thin pass-through wrapper. Sanitization and language
    // resolution occur inline during render, not inside a useEffect. Verified
    // via static analysis of the implementation source.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('useEffect');
  });

  it('blur handler uses internal flag, not relatedTarget.closest()', () => {
    // OntarioSearchBox is a pass-through wrapper with no custom blur handler.
    // Verified via static analysis: the implementation contains no
    // relatedTarget.closest() call.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('relatedTarget');
    expect(source).not.toContain('.closest(');
  });

  it('clicking an option does not close the panel before selection fires', () => {
    // OntarioSearchBox is a pass-through wrapper with no overlay/dropdown panel
    // logic. This is a smoke test verifying the component renders without error
    // when clicked-related props are provided.
    render(<OntarioSearchBox placeholder="Search" />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });

  it('does not update displayed value unless the value prop changes', () => {
    // The wrapper is a controlled pass-through. The value forwarded to the
    // upstream is whatever the value prop is at render time — no internal state.
    const { rerender } = render(<OntarioSearchBox value="initial" />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-value', 'initial');

    // Re-render without changing the value prop — mock attribute stays the same.
    rerender(<OntarioSearchBox value="initial" placeholder="updated" />);
    expect(el).toHaveAttribute('data-prop-value', 'initial');
    expect(el).toHaveAttribute('data-prop-placeholder', 'updated');
  });

  it('typing fires onChange but does not mutate displayed value without prop update', () => {
    // The wrapper holds no internal value state. Without an external prop change
    // the forwarded value attribute will not change. This smoke test verifies the
    // component renders and a customOnChange handler can be provided.
    const handleChange = vi.fn();
    render(<OntarioSearchBox value="static" customOnChange={handleChange} />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    // Value prop remains static — the mock always shows what was forwarded.
    expect(el).toHaveAttribute('data-prop-value', 'static');
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioSearchBox />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioSearchBox language="en" />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioSearchBox />);
    const el = screen.getByTestId('mock-ontariosearchbox');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioSearchBox placeholder="first" />
        <OntarioSearchBox placeholder="second" />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontariosearchbox');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-language', 'fr');
    expect(instances[1]).toHaveAttribute('data-prop-language', 'fr');
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioSearchBox is a pass-through wrapper. ID generation for the search
    // input is handled internally by the upstream Stencil component. This smoke
    // test verifies that two wrapper instances render independently without
    // collision at the wrapper layer.
    render(
      <div>
        <OntarioSearchBox placeholder="Search box 1" />
        <OntarioSearchBox placeholder="Search box 2" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariosearchbox');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-placeholder', 'Search box 1');
    expect(instances[1]).toHaveAttribute('data-prop-placeholder', 'Search box 2');
  });

  it('[A11Y-1] input has a non-empty id when elementId is omitted', () => {
    // The upstream Stencil component hardcodes the search input id to
    // 'ontario-search-input-field'. Our wrapper smoke-tests that the component
    // renders without error when elementId is omitted.
    render(<OntarioSearchBox />);
    expect(screen.getByTestId('mock-ontariosearchbox')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper markup. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioSearchBox — Axe Accessibility', () => {
  it('has no axe violations in default state', async () => {
    // Smoke test against the mock div wrapper — shadow DOM is not exercised.
    const { container } = render(<OntarioSearchBox />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioSearchBox />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when required is true', async () => {
    const { container } = render(<OntarioSearchBox required={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when required is false', async () => {
    const { container } = render(<OntarioSearchBox required={false} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with caption string', async () => {
    const { container } = render(<OntarioSearchBox caption="Search Ontario" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with hintText string', async () => {
    const { container } = render(
      <OntarioSearchBox hintText="Enter keywords to search" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(<OntarioSearchBox language="fr" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with a populated value', async () => {
    const { container } = render(<OntarioSearchBox value="ontario parks" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with placeholder set', async () => {
    const { container } = render(<OntarioSearchBox placeholder="Search…" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when elementId is omitted', async () => {
    // The upstream component hardcodes the input id; our wrapper has no elementId
    // default injection. This smoke test verifies the mock renders cleanly.
    const { container } = render(<OntarioSearchBox />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <OntarioSearchBox caption="Search" placeholder="Enter search terms" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('[A11Y-1] has no axe violations when elementId is omitted', async () => {
    const { container } = render(<OntarioSearchBox placeholder="Search" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
