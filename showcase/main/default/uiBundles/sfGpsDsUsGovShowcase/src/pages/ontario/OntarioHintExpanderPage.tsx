import { OntarioHintExpander } from '@sfgps-ds/react-ontario';

export default function OntarioHintExpanderPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Hint Expander</h1>
      <OntarioHintExpander hint="More information" content="This field requires your legal name." />
    </div>
  );
}
