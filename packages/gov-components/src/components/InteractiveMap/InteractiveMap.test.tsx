/**
 * InteractiveMap — Test Suite
 * [USWDS] usa-interactive-map container; CompoundSearch single-field for showSearch
 * [A11Y]  role="application" + aria-label; text list alternative for screen readers;
 *         "Use my location" button accessible; marker popups keyboard accessible
 * [LWS]   No inline handlers; window events for geolocation; no document events
 * Spec: docs/component-requirements/interactive-map.md
 * NOTE: Leaflet requires a DOM environment. In jsdom, map tiles won't render visually
 * but the container structure and ARIA attributes must be correct.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { InteractiveMap } from './InteractiveMap';

const markers = [
  { id: '1', lat: 38.9, lng: -77.0, label: 'DMV Office Downtown', description: 'Open Mon-Fri 8am-5pm' },
  { id: '2', lat: 38.85, lng: -77.05, label: 'DMV Office North', icon: 'office' as const },
];

describe('InteractiveMap — USWDS structure', () => {
  test('root has usa-interactive-map class', () => {
    const { container } = render(<InteractiveMap markers={markers} />);
    assertUSWDSClass(container, 'usa-interactive-map');
  });
});

describe('InteractiveMap — Rendering', () => {
  test('map container renders', () => {
    const { container } = render(<InteractiveMap markers={markers} />);
    // Map container must be present in the DOM
    expect(container.firstElementChild).not.toBeNull();
    expect(container.querySelector('.usa-interactive-map')).toBeInTheDocument();
  });
  test('search bar shown when showSearch=true', () => {
    render(<InteractiveMap markers={markers} showSearch onSearch={vi.fn()} />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });
  test('no search bar when showSearch=false (default)', () => {
    render(<InteractiveMap markers={markers} />);
    expect(screen.queryByRole('search')).toBeNull();
  });
  test('"Use my location" button shown when showUserLocation=true', () => {
    render(<InteractiveMap markers={markers} showUserLocation />);
    expect(screen.getByRole('button', { name: /use my location/i })).toBeInTheDocument();
  });
  test('text list of marker labels present (screen reader alternative)', () => {
    render(<InteractiveMap markers={markers} />);
    expect(screen.getByText('DMV Office Downtown')).toBeInTheDocument();
    expect(screen.getByText('DMV Office North')).toBeInTheDocument();
  });
});

describe('InteractiveMap — Interactions', () => {
  test('onSearch fires when address searched', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<InteractiveMap markers={markers} showSearch onSearch={onSearch} />);
    await user.type(screen.getByRole('searchbox'), '1600 Pennsylvania Ave{Enter}');
    expect(onSearch).toHaveBeenCalledWith(expect.stringContaining('Pennsylvania'));
  });
  test('onMarkerClick fires when marker label clicked', async () => {
    const user = userEvent.setup();
    const onMarkerClick = vi.fn();
    render(<InteractiveMap markers={markers} onMarkerClick={onMarkerClick} />);
    await user.click(screen.getByText('DMV Office Downtown'));
    expect(onMarkerClick).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
  });
});

describe('InteractiveMap — Accessibility', () => {
  test('map container has role="application" and aria-label', () => {
    const { container } = render(<InteractiveMap markers={markers} />);
    const app = container.querySelector('[role="application"]');
    expect(app).not.toBeNull();
    expect(app?.getAttribute('aria-label')).toBeTruthy();
  });
  test('"Use my location" button is a <button> with accessible label', () => {
    render(<InteractiveMap markers={markers} showUserLocation />);
    const btn = screen.getByRole('button', { name: /use my location/i });
    expect(btn).toBeInTheDocument();
  });
  test('axe: zero violations on map container', async () => {
    const { container } = render(<InteractiveMap markers={markers} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('InteractiveMap — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<InteractiveMap markers={markers} />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<InteractiveMap markers={markers} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
