// src/components/layout/Navigation.jsx
import { useEffect } from 'react';

const NAV_VIEWS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'papers',   label: 'Papers' },
  { id: 'lab',      label: 'AI Lab' },
  { id: 'photos',   label: 'Photos' },
  { id: 'contact',  label: 'Contact' },
];

export default function Navigation({
  pageView,
  setPageView,
  mobileNav,
  setMobileNav,
  onHire,
  onCmd,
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
          Taha Majlesi <span className="logo-badge">Hoosha AI</span>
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

          <a href="ai-policy/" onClick={() => setMobileNav(false)} title="AI Usage & Transparency Policy (TM-AIP v1.0)">
            AI Policy
          </a>

          <button className="nav-hire-btn" onClick={() => { setMobileNav(false); onHire(); }}>
            <i className="fas fa-briefcase" /> Hire / Collaborate
          </button>
        </div>

        <div className="nav-tools">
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
