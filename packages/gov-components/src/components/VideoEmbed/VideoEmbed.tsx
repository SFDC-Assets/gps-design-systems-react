import { useEffect, useRef } from 'react';
import { ResponsiveMedia } from '../ResponsiveMedia/ResponsiveMedia';

export interface VideoSource {
  src: string;
  type?: string;
}

export interface VideoTrack {
  src: string;
  kind: string;
  label?: string;
  srclang?: string;
  default?: boolean;
}

export interface VideoEmbedProps {
  src: string | VideoSource[];
  title: string;
  poster?: string;
  caption?: string;
  tracks?: VideoTrack[];
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  ratio?: '16x9' | '4x3' | '1x1';
  className?: string;
}

export function VideoEmbed({
  src,
  title,
  poster,
  caption,
  tracks,
  controls = true,
  autoPlay,
  muted,
  loop,
  ratio,
  className,
}: VideoEmbedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMuted = !!(autoPlay || muted);

  // React doesn't reflect muted as an HTML attribute — set it via DOM property
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (isMuted) videoRef.current.setAttribute('muted', '');
      else videoRef.current.removeAttribute('muted');
    }
  }, [isMuted]);

  if (autoPlay && muted === false) {
    // eslint-disable-next-line no-console
    console.warn('[VideoEmbed] autoPlay forces muted=true to comply with browser autoplay policies.');
  }

  const hasCaptions = tracks?.some((t) => t.kind === 'captions' || t.kind === 'subtitles');
  if (process.env.NODE_ENV !== 'production' && !hasCaptions) {
    // eslint-disable-next-line no-console
    console.warn(
      '[VideoEmbed] No captions track provided.',
      'WCAG 1.2.2 requires captions for all prerecorded video. Add a tracks prop with kind="captions".'
    );
  }

  const sources: VideoSource[] = typeof src === 'string'
    ? [{ src }]
    : src;

  return (
    <figure className={['usa-video-embed', className].filter(Boolean).join(' ')}>
      <ResponsiveMedia ratio={ratio}>
        <video
          ref={videoRef}
          className="usa-video-embed__video"
          aria-label={title}
          poster={poster}
          controls={controls || undefined}
          autoPlay={autoPlay}
          loop={loop}
        >
          {sources.map((s, i) => (
            <source key={i} src={s.src} type={s.type} />
          ))}
          {tracks?.map((t, i) => (
            <track
              key={i}
              src={t.src}
              kind={t.kind}
              label={t.label}
              srcLang={t.srclang}
              default={t.default}
            />
          ))}
        </video>
      </ResponsiveMedia>
      {caption && (
        <figcaption className="usa-video-embed__caption">{caption}</figcaption>
      )}
    </figure>
  );
}
