import { Breadcrumb } from '@sfgps-ds/react-uswds';

export default function BreadcrumbPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Breadcrumb</h1>

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Current page' },
        ]}
      />
    </main>
  );
}
