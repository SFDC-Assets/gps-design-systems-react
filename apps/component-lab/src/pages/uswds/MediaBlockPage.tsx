import { MediaBlock } from '@sfgps-ds/react-uswds';

export default function MediaBlockPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>MediaBlock</h1>

      <section aria-label="Full media block">
        <MediaBlock
          imgSrc="/assets/img/us_flag_small.png"
          imgAlt="US flag"
          heading="Media block heading"
          headingId="media-heading-1"
          body="This is the body text of the media block."
        />
      </section>

      <section aria-label="Media block with children" style={{ marginTop: '32px' }}>
        <MediaBlock
          imgSrc="/assets/img/us_flag_small.png"
          imgAlt="US flag"
          heading="Media block with custom children"
        >
          <p>This paragraph is passed as children.</p>
        </MediaBlock>
      </section>

      <section aria-label="Media block no image" style={{ marginTop: '32px' }}>
        <MediaBlock
          heading="Media block without image"
          body="This media block has no image, only heading and body."
        />
      </section>
    </main>
  );
}
