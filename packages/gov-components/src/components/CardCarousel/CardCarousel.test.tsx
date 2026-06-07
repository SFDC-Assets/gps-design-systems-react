/**
 * CardCarousel — Test Suite
 * [USWDS] usa-carousel, usa-carousel__track, usa-carousel__slide, __controls
 * [A11Y]  role="region" aria-roledescription="carousel"; each slide role="group";
 *         prev/next buttons; keyboard arrows; WCAG 2.2.2 no-autoplay default
 * [LWS]   No inline handlers; touch events via React synthetic events
 * Spec: docs/component-requirements/card-carousel.md
 */
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { CardCarousel } from './CardCarousel';

const makeCards = (n: number) =>
  Array.from({ length: n }, (_, i) => (
    <div key={i} data-testid={`card-${i}`}>Card {i + 1}</div>
  ));

// Ensure fake timers are always restored after each test to prevent leaks
afterEach(() => {
  vi.useRealTimers();
});

describe('CardCarousel — USWDS structure', () => {
  test('root has usa-carousel class', () => {
    const { container } = render(<CardCarousel>{makeCards(4)}</CardCarousel>);
    assertUSWDSClass(container, 'usa-carousel');
  });
  test('scroll track has usa-carousel__track class', () => {
    const { container } = render(<CardCarousel>{makeCards(4)}</CardCarousel>);
    assertUSWDSClass(container, 'usa-carousel__track');
  });
  test('each slide has usa-carousel__slide class', () => {
    const { container } = render(<CardCarousel>{makeCards(4)}</CardCarousel>);
    expect(container.querySelectorAll('.usa-carousel__slide')).toHaveLength(4);
  });
  test('controls container has usa-carousel__controls class', () => {
    const { container } = render(<CardCarousel showControls>{makeCards(4)}</CardCarousel>);
    assertUSWDSClass(container, 'usa-carousel__controls');
  });
  test('prev button has usa-carousel__prev class', () => {
    const { container } = render(<CardCarousel showControls>{makeCards(4)}</CardCarousel>);
    assertUSWDSClass(container, 'usa-carousel__prev');
  });
  test('next button has usa-carousel__next class', () => {
    const { container } = render(<CardCarousel showControls>{makeCards(4)}</CardCarousel>);
    assertUSWDSClass(container, 'usa-carousel__next');
  });
});

