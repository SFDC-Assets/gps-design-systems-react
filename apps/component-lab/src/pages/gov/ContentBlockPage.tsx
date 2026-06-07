import { ContentBlock } from '@gov-ido/gov-components';

export default function ContentBlockPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ContentBlock</h1>
      <ContentBlock
        heading="Program overview"
        eyebrow="Benefits"
      >
        <p>This program provides monthly nutrition assistance to low-income households.</p>
        <p>Benefits are loaded onto an EBT card each month.</p>
      </ContentBlock>
    </main>
  );
}
