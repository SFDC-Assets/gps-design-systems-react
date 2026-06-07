import { LoginLink } from '@gov-ido/gov-components';

export default function LoginLinkPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>LoginLink</h1>
      <LoginLink href="/login" provider="login.gov" />
      <div style={{ marginTop: '16px' }}>
        <LoginLink href="/login/id-me" provider="id.me" label="Sign in with ID.me" />
      </div>
    </main>
  );
}
