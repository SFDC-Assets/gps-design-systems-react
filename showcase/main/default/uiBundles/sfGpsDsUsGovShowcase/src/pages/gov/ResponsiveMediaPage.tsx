import { ResponsiveMedia } from '@gov-ido/gov-components';

export default function ResponsiveMediaPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ResponsiveMedia</h1>
      <div style={{ maxWidth: '560px' }}>
        <ResponsiveMedia aspectRatio="16:9">
          <img src="/fake.jpg" alt="Program information video thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </ResponsiveMedia>
      </div>
    </main>
  );
}
