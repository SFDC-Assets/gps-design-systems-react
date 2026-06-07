import { useRef, useState } from 'react';
import { SidePanel, type SidePanelHandle } from '@sfgps-ds/react-uswds';

export default function SidePanelPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLeftOpen, setIsLeftOpen] = useState(false);
  const panelRef = useRef<SidePanelHandle>(null);
  const leftPanelRef = useRef<SidePanelHandle>(null);

  function openPanel(e: React.MouseEvent<HTMLButtonElement>) {
    panelRef.current?.open(e.currentTarget);
    setIsOpen(true);
  }

  function openLeftPanel(e: React.MouseEvent<HTMLButtonElement>) {
    leftPanelRef.current?.open(e.currentTarget);
    setIsLeftOpen(true);
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>SidePanel</h1>

      <button type="button" id="open-panel" onClick={openPanel}>
        Open right panel
      </button>

      <button
        type="button"
        id="open-left-panel"
        style={{ marginLeft: '16px' }}
        onClick={openLeftPanel}
      >
        Open left panel
      </button>

      <SidePanel
        ref={panelRef}
        isOpen={isOpen}
        heading="Panel heading"
        onClose={() => setIsOpen(false)}
        footer={
          <button
            type="button"
            id="panel-action"
            className="usa-button"
            onClick={() => setIsOpen(false)}
          >
            Confirm
          </button>
        }
      >
        <p id="panel-body">Panel body content. Here is a <a href="#skip">link inside the panel</a>.</p>
      </SidePanel>

      <SidePanel
        ref={leftPanelRef}
        isOpen={isLeftOpen}
        side="left"
        heading="Left panel"
        onClose={() => setIsLeftOpen(false)}
      >
        <p>Left panel content.</p>
      </SidePanel>
    </main>
  );
}
