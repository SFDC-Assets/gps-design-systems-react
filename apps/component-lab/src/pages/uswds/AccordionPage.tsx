import { Accordion } from '@sfgps-ds/react-uswds';
import type { AccordionItem } from '@sfgps-ds/react-uswds';

const ITEMS: AccordionItem[] = [
  { id: 'item-1', heading: 'First section', content: 'Content for the first section.' },
  { id: 'item-2', heading: 'Second section', content: 'Content for the second section.' },
  { id: 'item-3', heading: 'Third section', content: 'Content for the third section.' },
];

export default function AccordionPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Accordion</h1>

      <section aria-label="Default accordion">
        <h2>Default (single open)</h2>
        <Accordion items={ITEMS} />
      </section>

      <section aria-label="Multiselect accordion" style={{ marginTop: '32px' }}>
        <h2>Multiselect</h2>
        <Accordion items={ITEMS} multiselect />
      </section>

      <section aria-label="Bordered accordion" style={{ marginTop: '32px' }}>
        <h2>Bordered</h2>
        <Accordion items={ITEMS} bordered />
      </section>
    </main>
  );
}
