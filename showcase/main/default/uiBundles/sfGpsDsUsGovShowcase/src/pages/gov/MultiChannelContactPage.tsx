import { MultiChannelContact } from '@gov-ido/gov-components';

export default function MultiChannelContactPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>MultiChannelContact</h1>
      <MultiChannelContact
        heading="Contact us"
        channels={[
          { type: 'phone', label: 'Call us', value: '1-800-555-1234', hours: 'Mon–Fri 8am–8pm ET' },
          { type: 'email', label: 'Email us', value: 'help@benefits.gov' },
          { type: 'chat', label: 'Live chat', value: '#chat', available: true },
          { type: 'inPerson', label: 'Visit in person', value: 'Find your local office', href: '/offices' },
        ]}
      />
    </main>
  );
}
