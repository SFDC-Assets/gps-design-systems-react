import { GovSsoButton } from '@gov-ido/gov-components';

export default function GovSsoButtonPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>GovSsoButton</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '320px' }}>
        <GovSsoButton provider="login.gov" href="/auth/login-gov" />
        <GovSsoButton provider="id.me" href="/auth/id-me" />
      </div>
    </main>
  );
}
