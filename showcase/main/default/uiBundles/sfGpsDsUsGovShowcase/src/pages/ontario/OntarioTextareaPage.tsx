import { OntarioTextarea } from '@sfgps-ds/react-ontario';

export default function OntarioTextareaPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Textarea</h1>
      <OntarioTextarea
        caption={{ captionText: 'Comments', captionType: 'default' }}
        name="comments"
        elementId="comments"
      />
    </div>
  );
}
