// src/components/modals/CommandPalette.jsx
import { useState, useEffect, useMemo, useRef } from 'react';
import { CMD_ITEMS } from '../../data/constants.js';
import { PUBLICATIONS } from '../../data/publications.js';

const FEATURED_SHORTCUTS = [
  { id: 'proj:neuralops', text: 'NeuralOps — Attention Surgery Engine (PyPI)', sub: 'Project · hoosha.page/leaderboard', icon: 'fas fa-bolt', href: 'https://github.com/tahamajs/NeuralOps', group: 'Projects' },
  { id: 'proj:svd', text: 'SVD & Attention Compression (LLaVA / RoBERTa)', sub: 'Project · Empirical Study', icon: 'fas fa-compress-arrows-alt', href: 'https://hoosha.page/blog/mapping-the-attention-zoo-629-runs-pareto-frontier/', group: 'Projects' },
  { id: 'proj:shortcut', text: 'Shortcut Learning via Task Arithmetic', sub: 'Project · Preprint Draft', icon: 'fas fa-microscope', href: 'https://github.com/tahamajs/Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic', group: 'Projects' },
  { id: 'proj:blockdiffuse', text: 'BlockDiffuse — Parallel Block Diffusion', sub: 'Project · Hugging Face', icon: 'fas fa-cubes', href: 'https://huggingface.co/Hooshaai/BlockDiffuse', group: 'Projects' },
  { id: 'proj:grpo', text: 'GSM8K Reasoning — GRPO vs. SFT (Qwen3-4B)', sub: 'Project · PyTorch / TRL', icon: 'fas fa-brain', href: 'https://github.com/tahamajs/FineTuning-4B-LLM-GSM8k-GRPO-SFT', group: 'Projects' },
];

const INTERACTIVE_LAB_SHORTCUTS = [
  { id: 'lab:recfm', text: 'Recursive Flow Matching: 1-Step Physics Forecasting (3D Wave Lab)', sub: 'Interactive Lab · hoosha.page', icon: 'fas fa-cube', href: 'https://hoosha.page/blog/recursive-flow-matching-1-step-physics/', group: 'Interactive Labs' },
  { id: 'lab:pedrl', text: 'Pedagogical RL: Teaching Models to Teach Themselves (4 Labs)', sub: 'Interactive Lab · hoosha.page', icon: 'fas fa-flask', href: 'https://hoosha.page/blog/pedagogical-rl-models-teach-themselves/', group: 'Interactive Labs' },
  { id: 'lab:mose3', text: 'MoSE3: World-Space 3D Position & Rotation at Every Pixel', sub: 'Interactive Lab · hoosha.page', icon: 'fas fa-cubes', href: 'https://hoosha.page/blog/mose3-world-space-se3-at-every-pixel/', group: 'Interactive Labs' },
];

