import { OntarioRadioButtons } from '@sfgps-ds/react-ontario';

export default function OntarioRadioButtonsPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Radio Buttons</h1>
      <OntarioRadioButtons
        caption={{ captionText: 'Preferred contact', captionType: 'default' }}
        name="contact"
        options={[
          { value: 'email', label: 'Email' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
    </div>
  );
}
