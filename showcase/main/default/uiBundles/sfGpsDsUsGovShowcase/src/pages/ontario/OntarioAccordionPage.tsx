import { OntarioAccordion } from '@sfgps-ds/react-ontario';

export default function OntarioAccordionPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Accordion</h1>
      <OntarioAccordion
        name="accordion-demo"
        accordionData={[
          { label: 'Section one', content: 'Content for section one.', accordionContentType: 'string', isOpen: false, ariaLabelText: 'Section one' },
          { label: 'Section two', content: 'Content for section two.', accordionContentType: 'string', isOpen: false, ariaLabelText: 'Section two' },
        ]}
      />
    </div>
  );
}
