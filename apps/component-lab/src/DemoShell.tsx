import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { NAV_ENTRIES } from './nav-registry';

interface DemoShellProps {
  children: React.ReactNode;
}

type Tab = 'preview' | 'source';

export default function DemoShell({ children }: DemoShellProps) {
  const [tab, setTab] = useState<Tab>('preview');
  const [copied, setCopied] = useState(false);
  const location = useLocation();

  const entry = NAV_ENTRIES.find((e) => e.path === location.pathname);

  function handleCopy() {
    if (!entry) return;
    navigator.clipboard.writeText(entry.source).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="cl-demo">
      {/* ── demo header ── */}
      <div className="cl-demo__header">
        <h1 className="cl-demo__title">{entry?.label ?? ''}</h1>
        <span className={`cl-badge cl-badge--${entry?.group ?? 'uswds'}`}>
          {entry?.group === 'gov' ? 'gov-components' : 'react-uswds'}
        </span>
      </div>

      {/* ── tab bar ── */}
      <div className="cl-demo__tabs" role="tablist" aria-label="Demo tabs">
        <button
          role="tab"
          id="tab-preview"
          aria-controls="panel-preview"
          aria-selected={tab === 'preview'}
          className={`cl-demo__tab${tab === 'preview' ? ' cl-demo__tab--active' : ''}`}
          onClick={() => setTab('preview')}
        >
          Preview
        </button>
        <button
          role="tab"
          id="tab-source"
          aria-controls="panel-source"
          aria-selected={tab === 'source'}
          className={`cl-demo__tab${tab === 'source' ? ' cl-demo__tab--active' : ''}`}
          onClick={() => setTab('source')}
        >
          Source
        </button>
      </div>

      {/* ── preview panel ── */}
      <div
        role="tabpanel"
        id="panel-preview"
        aria-labelledby="tab-preview"
        hidden={tab !== 'preview'}
        className="cl-demo__panel cl-demo__panel--preview"
      >
        {children}
      </div>

      {/* ── source panel ── */}
      <div
        role="tabpanel"
        id="panel-source"
        aria-labelledby="tab-source"
        hidden={tab !== 'source'}
        className="cl-demo__panel cl-demo__panel--source"
      >
        <div className="cl-source__toolbar">
          <span className="cl-source__filename">
            {entry?.path.split('/').pop()}Page.tsx
          </span>
          <button
            className="cl-source__copy-btn"
            onClick={handleCopy}
            aria-label="Copy source code"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
        <pre className="cl-source__pre" tabIndex={0}>
          <code>{entry?.source ?? ''}</code>
        </pre>
      </div>
    </div>
  );
}
