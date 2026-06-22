import { OntarioTable } from '@sfgps-ds/react-ontario';

export default function OntarioTablePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Table</h1>
      <OntarioTable
        caption="Sample data"
        tableColumns={[
          { title: 'Name', key: 'name' },
          { title: 'Role', key: 'role' },
        ]}
        tableData={[
          { data: { name: 'Alice', role: 'Admin' } },
          { data: { name: 'Bob', role: 'User' } },
        ]}
      />
    </main>
  );
}
