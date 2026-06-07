import { Figure } from '@gov-ido/gov-components';

export default function FigurePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Figure</h1>
      <Figure
        src="/fake.jpg"
        alt="A family at a benefits office"
        caption="Families can receive same-day assistance at their local benefits office."
        credit="Photo: USDA"
      />
    </main>
  );
}
