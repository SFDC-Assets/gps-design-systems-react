import { OntarioSummaryList } from '@sfgps-ds/react-ontario';

export default function OntarioSummaryListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Summary List</h1>
      <OntarioSummaryList
        caption="Your details"
        summaryItems={[
          { label: 'Name', value: 'Jane Doe', actionLabel: 'Change', actionUrl: 'https://ontario.ca/change-name' },
          { label: 'Date of birth', value: 'January 1, 1990', actionLabel: 'Change', actionUrl: 'https://ontario.ca/change-dob' },
          { label: 'Address', value: '123 Main Street, Toronto, ON', actionLabel: 'Change', actionUrl: 'https://ontario.ca/change-address' },
        ]}
      />
    </main>
  );
}
