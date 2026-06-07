import { LoginLink } from '@gov-ido/gov-components';

const PROVIDERS = [
  {
    id: 'login-gov',
    label: 'Login.gov',
    href: '/auth/login-gov',
    description: 'Secure sign-in for government services',
    recommended: true,
  },
  {
    id: 'id-me',
    label: 'ID.me',
    href: '/auth/id-me',
    description: 'Identity verification service',
  },
];

export default function LoginLinkPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>LoginLink</h1>
      <LoginLink
        providers={PROVIDERS}
        heading="Sign in to your account"
        description="Choose an identity provider to sign in."
      />
    </main>
  );
}
