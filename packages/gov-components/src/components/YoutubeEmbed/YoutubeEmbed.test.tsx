/**
 * YouTubeEmbed — Test Suite
 * [USWDS] usa-youtube-embed, usa-youtube-embed__facade, usa-youtube-embed__play-btn
 * [A11Y]  Facade play button aria-label includes video title; iframe title after load;
 *         keyboard activation of play button; privacy-enhanced mode default
 * [LWS]   No inline handlers; lazy-load iframe only after user click (no autoplay)
 * Spec: docs/component-requirements/youtube-embed.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { YouTubeEmbed } from './YoutubeEmbed';

describe('YouTubeEmbed — USWDS structure', () => {
  test('root has usa-youtube-embed class', () => {
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Introduction to Benefits" />);
    assertUSWDSClass(container, 'usa-youtube-embed');
  });
  test('facade has usa-youtube-embed__facade class before click', () => {
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    assertUSWDSClass(container, 'usa-youtube-embed__facade');
  });
  test('play button has usa-youtube-embed__play-btn class', () => {
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    assertUSWDSClass(container, 'usa-youtube-embed__play-btn');
  });
  test('wrapped in ResponsiveMedia', () => {
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    expect(container.querySelector('.usa-responsive-media')).not.toBeNull();
  });
});

describe('YouTubeEmbed — Rendering (facade state)', () => {
  test('no <iframe> before user clicks play', () => {
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    expect(container.querySelector('iframe')).toBeNull();
  });
  test('play button visible before click', () => {
    render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    expect(screen.getByRole('button', { name: /play video.*benefits intro/i })).toBeInTheDocument();
  });
  test('caption below embed when caption provided', () => {
    render(<YouTubeEmbed videoId="abc123" title="Video" caption="Watch the presentation" />);
    expect(screen.getByText('Watch the presentation')).toBeInTheDocument();
  });
});

describe('YouTubeEmbed — Behavior', () => {
  test('clicking play loads iframe with youtube-nocookie.com (default)', async () => {
    const user = userEvent.setup();
    const { container } = render(<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" />);
    await user.click(screen.getByRole('button', { name: /play video/i }));
    const iframe = container.querySelector('iframe');
    expect(iframe?.getAttribute('src')).toContain('youtube-nocookie.com');
    expect(iframe?.getAttribute('src')).toContain('dQw4w9WgXcQ');
  });
  test('privacyEnhanced=false: youtube.com (not nocookie) used after play', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Benefits intro" privacyEnhanced={false} />
    );
    await user.click(screen.getByRole('button', { name: /play video/i }));
    expect(container.querySelector('iframe')?.getAttribute('src')).toContain('youtube.com');
    expect(container.querySelector('iframe')?.getAttribute('src')).not.toContain('nocookie');
  });
  test('startAt appended as ?start= param in iframe src', async () => {
    const user = userEvent.setup();
    const { container } = render(<YouTubeEmbed videoId="abc123" title="Video" startAt={120} />);
    await user.click(screen.getByRole('button', { name: /play video/i }));
    expect(container.querySelector('iframe')?.getAttribute('src')).toContain('start=120');
  });
  test('onPlay fires when user clicks play', async () => {
    const user = userEvent.setup();
    const onPlay = vi.fn();
    render(<YouTubeEmbed videoId="abc123" title="Video" onPlay={onPlay} />);
    await user.click(screen.getByRole('button', { name: /play video/i }));
    expect(onPlay).toHaveBeenCalledTimes(1);
  });
  test('keyboard: Enter on play button loads iframe', async () => {
    const user = userEvent.setup();
    const { container } = render(<YouTubeEmbed videoId="abc123" title="Video" />);
    screen.getByRole('button', { name: /play video/i }).focus();
    await user.keyboard('{Enter}');
    expect(container.querySelector('iframe')).not.toBeNull();
  });
});

describe('YouTubeEmbed — Accessibility', () => {
  test('play button aria-label includes video title', () => {
    render(<YouTubeEmbed videoId="abc123" title="City Council Meeting" />);
    const btn = screen.getByRole('button', { name: /play video.*city council meeting/i });
    expect(btn).toBeInTheDocument();
  });
  test('iframe has title attribute after play click', async () => {
    const user = userEvent.setup();
    const { container } = render(<YouTubeEmbed videoId="abc123" title="Budget Presentation" />);
    await user.click(screen.getByRole('button', { name: /play video/i }));
    expect(container.querySelector('iframe')).toHaveAttribute('title', 'Budget Presentation');
  });
  test('axe: zero violations (facade state)', async () => {
    const { container } = render(<YouTubeEmbed videoId="abc123" title="Introduction to Benefits" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('YouTubeEmbed — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<YouTubeEmbed videoId="abc123" title="Video" />);
    assertNoInlineEventHandlers(container);
  });
});
