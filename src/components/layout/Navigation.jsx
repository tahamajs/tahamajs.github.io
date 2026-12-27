// src/components/layout/Navigation.jsx
import { useEffect } from 'react';

const NAV_VIEWS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'papers',   label: 'Writing' },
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
    if (!mobileNav) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onResize = () => {
      if (window.innerWidth > 900) setMobileNav(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', onResize);
    };
  }, [mobileNav, setMobileNav]);

  const selectView = (viewId) => (e) => {
    e.preventDefault();
    setMobileNav(false);
    setPageView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <nav className="glass-nav" aria-label="Primary navigation">
        <div className="nav-container">
          <a href="#overview" className="logo" onClick={selectView('overview')}>
            <img
              src="assets/brand-mark.webp?v=163"
              alt=""
              className="nav-brand-mark"
              width="28"
              height="28"
              aria-hidden="true"
            />
            <span>Taha Majlesi</span>
          </a>

          <div id="primary-nav-links" className={`nav-links ${mobileNav ? 'open' : ''}`}>
            {NAV_VIEWS.map(v => (
              <a
                key={v.id}
                href={`#${v.id}`}
                className={pageView === v.id ? 'active' : ''}
                aria-current={pageView === v.id ? 'page' : undefined}
                onClick={selectView(v.id)}
              >
                {v.label}
              </a>
            ))}
            {mobileNav && onCli && (
              <button
                type="button"
                className="mobile-nav-action"
                onClick={() => {
                  setMobileNav(false);
                  onCli();
                }}
              >
                <i className="fas fa-terminal" aria-hidden="true" /> Interactive Shell (⌘J)
              </button>
            )}
          </div>

          <div className="nav-tools">
            {onToggleTheme && (
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Switch to Warm Paper' : 'Switch to Dark Ink'}
                aria-label={theme === 'dark' ? 'Switch to Warm Paper theme' : 'Switch to Dark Ink theme'}
              >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
              </button>
            )}
            <button type="button" className="cmd-k-btn" onClick={onCmd} title="Command Palette (⌘K)" aria-label="Open Command Palette">
              <i className="fas fa-search" aria-hidden="true" /> <span className="cmd-k-key">⌘K</span>
            </button>
            <button
              type="button"
              className="mobile-nav-toggle"
              onClick={() => setMobileNav(!mobileNav)}
              aria-label={mobileNav ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileNav}
              aria-controls="primary-nav-links"
            >
              <i className={`fas ${mobileNav ? 'fa-times' : 'fa-bars'}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
