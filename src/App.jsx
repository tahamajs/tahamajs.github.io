// src/App.jsx
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useToast } from './hooks/index.js';

import Navigation from './components/layout/Navigation.jsx';
import Footer from './components/layout/Footer.jsx';

import HeroSection from './components/sections/HeroSection.jsx';
import NowSection from './components/sections/NowSection.jsx';
import ShelfSection from './components/sections/ShelfSection.jsx';
import TeachingSection from './components/sections/TeachingSection.jsx';
import TimelineSection from './components/sections/TimelineSection.jsx';
import ConstellationSection from './components/sections/ConstellationSection.jsx';
import ProjectsSection from './components/sections/ProjectsSection.jsx';
import PublicationsSection from './components/sections/PublicationsSection.jsx';
import SubstackSection from './components/sections/SubstackSection.jsx';
import ContactSection from './components/sections/ContactSection.jsx';
import NewsletterSection from './components/sections/NewsletterSection.jsx';

import HireModal from './components/modals/HireModal.jsx';
import CommandPalette from './components/modals/CommandPalette.jsx';
import TerminalModal from './components/modals/TerminalModal.jsx';
import PaperReaderModal from './components/modals/PaperReaderModal.jsx';
import KeyboardShortcutsModal from './components/modals/KeyboardShortcutsModal.jsx';
import Modal from './components/ui/Modal.jsx';
import Toast from './components/ui/Toast.jsx';

const EMAIL = 'tahamajlesi@ut.ac.ir';
const VALID_VIEWS = ['overview', 'projects', 'papers', 'contact'];

function resolveInitialView() {
  if (typeof window === 'undefined') return 'overview';
  const hash = (window.location.hash || '').replace('#', '').toLowerCase();
  if (VALID_VIEWS.includes(hash)) return hash;
  if (hash === 'about' || hash === 'teaching' || hash === 'experience') return 'overview';
  if (hash === 'publications' || hash === 'substack') return 'papers';
  return 'overview';
}

