import { OntarioTextarea } from '@sfgps-ds/react-ontario';

export default function OntarioTextareaPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Textarea</h1>
      <OntarioTextarea
        caption={{ captionText: 'Comments', captionType: 'default' }}
        name="comments"
        elementId="comments"
      />
    </main>
  );
}
