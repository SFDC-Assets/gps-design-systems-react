import { ProcessList } from '@sfgps-ds/react-uswds';

export default function ProcessListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ProcessList</h1>
      <ProcessList
        items={[
          { heading: 'Prepare your application', content: 'Gather all required documents before starting.' },
          { heading: 'Complete the form', content: 'Fill out all required fields carefully.' },
          { heading: 'Submit and track', content: 'Submit your application and monitor its status online.' },
        ]}
      />
    </main>
  );
}
