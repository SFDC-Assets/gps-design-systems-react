import { OntarioDropdownList } from '@sfgps-ds/react-ontario';

export default function OntarioDropdownListPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h1>Dropdown List</h1>
      <OntarioDropdownList
        caption={{ captionText: 'Province', captionType: 'default' }}
        name="province"
        options={[
          { value: 'on', label: 'Ontario' },
          { value: 'bc', label: 'British Columbia' },
        ]}
      />
    </div>
  );
}
