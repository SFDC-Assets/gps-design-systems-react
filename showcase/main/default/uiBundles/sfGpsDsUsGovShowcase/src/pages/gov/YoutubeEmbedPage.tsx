import { YouTubeEmbed } from '@gov-ido/gov-components';

export default function YoutubeEmbedPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>YouTubeEmbed</h1>
      <YouTubeEmbed
        videoId="dQw4w9WgXcQ"
        title="Program overview video"
      />
    </main>
  );
}
