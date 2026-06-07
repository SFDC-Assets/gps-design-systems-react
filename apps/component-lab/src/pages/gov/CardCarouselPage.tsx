import { CardCarousel } from '@gov-ido/gov-components';

const CARDS = [
  { id: '1', heading: 'Food assistance', description: 'SNAP benefits for eligible households.', href: '/snap' },
  { id: '2', heading: 'Healthcare', description: 'Medicaid and CHIP coverage.', href: '/medicaid' },
  { id: '3', heading: 'Housing', description: 'Section 8 and rental assistance.', href: '/housing' },
  { id: '4', heading: 'Child care', description: 'Subsidized child care programs.', href: '/childcare' },
  { id: '5', heading: 'Job training', description: 'Workforce development programs.', href: '/jobs' },
];

export default function CardCarouselPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CardCarousel</h1>
      <CardCarousel cards={CARDS} heading="Available programs" />
    </main>
  );
}