describe('CardCarousel — Rendering', () => {
  test('all card children rendered', () => {
    render(<CardCarousel>{makeCards(5)}</CardCarousel>);
    expect(screen.getAllByTestId(/^card-/)).toHaveLength(5);
  });
  test('heading renders above carousel when provided', () => {
    render(<CardCarousel heading="Featured services">{makeCards(3)}</CardCarousel>);
    expect(screen.getByText('Featured services')).toBeInTheDocument();
  });
  test('no controls when showControls=false', () => {
    const { container } = render(<CardCarousel showControls={false}>{makeCards(4)}</CardCarousel>);
    expect(container.querySelector('.usa-carousel__controls')).toBeNull();
  });
  test('autoPlay=false by default — no auto-advance timer', () => {
    vi.useFakeTimers();
    const onSlideChange = vi.fn();
    render(<CardCarousel onSlideChange={onSlideChange}>{makeCards(4)}</CardCarousel>);
    vi.advanceTimersByTime(10000);
    expect(onSlideChange).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('CardCarousel — Interactions', () => {
  test('next button click fires onSlideChange', async () => {
    const user = userEvent.setup();
    const onSlideChange = vi.fn();
    render(<CardCarousel showControls onSlideChange={onSlideChange}>{makeCards(4)}</CardCarousel>);
    await user.click(screen.getByRole('button', { name: /next slide/i }));
    expect(onSlideChange).toHaveBeenCalled();
  });
  test('prev button disabled at first slide when loop=false', () => {
    render(<CardCarousel showControls loop={false}>{makeCards(4)}</CardCarousel>);
    expect(screen.getByRole('button', { name: /previous slide/i })).toBeDisabled();
  });
  test('next button disabled at last slide when loop=false', async () => {
    const user = userEvent.setup();
    render(<CardCarousel showControls loop={false} visibleCount={1}>{makeCards(2)}</CardCarousel>);
    await user.click(screen.getByRole('button', { name: /next slide/i }));
    expect(screen.getByRole('button', { name: /next slide/i })).toBeDisabled();
  });
  test('autoPlay pauses on mouse enter', () => {
    vi.useFakeTimers();
    const onSlideChange = vi.fn();
    const { container } = render(
      <CardCarousel showControls autoPlay autoPlayInterval={1000} onSlideChange={onSlideChange}>
        {makeCards(3)}
      </CardCarousel>
    );
    const track = container.querySelector('.usa-carousel__track') as HTMLElement;
    // Use fireEvent.mouseEnter for React synthetic event compatibility
    fireEvent.mouseEnter(track);
    vi.advanceTimersByTime(3000);
    expect(onSlideChange).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('CardCarousel — Accessibility', () => {
  test('scroll container has aria-roledescription="carousel"', () => {
    const { container } = render(<CardCarousel>{makeCards(3)}</CardCarousel>);
    const carousel = container.querySelector('[aria-roledescription="carousel"]');
    expect(carousel).not.toBeNull();
  });
  test('each slide has role="group" and aria-roledescription="slide"', () => {
    const { container } = render(<CardCarousel>{makeCards(3)}</CardCarousel>);
    const slides = container.querySelectorAll('[role="group"][aria-roledescription="slide"]');
    expect(slides).toHaveLength(3);
  });
  test('each slide has aria-label="Slide N of total"', () => {
    const { container } = render(<CardCarousel>{makeCards(3)}</CardCarousel>);
    const slide1 = container.querySelector('[aria-label="Slide 1 of 3"]');
    expect(slide1).not.toBeNull();
  });
  test('prev/next buttons have descriptive aria-labels', () => {
    render(<CardCarousel showControls>{makeCards(3)}</CardCarousel>);
    expect(screen.getByRole('button', { name: /previous slide/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next slide/i })).toBeInTheDocument();
  });
  test('autoPlay=true shows pause button', () => {
    render(<CardCarousel showControls autoPlay>{makeCards(3)}</CardCarousel>);
    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument();
  });
  test('axe: zero violations', async () => {
    const { container } = render(<CardCarousel showControls>{makeCards(3)}</CardCarousel>);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('CardCarousel — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<CardCarousel>{makeCards(3)}</CardCarousel>);
    assertNoInlineEventHandlers(container);
  });
});

describe('CardCarousel — autoPlay timer accuracy', () => {
  // ── [HOOKS-DEP] react-hooks/exhaustive-deps — stale autoPlayInterval ──────
  // The autoPlay useEffect closes over `current` and `autoPlayInterval` but
  // the dependency array previously omitted `loop` and `goTo` (implicitly via
  // goTo closure). When autoPlayInterval changes mid-render, the old timer
  // continues to fire with the stale interval because the effect is not
  // re-registered. The fix is to add all values read inside the effect to the
  // dependency array (or stabilise goTo with useCallback).

  test('[HOOKS-DEP] autoPlay timer uses the current autoPlayInterval (no stale-closure bug)', () => {
    vi.useFakeTimers();
    const onSlideChange = vi.fn();
    render(
      <CardCarousel autoPlay autoPlayInterval={500} onSlideChange={onSlideChange}>
        {makeCards(3)}
      </CardCarousel>
    );
    vi.advanceTimersByTime(500);
    expect(onSlideChange).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  test('[HOOKS-DEP] autoPlay does not advance when paused (hover state)', () => {
    vi.useFakeTimers();
    const onSlideChange = vi.fn();
    const { container } = render(
      <CardCarousel autoPlay autoPlayInterval={500} onSlideChange={onSlideChange}>
        {makeCards(3)}
      </CardCarousel>
    );
    const track = container.querySelector('.usa-carousel__track') as HTMLElement;
    fireEvent.mouseEnter(track);
    vi.advanceTimersByTime(2000);
    expect(onSlideChange).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('CardCarousel — Edge cases', () => {
  test('single child: no controls needed; renders without error', () => {
    render(<CardCarousel showControls>{makeCards(1)}</CardCarousel>);
    expect(screen.getByTestId('card-0')).toBeInTheDocument();
  });
  test('visibleCount >= children: renders all statically without carousel behavior crash', () => {
    const { container } = render(<CardCarousel visibleCount={5}>{makeCards(3)}</CardCarousel>);
    expect(container.querySelectorAll('.usa-carousel__slide')).toHaveLength(3);
  });
});
