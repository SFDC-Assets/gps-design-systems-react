import { useState } from 'react';
import { ResponsiveMedia } from '../ResponsiveMedia/ResponsiveMedia';
import { useI18n } from '../../hooks/useI18n';

export interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  caption?: string;
  privacyEnhanced?: boolean;
  startAt?: number;
  onPlay?: () => void;
  ratio?: '16x9' | '4x3' | '1x1';
  className?: string;
}

export function YouTubeEmbed({
  videoId,
  title,
  caption,
  privacyEnhanced = true,
  startAt,
  onPlay,
  ratio,
  className,
}: YouTubeEmbedProps) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);

  function handlePlay() {
    setPlaying(true);
    onPlay?.();
  }

  const domain = privacyEnhanced ? 'www.youtube-nocookie.com' : 'www.youtube.com';
  const params = new URLSearchParams({ autoplay: '1' });
  if (startAt) params.set('start', String(startAt));
  const iframeSrc = `https://${domain}/embed/${videoId}?${params.toString()}`;

  return (
    <figure className={['usa-youtube-embed', className].filter(Boolean).join(' ')}>
      <ResponsiveMedia ratio={ratio}>
        {playing ? (
          <iframe
            src={iframeSrc}
            title={title}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="usa-youtube-embed__iframe"
          />
        ) : (
          <div className="usa-youtube-embed__facade">
            <button
              type="button"
              className="usa-youtube-embed__play-btn"
              aria-label={t('youtubeEmbed.playAriaLabel', { title })}
              onClick={handlePlay}
            >
              ▶
            </button>
          </div>
        )}
      </ResponsiveMedia>
      {caption && (
        <figcaption className="usa-youtube-embed__caption">{caption}</figcaption>
      )}
    </figure>
  );
}
