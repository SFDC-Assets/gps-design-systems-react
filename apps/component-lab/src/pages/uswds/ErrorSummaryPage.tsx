import { ErrorSummary } from '@sfgps-ds/react-uswds';

export default function ErrorSummaryPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ErrorSummary</h1>
      <ErrorSummary
        heading="There are 2 errors in this form"
        errors={[
          { id: 'full-name', message: 'Enter your full name' },
          { id: 'dob', message: 'Enter a valid date of birth' },
        ]}
      />
    </main>
  );
}
