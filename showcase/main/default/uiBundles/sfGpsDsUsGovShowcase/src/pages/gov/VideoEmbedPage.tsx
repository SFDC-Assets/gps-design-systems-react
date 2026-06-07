import { VideoEmbed } from '@gov-ido/gov-components';

export default function VideoEmbedPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>VideoEmbed</h1>
      <VideoEmbed
        title="How to apply for SNAP benefits"
        sources={[{ src: '/fake-video.mp4', type: 'video/mp4' }]}
        poster="/fake.jpg"
        caption="This video explains the SNAP application process step by step."
        tracks={[{ src: '/fake.vtt', kind: 'captions', srclang: 'en', label: 'English', default: true }]}
      />
    </main>
  );
}
