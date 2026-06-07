/**
 * VideoEmbed — Test Suite
 * [USWDS] usa-video-embed, usa-video-embed__video; wrapped in ResponsiveMedia
 * [A11Y]  aria-label on <video>; <track> elements for captions; controls by default;
 *         autoPlay forces muted; WCAG 1.2.2 captions required
 * [LWS]   No inline handlers; native <video> element (safe in LWS)
 * Spec: docs/component-requirements/video-embed.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { VideoEmbed } from './VideoEmbed';

describe('VideoEmbed — USWDS structure', () => {
  test('root has usa-video-embed class', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Council meeting June 2025" />);
    assertUSWDSClass(container, 'usa-video-embed');
  });
  test('video element has usa-video-embed__video class', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Council meeting" />);
    assertUSWDSClass(container, 'usa-video-embed__video');
  });
  test('wrapped in ResponsiveMedia (aspect-ratio container)', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Meeting" />);
    expect(container.querySelector('.usa-responsive-media')).not.toBeNull();
  });
});

describe('VideoEmbed — Rendering', () => {
  test('<video> element present', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Meeting" />);
    expect(container.querySelector('video')).not.toBeNull();
  });
  test('poster attribute applied when provided', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Meeting" poster="/thumb.jpg" />);
    expect(container.querySelector('video')).toHaveAttribute('poster', '/thumb.jpg');
  });
  test('controls present by default', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Meeting" />);
    expect(container.querySelector('video')).toHaveAttribute('controls');
  });
  test('controls absent when controls=false', () => {
    const { container } = render(<VideoEmbed src="/video.mp4" title="Meeting" controls={false} />);
    expect(container.querySelector('video')).not.toHaveAttribute('controls');
  });
  test('multiple sources rendered as <source> elements', () => {
    const { container } = render(
      <VideoEmbed
        src={[{ src: '/v.mp4', type: 'video/mp4' }, { src: '/v.webm', type: 'video/webm' }]}
        title="Meeting"
      />
    );
    expect(container.querySelectorAll('source')).toHaveLength(2);
  });
  test('<track> element rendered when tracks provided', () => {
    const { container } = render(
      <VideoEmbed
        src="/v.mp4"
        title="Meeting"
        tracks={[{ src: '/captions.vtt', kind: 'captions', srclang: 'en', label: 'English', default: true }]}
      />
    );
    const track = container.querySelector('track');
    expect(track).not.toBeNull();
    expect(track).toHaveAttribute('kind', 'captions');
  });
  test('caption below video when caption prop provided', () => {
    render(<VideoEmbed src="/v.mp4" title="Meeting" caption="Watch the full meeting" />);
    expect(screen.getByText('Watch the full meeting')).toBeInTheDocument();
  });
});

describe('VideoEmbed — Behavior', () => {
  test('autoPlay=true without muted: muted forced; console.warn fired', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<VideoEmbed src="/v.mp4" title="Meeting" autoPlay muted={false} />);
    expect(container.querySelector('video')).toHaveAttribute('muted');
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
  test('loop attribute applied when loop=true', () => {
    const { container } = render(<VideoEmbed src="/v.mp4" title="Meeting" loop />);
    expect(container.querySelector('video')).toHaveAttribute('loop');
  });
});

describe('VideoEmbed — Accessibility', () => {
  test('<video> has aria-label equal to title', () => {
    const { container } = render(<VideoEmbed src="/v.mp4" title="City Council Meeting June 2025" />);
    const video = container.querySelector('video');
    expect(video?.getAttribute('aria-label')).toBe('City Council Meeting June 2025');
  });

  // ── [A11Y-CAP] WCAG 1.2.2 Captions (Prerecorded) — Level A ─────────────
  // A <video> element without a captions track is inaccessible to deaf and
  // hard-of-hearing users. The VideoEmbed component must warn at render time
  // when tracks are absent so developers are alerted during integration.
  // The component should still render — this is a dev-mode warning, not a guard.

  test('[A11Y-CAP] warns in development when no captions track is provided', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<VideoEmbed src="/v.mp4" title="Council meeting" />);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('[VideoEmbed]'),
      expect.stringContaining('captions')
    );
    warn.mockRestore();
  });

  test('[A11Y-CAP] does not warn when a captions track is provided', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(
      <VideoEmbed
        src="/v.mp4"
        title="Council meeting"
        tracks={[{ src: '/captions.vtt', kind: 'captions', srclang: 'en', label: 'English' }]}
      />
    );
    const captionsWarningCalls = warn.mock.calls.filter(
      (args) => String(args[0]).includes('captions')
    );
    expect(captionsWarningCalls).toHaveLength(0);
    warn.mockRestore();
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <VideoEmbed
        src="/video.mp4"
        title="Budget presentation video"
        tracks={[{ src: '/captions.vtt', kind: 'captions', srclang: 'en', label: 'English' }]}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('VideoEmbed — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<VideoEmbed src="/v.mp4" title="Meeting" />);
    assertNoInlineEventHandlers(container);
  });
});
