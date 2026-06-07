import { MultiChannelContact } from '@gov-ido/gov-components';

export default function MultiChannelContactPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>MultiChannelContact</h1>
      <MultiChannelContact
        heading="Contact us"
        channels={[
          { type: 'phone', label: 'Call us', primary: { value: '1-800-555-1234', href: 'tel:18005551234' }, hours: 'Mon–Fri 8am–8pm ET' },
          { type: 'email', label: 'Email us', primary: { value: 'help@benefits.gov', href: 'mailto:help@benefits.gov' } },
          { type: 'online', label: 'Chat online', primary: { value: 'Start a chat', href: '/chat' } },
          { type: 'in-person', label: 'Visit in person', primary: { value: 'Find your local office', href: '/offices' } },
        ]}
      />
    </main>
  );
}
