import { OntarioBlockquote } from '@sfgps-ds/react-ontario';

export default function OntarioBlockquotePage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Blockquote</h1>
      <OntarioBlockquote quote="Ontario is a great place to live." attribution="Premier" />
    </div>
  );
}
