import { CaseCard } from '@gov-ido/gov-components';

export default function CaseCardPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CaseCard</h1>
      <CaseCard
        caseNumber="SNAP-2025-00123"
        status="pending"
        title="SNAP Application"
        parties={[
          { role: 'Applicant', name: 'Jane Smith' },
          { role: 'Caseworker', name: 'Agent Rivera' },
        ]}
        actions={[
          { label: 'View details', href: '/case/123' },
          { label: 'Upload documents', href: '/case/123/upload' },
        ]}
        lastUpdated="2025-06-10"
      />
    </main>
  );
}
