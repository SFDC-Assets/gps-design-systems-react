/**
 * Figure — Test Suite
 * [USWDS] usa-figure, usa-figure__img, usa-figure__caption, usa-figure__credit
 * [A11Y]  <figure>/<figcaption> semantics; alt="" for decorative images; loading="lazy"
 * [LWS]   No inline handlers; img src rendered safely
 * Spec: docs/component-requirements/figure.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { Figure } from './Figure';

describe('Figure — USWDS structure', () => {
  test('root has usa-figure class', () => {
    const { container } = render(<Figure src="/photo.jpg" alt="Capitol building" />);
    assertUSWDSClass(container, 'usa-figure');
  });
  test('image has usa-figure__img class', () => {
    const { container } = render(<Figure src="/photo.jpg" alt="Capitol building" />);
    assertUSWDSClass(container, 'usa-figure__img');
  });
  test('caption has usa-figure__caption class when provided', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" caption="Photo caption" />);
    assertUSWDSClass(container, 'usa-figure__caption');
  });
  test('credit has usa-figure__credit class when provided', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" credit="Photo: USFS" />);
    assertUSWDSClass(container, 'usa-figure__credit');
  });
});

describe('Figure — Rendering', () => {
  test('<figure> wraps <img>', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Alt text" />);
    const figure = container.querySelector('figure');
    expect(figure).not.toBeNull();
    expect(figure?.querySelector('img')).not.toBeNull();
  });
  test('no <figcaption> when neither caption nor credit provided', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Alt text" />);
    expect(container.querySelector('figcaption')).toBeNull();
  });
  test('caption text renders in <figcaption>', () => {
    render(<Figure src="/p.jpg" alt="Test" caption="The US Capitol, June 2025" />);
    expect(screen.getByText('The US Capitol, June 2025')).toBeInTheDocument();
  });
  test('credit renders below caption', () => {
    render(<Figure src="/p.jpg" alt="Test" caption="View" credit="Photo: NPS" />);
    expect(screen.getByText('Photo: NPS')).toBeInTheDocument();
  });
  test('loading="lazy" applied by default', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" />);
    expect(container.querySelector('img')).toHaveAttribute('loading', 'lazy');
  });
  test('loading="eager" when prop set', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" loading="eager" />);
    expect(container.querySelector('img')).toHaveAttribute('loading', 'eager');
  });
  test('width and height attributes applied', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" width={800} height={600} />);
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('width', '800');
    expect(img).toHaveAttribute('height', '600');
  });
});

describe('Figure — Accessibility', () => {
  test('alt text applied to image', () => {
    render(<Figure src="/photo.jpg" alt="Aerial view of the Capitol" />);
    expect(screen.getByAltText('Aerial view of the Capitol')).toBeInTheDocument();
  });
  test('alt="" for decorative image (no figcaption needed)', () => {
    const { container } = render(<Figure src="/divider.png" alt="" />);
    const img = container.querySelector('img');
    expect(img?.getAttribute('alt')).toBe('');
    expect(container.querySelector('figcaption')).toBeNull();
  });
  test('ReactNode caption renders correctly', () => {
    render(<Figure src="/p.jpg" alt="Test" caption={<span data-testid="cap">Rich caption</span>} />);
    expect(screen.getByTestId('cap')).toBeInTheDocument();
  });
  test('axe: zero violations with informational image', async () => {
    const { container } = render(<Figure src="/p.jpg" alt="Capitol building at sunset" caption="The US Capitol" />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations with decorative image (alt="")', async () => {
    const { container } = render(<Figure src="/divider.png" alt="" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Figure — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<Figure src="/p.jpg" alt="Test" />);
    assertNoInlineEventHandlers(container);
  });
});
