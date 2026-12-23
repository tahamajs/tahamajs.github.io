// src/components/layout/Navigation.jsx
import { useEffect } from 'react';

const NAV_VIEWS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'papers',   label: 'Reports & Writing' },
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
  theme = 'paper',
  onToggleTheme,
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
          <img
            src="assets/brand-mark.webp?v=158"
            alt=""
            className="nav-brand-mark"
            width="28"
            height="28"
            aria-hidden="true"
          />
          <span>Taha Majlesi</span>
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
          {onToggleTheme && (
            <button
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Warm Paper' : 'Switch to Dark Ink'}
              aria-label="Toggle color theme"
            >
              <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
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
