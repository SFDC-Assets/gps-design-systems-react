import { PhaseBanner } from '@gov-ido/gov-components';

export default function PhaseBannerPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PhaseBanner</h1>
      <PhaseBanner phase="beta" feedbackHref="/feedback" />
      <div style={{ marginTop: '24px' }}>
        <PhaseBanner phase="alpha" message="This is an early version. Some features may not work." />
      </div>
    </main>
  );
}
