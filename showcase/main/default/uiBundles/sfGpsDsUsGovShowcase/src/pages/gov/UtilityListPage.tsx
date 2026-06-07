import { UtilityList } from '@gov-ido/gov-components';

export default function UtilityListPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>UtilityList</h1>
      <UtilityList
        links={[
          { label: 'Accessibility', href: '/accessibility' },
          { label: 'Privacy policy', href: '/privacy' },
          { label: 'Terms of use', href: '/terms' },
          { label: 'FOIA', href: '/foia' },
          { label: 'No FEAR Act', href: '/no-fear' },
        ]}
      />
    </main>
  );
}