export default function CommandPalette({
  open,
  onClose,
  onCmd,
  theme = 'paper',
  onToggleTheme,
  repos = [],
  onSelectPaper,
}) {
  const [q, setQ] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQ('');
    setActiveIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  const allItems = useMemo(() => {
    const navItems = [
      ...CMD_ITEMS.slice(0, 5).map(i => ({ ...i, group: 'Navigation & Actions' })),
      {
        id: 'toggle-theme',
        text: theme === 'dark' ? 'Switch to Warm Paper Theme' : 'Switch to Dark Ink Theme',
        icon: theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon',
        group: 'Navigation & Actions',
      },
      {
        id: 'hire',
        text: 'Send a Direct Message',
        icon: 'fas fa-envelope-open-text',
        group: 'Navigation & Actions',
      },
    ];

    const pubItems = PUBLICATIONS.map((p, idx) => ({
      id: `pub:${idx}`,
      text: p.title,
      sub: `${p.badge} · ${p.year}`,
      icon: 'fas fa-file-alt',
      group: 'Reports & Writing',
      paper: p,
    }));

    const repoItems = (repos || []).map((r, idx) => ({
      id: `repo:${idx}`,
      text: r.title || r.name,
      sub: [r.lang, r.tag].filter(Boolean).join(' · '),
      icon: 'fab fa-github',
      group: 'Repositories',
      href: r.url,
    }));

    const profileItems = CMD_ITEMS.slice(5).map(i => ({ ...i, group: 'Profiles & Links' }));

    return [...navItems, ...FEATURED_SHORTCUTS, ...INTERACTIVE_LAB_SHORTCUTS, ...pubItems, ...repoItems, ...profileItems];
  }, [theme, repos]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) {
      return allItems.filter(i => i.group === 'Navigation & Actions' || i.group === 'Profiles & Links');
    }
    const tokens = query.split(/\s+/).filter(Boolean);
    return allItems
      .filter(i => {
        const hay = `${i.text} ${i.sub || ''} ${i.group}`.toLowerCase();
        return tokens.every(t => hay.includes(t));
      })
      .slice(0, 24);
  }, [allItems, q]);

  useEffect(() => {
    setActiveIdx(0);
  }, [q, open]);

  useEffect(() => {
    if (!open || !resultsRef.current) return;
    const el = resultsRef.current.querySelector(`[data-cmd-idx="${activeIdx}"]`);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [activeIdx, open]);

  if (!open) return null;

  const executeItem = (it) => {
    if (!it) return;
    onClose();
    if (it.id === 'toggle-theme') {
      onToggleTheme?.();
    } else if (it.paper) {
      onSelectPaper?.(it.paper);
    } else if (it.href) {
      window.open(it.href, '_blank', 'noopener,noreferrer');
    } else {
      onCmd(it.id);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIdx(prev => (prev + 1) % filtered.length);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIdx(prev => (prev - 1 + filtered.length) % filtered.length);
      return;
    }
    if (e.key === 'Enter' && filtered.length > 0) {
      e.preventDefault();
      executeItem(filtered[activeIdx] || filtered[0]);
    }
  };

  let lastGroup = null;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="cmd-box"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-search">
          <i className="fas fa-search" aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            type="text"
            placeholder="Search commands, projects, papers, repositories…"
            aria-label="Search commands, projects, papers, repositories"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          {q && (
            <button
              type="button"
              className="cmd-clear-btn"
              onClick={() => { setQ(''); inputRef.current?.focus(); }}
              aria-label="Clear query"
            >
              clear
            </button>
          )}
          <button type="button" className="cmd-esc-btn" onClick={onClose}>ESC</button>
        </div>

        <div className="cmd-results" ref={resultsRef} role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              <i className="fas fa-compass" aria-hidden="true" />
              <p>No matches for &ldquo;{q.trim()}&rdquo;</p>
              <span>Try searching for NeuralOps, GRPO, SVD, Resume, or Theme.</span>
            </div>
          ) : (
            filtered.map((it, i) => {
              const showGroup = it.group !== lastGroup;
              lastGroup = it.group;
              const isActive = i === activeIdx;
              return (
                <div key={it.id || i}>
                  {showGroup && <div className="cmd-group-label">{it.group}</div>}
                  <div
                    data-cmd-idx={i}
                    className={`cmd-item${isActive ? ' active' : ''}`}
                    role="option"
                    aria-selected={isActive}
                    tabIndex={-1}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => executeItem(it)}
                  >
                    <i className={it.icon} aria-hidden="true" />
                    <div className="cmd-item-body">
                      <span className="cmd-item-text">{it.text}</span>
                      {it.sub && <span className="cmd-item-sub">{it.sub}</span>}
                    </div>
                    <i className="fas fa-arrow-right cmd-item-arrow" aria-hidden="true" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <div className="cmd-footer-hints">
            <span><kbd>↑↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Select</span>
            <span><kbd>ESC</kbd> Close</span>
          </div>
          <span className="cmd-footer-count">
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </div>
  );
}
