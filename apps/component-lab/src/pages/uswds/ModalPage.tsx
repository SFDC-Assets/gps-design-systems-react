import { useState } from 'react';
import { Modal } from '@sfgps-ds/react-uswds';

export default function ModalPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Modal</h1>

      <button type="button" id="open-modal" onClick={() => setIsOpen(true)}>
        Open modal
      </button>

      <Modal
        isOpen={isOpen}
        heading="Are you sure?"
        description="This action cannot be undone."
        onClose={() => setIsOpen(false)}
        footer={
          <>
            <button
              type="button"
              id="modal-confirm"
              className="usa-button"
              onClick={() => setIsOpen(false)}
            >
              Confirm
            </button>
            <button
              type="button"
              id="modal-cancel"
              className="usa-button usa-button--unstyled"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </button>
          </>
        }
      >
        <p>Modal body content.</p>
      </Modal>

      <button
        type="button"
        id="open-forced-modal"
        onClick={() => setForcedOpen(true)}
        style={{ marginLeft: '16px' }}
      >
        Open forced modal
      </button>

      <Modal
        isOpen={forcedOpen}
        forced
        heading="Session expiring"
        description="Your session is about to expire."
        footer={
          <button
            type="button"
            id="forced-modal-ok"
            className="usa-button"
            onClick={() => setForcedOpen(false)}
          >
            Stay logged in
          </button>
        }
      />
    </main>
  );
}
