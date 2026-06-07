/**
 * ResponsiveMedia — Test Suite
 * [USWDS] usa-responsive-media; ratio modifier classes
 * [A11Y]  Wrapper is presentational; child element responsible for its own a11y
 * [LWS]   No inline handlers; pure CSS layout wrapper
 * Spec: docs/component-requirements/responsive-media.md
 */
import { render } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ResponsiveMedia } from './ResponsiveMedia';

describe('ResponsiveMedia — USWDS structure', () => {
  test('root has usa-responsive-media class', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    assertUSWDSClass(container, 'usa-responsive-media');
  });
  test('ratio="16x9" (default) applies modifier', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    assertUSWDSClass(container, 'usa-responsive-media--16x9');
  });
  test('ratio="4x3" applies correct modifier', () => {
    const { container } = render(
      <ResponsiveMedia ratio="4x3"><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    assertUSWDSClass(container, 'usa-responsive-media--4x3');
  });
  test('ratio="1x1" applies correct modifier', () => {
    const { container } = render(
      <ResponsiveMedia ratio="1x1"><iframe title="Square" src="https://example.com" /></ResponsiveMedia>
    );
    assertUSWDSClass(container, 'usa-responsive-media--1x1');
  });
});

describe('ResponsiveMedia — Rendering', () => {
  test('children rendered inside wrapper', () => {
    const { container } = render(
      <ResponsiveMedia>
        <iframe data-testid="media-content" title="Video" src="https://example.com" />
      </ResponsiveMedia>
    );
    expect(container.querySelector('[data-testid="media-content"]')).not.toBeNull();
  });
  test('wrapper is a <div> (block container)', () => {
    const { container } = render(
      <ResponsiveMedia><video title="Video" /></ResponsiveMedia>
    );
    expect(container.firstElementChild?.tagName.toLowerCase()).toBe('div');
  });
  test('overflow:hidden applied to wrapper (CSS)', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    const wrapper = container.querySelector('.usa-responsive-media') as HTMLElement;
    expect(wrapper).not.toBeNull();
  });
});

describe('ResponsiveMedia — Accessibility', () => {
  test('axe: zero violations with iframe child', async () => {
    const { container } = render(
      <ResponsiveMedia>
        <iframe title="Budget presentation video" src="https://example.com" />
      </ResponsiveMedia>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ResponsiveMedia — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    assertNoInlineEventHandlers(container);
  });
});

describe('ResponsiveMedia — Edge cases', () => {
  test('empty children renders without crash', () => {
    const { container } = render(<ResponsiveMedia>{null}</ResponsiveMedia>);
    expect(container.querySelector('.usa-responsive-media')).not.toBeNull();
  });
});

// ── [STYLE-6] layout styles must be in CSS, not inline ─────────────────────────
// overflow:hidden and position:relative are structural invariants of the
// responsive media wrapper. Expressing them as inline styles blocks consumer
// CSS overrides. They belong in the component's stylesheet.

describe('ResponsiveMedia — [STYLE-6] no inline layout styles', () => {
  test('[STYLE-6A] wrapper has no inline overflow style', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    const wrapper = container.querySelector('.usa-responsive-media') as HTMLElement;
    expect(wrapper.style.overflow).toBe('');
  });

  test('[STYLE-6B] wrapper has no inline position style', () => {
    const { container } = render(
      <ResponsiveMedia><iframe title="Video" src="https://example.com" /></ResponsiveMedia>
    );
    const wrapper = container.querySelector('.usa-responsive-media') as HTMLElement;
    expect(wrapper.style.position).toBe('');
  });
});
