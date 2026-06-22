import { useState, useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { NAV_ENTRIES } from './nav-registry';

export default function Shell() {
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return NAV_ENTRIES;
    return NAV_ENTRIES.filter((e) => e.label.toLowerCase().includes(q));
  }, [query]);

  const handleNavClick = () => setSidebarOpen(false);

  return (
    <div className="cl-shell">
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
          Ontario Component Lab
        </NavLink>
        <span className="cl-topbar__pkg-badges">
          <span className="cl-badge cl-badge--ontario">react-ontario</span>
        </span>
      </header>

      <div className="cl-body">
        <nav
          id="cl-sidebar"
          className={`cl-sidebar${sidebarOpen ? ' cl-sidebar--open' : ''}`}
          aria-label="Component navigation"
        >
          <div className="cl-sidebar__search-wrap">
            <label htmlFor="cl-search" className="cl-sr-only">Search components</label>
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

          <section className="cl-sidebar__group">
            <h2 className="cl-sidebar__group-heading">
              Ontario DS Components
              <span className="cl-sidebar__group-count">{filtered.length}</span>
            </h2>
            <ul className="cl-sidebar__list" role="list">
              {filtered.map((entry) => (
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

          {filtered.length === 0 && (
            <p className="cl-sidebar__empty">No components match "{query}"</p>
          )}
        </nav>

        {sidebarOpen && (
          <div
            className="cl-sidebar-overlay"
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
          />
        )}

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
      <h1>Ontario Component Lab</h1>
      <p className="cl-welcome__lead">
        Interactive demos for <strong>@sfgps-ds/react-ontario</strong> — Ontario Design System
        React wrappers built for Salesforce Experience Cloud.
      </p>

      <div className="cl-welcome__stats">
        <div className="cl-stat">
          <span className="cl-stat__num">{NAV_ENTRIES.length}</span>
          <span className="cl-stat__label">Ontario components</span>
        </div>
      </div>

      <div className="cl-welcome__cards">
        <div className="cl-welcome__card">
          <h2>Ontario Design System</h2>
          <p>All 33 wrappers over <code>@ongov/ontario-design-system-component-library-react</code> Stencil custom elements.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>Bilingual (EN/FR)</h2>
          <p>Every language-aware component reads from <code>OntarioProvider</code> context with per-component override support.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>LWS-safe</h2>
          <p>Asset path wiring via <code>useEffect</code> avoids Lightning Web Security proxy issues at module load time.</p>
        </div>
        <div className="cl-welcome__card">
          <h2>Sanitized</h2>
          <p>All HTML bodies pass through DOMPurify. All hrefs validated against a safe-protocol allowlist.</p>
        </div>
      </div>

      <p className="cl-welcome__hint">Select a component from the sidebar, or type to search.</p>
    </div>
  );
}
