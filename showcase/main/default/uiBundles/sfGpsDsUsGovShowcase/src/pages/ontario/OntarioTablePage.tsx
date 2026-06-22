import { OntarioTable } from '@sfgps-ds/react-ontario';

export default function OntarioTablePage() {
  return (
    <div style={{ padding: '24px' }}>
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
    </div>
  );
}
