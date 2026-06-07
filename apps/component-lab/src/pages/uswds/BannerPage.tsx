import { Banner } from '@sfgps-ds/react-uswds';

export default function BannerPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Banner</h1>

      <Banner type="gov" />

      <div style={{ marginTop: '32px' }}>
        <Banner type="mil" />
      </div>

      <div style={{ marginTop: '32px' }}>
        <Banner type="gov-es" />
      </div>
    </main>
  );
}
