import { LegalRegulationDisplay } from '@gov-ido/gov-components';

export default function LegalRegulationDisplayPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>LegalRegulationDisplay</h1>
      <LegalRegulationDisplay
        citation="7 U.S.C. § 2011"
        title="Food and Nutrition Act of 2008"
        excerpt="The Congress hereby finds that the limited food purchasing power of low-income households contributes to hunger and malnutrition among members of such households."
        sourceHref="https://www.govinfo.gov/content/pkg/USCODE-2011-title7/html/USCODE-2011-title7-chap51.htm"
      />
    </main>
  );
}
