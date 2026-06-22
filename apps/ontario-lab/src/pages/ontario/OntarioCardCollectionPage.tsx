import { OntarioCardCollection, OntarioCard } from '@sfgps-ds/react-ontario';

export default function OntarioCardCollectionPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Card Collection</h1>
      <OntarioCardCollection cardsPerRow={3}>
        <OntarioCard label="Card A" description="Description for card A." cardLink="https://ontario.ca" />
        <OntarioCard label="Card B" description="Description for card B." cardLink="https://ontario.ca" />
        <OntarioCard label="Card C" description="Description for card C." cardLink="https://ontario.ca" />
      </OntarioCardCollection>
    </main>
  );
}
