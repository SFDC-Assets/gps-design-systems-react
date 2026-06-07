import { Popover } from '@gov-ido/gov-components';

export default function PopoverPage() {
  return (
    <main id="main-content" style={{ padding: '80px 24px' }}>
      <h1>Popover</h1>
      <Popover
        trigger={<button type="button">More information</button>}
        content={<p>A popover displays additional context without navigating away from the current page.</p>}
      />
    </main>
  );
}