export default function App({ initialData }) {
  const [data, setData] = useState(() => initialData || { repos: [], articles: [], hf: [] });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [hfFilter, setHfFilter] = useState('all');
  const [subSearch, setSubSearch] = useState('');

  const [pageView, setPageViewState] = useState(resolveInitialView);
  const [mobileNav, setMobileNav] = useState(false);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [cliOpen, setCliOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [bibtexPub, setBibtexPub] = useState(null);
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'paper';
    try { return window.localStorage.getItem('tm_theme') || 'paper'; } catch { return 'paper'; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { window.localStorage.setItem('tm_theme', theme); } catch {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'paper' : 'dark'));
  }, []);

  const [toast, showToast] = useToast();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowBackTop(y > 400);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [pageView]);

  const setPageView = useCallback((view) => {
    const next = VALID_VIEWS.includes(view) ? view : 'overview';
    setPageViewState(next);
    if (window.location.hash !== `#${next}`) {
      window.history.replaceState(null, '', `#${next}`);
    }
  }, []);

  useEffect(() => {
    const onHash = () => setPageViewState(resolveInitialView());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    let loaded = false;
    const loadData = () => {
      if (loaded) return;
      loaded = true;
      fetch('data.json')
        .then(r => r.json())
        .then(d => setData({ repos: [], articles: [], hf: [], ...d }))
        .catch(() => {});
    };

    if (pageView === 'projects' || pageView === 'papers') {
      loadData();
      return;
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(loadData, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(loadData, 1200);
    return () => window.clearTimeout(timer);
  }, [pageView]);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape') {
        setCmdOpen(false);
        setHireOpen(false);
        setCliOpen(false);
        setBibtexPub(null);
        setMobileNav(false);
        setShortcutsOpen(false);
        setSelectedPaper(null);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(p => !p);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setCliOpen(p => !p);
        return;
      }

      const tag = document.activeElement?.tagName?.toLowerCase();
      if (['input', 'textarea', 'select'].includes(tag) || document.activeElement?.isContentEditable) return;

      if (e.key === '?' || (e.shiftKey && e.key === '/')) { e.preventDefault(); setShortcutsOpen(p => !p); return; }

      if (e.key === '1') setPageView('overview');
      if (e.key === '2') setPageView('projects');
      if (e.key === '3') setPageView('papers');
      if (e.key === '4') setPageView('contact');
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [setPageView]);

  const repos = useMemo(() => (data.repos || []).filter(r => {
    const ok = filter === 'all' || r.cat === filter;
    if (!ok) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const haystack = [r.name, r.title, r.desc, r.lang, r.tag, r.uni]
      .filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(q);
  }), [data.repos, filter, search]);

  const featuredRepos = useMemo(() => {
    const all = [...(data.repos || [])];
    return all.sort((a, b) => (b.stars || 0) - (a.stars || 0));
  }, [data.repos]);

  const articles = useMemo(() => {
    const q = subSearch.trim().toLowerCase();
    if (!q) return data.articles || [];
    return (data.articles || []).filter(a =>
      [a.title, a.desc].filter(Boolean).join(' ').toLowerCase().includes(q)
    );
  }, [data.articles, subSearch]);

  const hfAssets = useMemo(
    () => (data.hf || []).filter(h =>
      hfFilter === 'all' || (h.type || '').toLowerCase() === hfFilter.toLowerCase()
    ),
    [data.hf, hfFilter]
  );

  const counts = useMemo(() => {
    const all = data.repos || [];
    const hfAll = data.hf || [];
    const byCat = (c) => all.filter(r => r.cat === c).length;
    const hfByType = (t) => hfAll.filter(h => (h.type || '').toLowerCase() === t).length;
    return {
      all: all.length,
      course: byCat('course'),
      ai: byCat('ai'),
      systems: byCat('systems'),
      web: byCat('web'),
      hfAll: hfAll.length,
      hfModel: hfByType('model'),
      hfDataset: hfByType('dataset'),
    };
  }, [data.repos, data.hf]);

  const copyBib = useCallback((bib) => {
    if (!bib) return;
    navigator.clipboard.writeText(bib);
    showToast('BibTeX copied to clipboard.');
    setBibtexPub(null);
  }, [showToast]);

  const handleCmd = useCallback((id) => {
    setCmdOpen(false);
    const map = {
      overview: () => { setPageView('overview'); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      projects: () => { setPageView('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      papers: () => { setPageView('papers'); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      contact: () => { setPageView('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); },
      cli: () => setCliOpen(true),
      hire: () => setHireOpen(true),
      resume: () => window.open('assets/resume.pdf', '_blank', 'noopener'),
      github: () => window.open('https://github.com/tahamajs', '_blank', 'noopener'),
      pypi: () => window.open('https://pypi.org/user/tahamajs/', '_blank', 'noopener'),
      hf: () => window.open('https://huggingface.co/Hooshaai', '_blank', 'noopener'),
      hoosha: () => window.open('https://hoosha.page/', '_blank', 'noopener'),
      linkedin: () => window.open('https://linkedin.com/in/tahamajlesi', '_blank', 'noopener'),
      substack: () => window.open('https://hooshaai.substack.com', '_blank', 'noopener'),
      email: () => { window.location.href = `mailto:${EMAIL}`; },
    };
    (map[id] || (() => {}))();
  }, [setPageView]);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <Navigation
        pageView={pageView}
        setPageView={setPageView}
        mobileNav={mobileNav}
        setMobileNav={setMobileNav}
        onCmd={() => setCmdOpen(true)}
        onCli={() => setCliOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="site-main">
        {pageView === 'overview' && (
          <>
            <HeroSection
              onHire={() => setHireOpen(true)}
              onOpenProjects={() => {
                setPageView('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPapers={() => {
                setPageView('papers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <NowSection />
            <ProjectsSection
              repos={featuredRepos}
              search={search}
              setSearch={setSearch}
              filter={filter}
              setFilter={setFilter}
              hfAssets={hfAssets}
              hfFilter={hfFilter}
              setHfFilter={setHfFilter}
              counts={counts}
              previewOnly={true}
              onViewAllProjects={() => {
                setPageView('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <PublicationsSection
              onCopyBib={setBibtexPub}
              onSelectPaper={setSelectedPaper}
            />
            <ShelfSection
              onOpenPapers={() => {
                setPageView('papers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <TeachingSection />
            <NewsletterSection />
          </>
        )}

        {pageView === 'projects' && (
          <>
            <ProjectsSection
              repos={repos}
              search={search}
              setSearch={setSearch}
              filter={filter}
              setFilter={setFilter}
              hfAssets={hfAssets}
              hfFilter={hfFilter}
              setHfFilter={setHfFilter}
              counts={counts}
            />
            <ConstellationSection />
          </>
        )}

        {pageView === 'papers' && (
          <>
            <PublicationsSection
              onCopyBib={setBibtexPub}
              onSelectPaper={setSelectedPaper}
            />
            <SubstackSection
              articles={articles}
              subSearch={subSearch}
              setSubSearch={setSubSearch}
              onSelectPaper={setSelectedPaper}
            />
            <NewsletterSection />
          </>
        )}

        {pageView === 'contact' && (
          <ContactSection onHire={() => setHireOpen(true)} />
        )}
      </main>

      <Footer onCli={() => setCliOpen(true)} />

      <button
        type="button"
        className={`back-top-btn ${showBackTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <i className="fas fa-chevron-up" aria-hidden="true" />
      </button>

      <Toast msg={toast} />
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} showToast={showToast} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCmd={handleCmd}
        theme={theme}
        onToggleTheme={toggleTheme}
        articles={data.articles || []}
        repos={data.repos || []}
        onSelectPaper={setSelectedPaper}
      />
      <TerminalModal
        open={cliOpen}
        onClose={() => setCliOpen(false)}
        onToggleTheme={toggleTheme}
      />
      <PaperReaderModal
        paper={selectedPaper}
        onClose={() => setSelectedPaper(null)}
        onCopyBib={copyBib}
        onNotify={showToast}
      />
      <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <Modal open={!!bibtexPub} onClose={() => setBibtexPub(null)} ariaLabel="Cite Document">
        <h3 style={{ color: 'var(--text)', marginBottom: '1rem' }}>Cite Document</h3>
        <div className="bib-box">{bibtexPub}</div>
        <button
          type="button"
          className="btn-primary"
          style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
          onClick={() => copyBib(bibtexPub)}
        >
          <i className="fas fa-copy" aria-hidden="true" /> Copy to Clipboard
        </button>
      </Modal>
    </>
  );
}
