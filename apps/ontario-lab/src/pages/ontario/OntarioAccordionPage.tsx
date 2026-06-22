import { OntarioAccordion } from '@sfgps-ds/react-ontario';

export default function OntarioAccordionPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Accordion</h1>
      <OntarioAccordion
        accordionData={[
          { label: 'Section one', content: 'Content for section one.', accordionContentType: 'string', isOpen: false, ariaLabelText: 'Section one' },
          { label: 'Section two', content: 'Content for section two.', accordionContentType: 'string', isOpen: false, ariaLabelText: 'Section two' },
        ]}
      />
    </main>
  );
}
