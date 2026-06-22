import { OntarioCheckboxes } from '@sfgps-ds/react-ontario';

export default function OntarioCheckboxesPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Checkboxes</h1>
      <OntarioCheckboxes
        caption={{ captionText: 'Checkboxes', captionType: 'default' }}
        name="agree"
        options={[
          { value: 'yes', label: 'Yes', elementId: 'agree-yes' },
          { value: 'no', label: 'No', elementId: 'agree-no' },
        ]}
      />
    </main>
  );
}
