import { OntarioDropdownList } from '@sfgps-ds/react-ontario';

export default function OntarioDropdownListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Dropdown List</h1>
      <OntarioDropdownList
        caption={{ captionText: 'Province', captionType: 'default' }}
        name="province"
        options={[
          { value: 'on', label: 'Ontario' },
          { value: 'bc', label: 'British Columbia' },
        ]}
      />
    </main>
  );
}
