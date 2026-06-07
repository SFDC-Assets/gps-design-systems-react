import { useState, useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { NAV_ENTRIES } from './nav-registry';

const GROUP_LABELS: Record<string, string> = {
  uswds: 'USWDS Components',
  gov: 'Gov Components',
};

export default function Shell() {
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return NAV_ENTRIES;
    return NAV_ENTRIES.filter((e) => e.label.toLowerCase().includes(q));
  }, [query]);

  const groups = useMemo(() => {
    const map: Record<string, typeof NAV_ENTRIES> = {};
    for (const entry of filtered) {
      if (!map[entry.group]) map[entry.group] = [];
      map[entry.group].push(entry);
    }
    return map;
  }, [filtered]);

  // Close mobile sidebar when navigating
  const handleNavClick = () => setSidebarOpen(false);

  return (
    <div className="cl-shell">
      {/* ── top bar ── */}
      <header className="cl-topbar" role="banner">
        <button
          className="cl-topbar__menu-btn"
          aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={sidebarOpen}
          aria-controls="cl-sidebar"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          <span className="cl-topbar__menu-icon" aria-hidden="true">
            {sidebarOpen ? '✕' : '☰'}
          </span>
        </button>
        <NavLink to="/" className="cl-topbar__title" onClick={handleNavClick}>
          Component Lab
        </NavLink>
        <span className="cl-topbar__pkg-badges">
          <span className="cl-badge cl-badge--uswds">react-uswds</span>
          <span className="cl-badge cl-badge--gov">gov-components</span>
        </span>
      </header>

      <div className="cl-body">
        {/* ── sidebar ── */}
        <nav
          id="cl-sidebar"
          className={`cl-sidebar${sidebarOpen ? ' cl-sidebar--open' : ''}`}
          aria-label="Component navigation"
        >
          <div className="cl-sidebar__search-wrap">
            <label htmlFor="cl-search" className="usa-sr-only">Search components</label>
            <input
              id="cl-search"
              type="search"
              className="cl-sidebar__search"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                className="cl-sidebar__search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                ✕
              </button>
            )}
          </div>

          {Object.entries(groups).map(([group, entries]) => (
            <section key={group} className="cl-sidebar__group">
              <h2 className="cl-sidebar__group-heading">
                {GROUP_LABELS[group] ?? group}
                <span className="cl-sidebar__group-count">{entries.length}</span>
              </h2>
              <ul className="cl-sidebar__list" role="list">
                {entries.map((entry) => (
                  <li key={entry.path}>
                    <NavLink
                      to={entry.path}
                      className={({ isActive }) =>
                        `cl-sidebar__link${isActive ? ' cl-sidebar__link--active' : ''}`
                      }
                      onClick={handleNavClick}
                    >
                      {entry.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {filtered.length === 0 && (
            <p className="cl-sidebar__empty">No components match "{query}"</p>
          )}
        </nav>

        {/* overlay for mobile */}
        {sidebarOpen && (
          <div
            className="cl-sidebar-overlay"
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── main content ── */}
        <main id="main-content" className="cl-main" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function WelcomePage() {
  return (
    <div className="cl-welcome">
      <h1>Component Lab</h1>
      <p className="cl-welcome__lead">
        Interactive demos for <strong>@sfgps-ds/react-uswds</strong> and{' '}
        <strong>@gov-ido/gov-components</strong> — two USWDS 3.x React libraries
        built for Salesforce Experience Cloud.
      </p>

      <div className="cl-welcome__stats">
        <div className="cl-stat">
          <span className="cl-stat__num">
            {NAV_ENTRIES.filter((e) => e.group === 'uswds').length}
          </span>
          <span className="cl-stat__label">USWDS components</span>
        </div>
        <div className="cl-stat">
          <span className="cl-stat__num">
            {NAV_ENTRIES.filter((e) => e.group === 'gov').length}
          </span>
          <span className="cl-stat__label">Gov components</span>
        </div>
      </div>

      <div className="cl-welcome__cards">
        <div className="cl-welcome__card">
          <h2>Controlled-first</h2>
          <p>Every input requires <code>value</code> + <code>onChange(string)</code> — no uncontrolled divergence from Salesforce's data layer.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>LWS-safe</h2>
          <p>Focus management, asset resolution, and all DOM interactions are hardened for Lightning Web Security namespace isolation.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>Sanitized</h2>
          <p>All user-supplied HTML passes through DOMPurify. All hrefs are validated against a safe-protocol allowlist.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>WCAG 2.1 AA</h2>
          <p>Heading levels are consumer-controlled. Axe scans run on every CI push. Keyboard navigation follows USWDS patterns.</p>
        </div>
      </div>

      <p className="cl-welcome__hint">
        Select a component from the sidebar, or type to search.
      </p>
    </div>
  );
}
