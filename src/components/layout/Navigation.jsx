// src/components/layout/Navigation.jsx
import { useEffect } from 'react';

const NAV_VIEWS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'papers',   label: 'Reports & Writing' },
  { id: 'lab',      label: 'Simulations' },
  { id: 'photos',   label: 'Photos' },
  { id: 'contact',  label: 'Contact' },
];

export default function Navigation({
  pageView,
  setPageView,
  mobileNav,
  setMobileNav,
  onCmd,
  onCli,
}) {
  useEffect(() => {
    const close = () => setMobileNav(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [setMobileNav]);

  const selectView = (viewId) => (e) => {
    e.preventDefault();
    setMobileNav(false);
    setPageView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="glass-nav">
      <div className="nav-container">
        <a href="#overview" className="logo" onClick={selectView('overview')}>
          Taha Majlesi
        </a>

        <div className={`nav-links ${mobileNav ? 'open' : ''}`}>
          {NAV_VIEWS.map(v => (
            <a
              key={v.id}
              href={`#${v.id}`}
              className={pageView === v.id ? 'active' : ''}
              onClick={selectView(v.id)}
            >
              {v.label}
            </a>
          ))}
          <a href="ai-policy/">AI Policy</a>
        </div>

        <div className="nav-tools">
          {onCli && (
            <button className="cmd-k-btn cli-nav-btn" onClick={onCli} title="Interactive Terminal (⌘J)" aria-label="Open Interactive Terminal">
              <i className="fas fa-terminal" /> <span className="cmd-k-key">⌘J</span>
            </button>
          )}
          <button className="cmd-k-btn" onClick={onCmd} title="Command Palette (⌘K)">
            <i className="fas fa-search" /> <span className="cmd-k-key">⌘K</span>
          </button>
          <button className="mobile-nav-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle Menu">
            <i className={`fas ${mobileNav ? 'fa-times' : 'fa-bars'}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}
