import type { ReactNode } from 'react';
import { Children, useCallback, useEffect, useRef, useState } from 'react';

export interface CardCarouselProps {
  children: ReactNode;
  heading?: string;
  showControls?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  loop?: boolean;
  visibleCount?: number;
  onSlideChange?: (index: number) => void;
  className?: string;
}

export function CardCarousel({
  children,
  heading,
  showControls,
  autoPlay,
  autoPlayInterval = 5000,
  loop = true,
  visibleCount = 1,
  onSlideChange,
  className,
}: CardCarouselProps) {
  const slides = Children.toArray(children);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const maxIndex = Math.max(0, slides.length - visibleCount);

  const goTo = useCallback((idx: number) => {
    let next = idx;
    if (loop) {
      next = ((idx % slides.length) + slides.length) % slides.length;
    } else {
      next = Math.max(0, Math.min(idx, maxIndex));
    }
    setCurrent(next);
    onSlideChange?.(next);
  }, [loop, slides.length, maxIndex, onSlideChange]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    timerRef.current = setTimeout(() => goTo(current + 1), autoPlayInterval);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [autoPlay, paused, current, autoPlayInterval, goTo]);

  const atStart = !loop && current === 0;
  const atEnd = !loop && current >= maxIndex;

  return (
    <div
      className={['usa-carousel', className].filter(Boolean).join(' ')}
    >
      {heading && <h2 className="usa-carousel__heading">{heading}</h2>}
      <div
        className="usa-carousel__track"
        role="group"
        aria-roledescription="carousel"
        aria-label={heading}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="usa-carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${i + 1} of ${slides.length}`}
            aria-hidden={i < current || i >= current + visibleCount ? true : undefined}
          >
            {slide}
          </div>
        ))}
      </div>
      {showControls && (
        <div className="usa-carousel__controls">
          <button
            type="button"
            className="usa-carousel__prev"
            aria-label="Previous slide"
            disabled={atStart}
            onClick={() => goTo(current - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="usa-carousel__next"
            aria-label="Next slide"
            disabled={atEnd}
            onClick={() => goTo(current + 1)}
          >
            ›
          </button>
          {autoPlay && (
            <button
              type="button"
              className="usa-carousel__pause"
              aria-label={paused ? 'Play carousel' : 'Pause carousel'}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? '▶' : '⏸'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
