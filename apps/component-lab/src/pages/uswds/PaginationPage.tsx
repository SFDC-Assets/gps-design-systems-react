import { useState } from 'react';
import { Pagination } from '@sfgps-ds/react-uswds';

export default function PaginationPage() {
  const [page, setPage] = useState(1);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Pagination</h1>
      <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
      <p data-testid="result">Page: {page}</p>
    </main>
  );
}
