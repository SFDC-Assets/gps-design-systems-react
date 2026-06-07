import { GovBanner } from '@gov-ido/gov-components';

export default function GovBannerPage() {
  return (
    <main id="main-content" style={{ padding: '0' }}>
      <GovBanner />
      <div style={{ padding: '24px' }}>
        <h1>GovBanner</h1>
        <GovBanner tld="mil" agencyType="federal" />
      </div>
    </main>
  );
}
