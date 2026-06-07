import { SupportList } from '@gov-ido/gov-components';

export default function SupportListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SupportList</h1>
      <SupportList
        heading="Get help"
        items={[
          { type: 'phone', label: 'Call 1-800-555-1234', href: 'tel:18005551234', hours: 'Mon–Fri 8am–8pm ET' },
          { type: 'email', label: 'Email us', href: 'mailto:help@benefits.gov' },
          { type: 'chat', label: 'Start live chat', href: '#chat' },
        ]}
      />
    </main>
  );
}
