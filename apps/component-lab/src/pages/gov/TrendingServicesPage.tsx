import { TrendingServices } from '@gov-ido/gov-components';

export default function TrendingServicesPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>TrendingServices</h1>
      <TrendingServices
        heading="Trending this week"
        items={[
          { label: 'SNAP application', href: '/snap', description: 'Apply for food assistance' },
          { label: 'Medicaid enrollment', href: '/medicaid', description: 'Health coverage for eligible residents' },
          { label: 'Child care subsidy', href: '/childcare', description: 'Help paying for childcare' },
          { label: 'Housing assistance', href: '/housing', description: 'Find affordable housing' },
          { label: 'Job training', href: '/jobs', description: 'Workforce development programs' },
        ]}
      />
    </main>
  );
}
