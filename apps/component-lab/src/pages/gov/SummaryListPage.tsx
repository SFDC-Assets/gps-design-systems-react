import { SummaryList } from '@gov-ido/gov-components';

export default function SummaryListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SummaryList</h1>
      <SummaryList
        rows={[
          { key: 'Name', value: 'Jane Smith', changeHref: '/edit/name' },
          { key: 'Date of birth', value: 'January 15, 1985', changeHref: '/edit/dob' },
          { key: 'Address', value: '123 Main St, Washington, DC 20001', changeHref: '/edit/address' },
          { key: 'Phone', value: '(555) 555-1234', changeHref: '/edit/phone' },
          { key: 'Household size', value: '3 people' },
        ]}
        heading="Review your information"
      />
    </main>
  );
}
