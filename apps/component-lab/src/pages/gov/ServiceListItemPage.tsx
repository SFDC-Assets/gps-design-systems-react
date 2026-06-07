import { ServiceListItem } from '@gov-ido/gov-components';

export default function ServiceListItemPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ServiceListItem</h1>
      <ul className="usa-list usa-list--unstyled" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <ServiceListItem
          title="SNAP — Supplemental Nutrition Assistance Program"
          description="Monthly nutrition assistance benefits loaded onto an EBT card."
          details={[
            { label: 'Agency', value: 'USDA Food and Nutrition Service' },
            { label: 'Eligibility', value: 'Income-based, household size' },
          ]}
          href="/snap"
          status="active"
        />
        <ServiceListItem
          title="Medicaid"
          description="Free or low-cost health coverage for eligible individuals and families."
          href="/medicaid"
          status="pending"
        />
      </ul>
    </main>
  );
}
