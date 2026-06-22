import { OntarioCard } from '@sfgps-ds/react-ontario';

export default function OntarioCardPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Card</h1>
      <OntarioCard label="Sample Card" cardLink="https://ontario.ca" description="A brief description of the card content." />
    </div>
  );
}
