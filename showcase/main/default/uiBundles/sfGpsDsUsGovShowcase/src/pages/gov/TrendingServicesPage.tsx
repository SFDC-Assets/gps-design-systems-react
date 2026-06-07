import { TrendingServices } from '@gov-ido/gov-components';

export default function TrendingServicesPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>TrendingServices</h1>
      <TrendingServices
        heading="Trending this week"
        services={[
          { id: 's1', label: 'SNAP application', href: '/snap', count: 1240 },
          { id: 's2', label: 'Medicaid enrollment', href: '/medicaid', count: 980 },
          { id: 's3', label: 'Child care subsidy', href: '/childcare', count: 745 },
          { id: 's4', label: 'Housing assistance', href: '/housing', count: 623 },
          { id: 's5', label: 'Job training', href: '/jobs', count: 411 },
        ]}
      />
    </main>
  );
}
