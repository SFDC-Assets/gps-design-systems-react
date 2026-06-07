import { Tooltip, Button } from '@sfgps-ds/react-uswds';

export default function TooltipPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Tooltip</h1>
      <div style={{ padding: '80px 24px' }}>
        <Tooltip label="This is tooltip text on top" position="top">
          <Button>Hover me (top)</Button>
        </Tooltip>
        {' '}
        <Tooltip label="Tooltip on bottom" position="bottom">
          <Button>Hover me (bottom)</Button>
        </Tooltip>
        {' '}
        <Tooltip label="Tooltip on right" position="right">
          <Button>Hover me (right)</Button>
        </Tooltip>
      </div>
    </main>
  );
}
