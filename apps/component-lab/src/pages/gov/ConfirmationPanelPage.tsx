import { ConfirmationPanel } from '@gov-ido/gov-components';

export default function ConfirmationPanelPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ConfirmationPanel</h1>
      <ConfirmationPanel
        heading="Application submitted"
        referenceNumber="APP-2025-00123"
        body="We will review your application and contact you within 30 days."
        printable
        actions={[
          { label: 'Download confirmation', href: '/download', variant: 'default' },
          { label: 'Return to home', href: '/', variant: 'outline' },
        ]}
      />
    </main>
  );
}
