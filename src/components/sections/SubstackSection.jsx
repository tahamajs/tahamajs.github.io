// src/components/sections/SubstackSection.jsx
import { useState, useMemo } from 'react';
import SectionHead from '../ui/SectionHead.jsx';

const CATEGORIES = [
  { id: 'all',       label: 'all' },
  { id: 'attention', label: 'attention' },
  { id: 'alignment', label: 'grpo & eval' },
  { id: 'kernels',   label: 'kernels' },
];

function getArticleTag(article) {
  const txt = `${article.title || ''} ${article.desc || ''}`.toLowerCase();
  if (txt.includes('helion') || txt.includes('gpu') || txt.includes('gguf') || txt.includes('kernel')) return 'kernels';
  if (txt.includes('grpo') || txt.includes('epistemic') || txt.includes('judge') || txt.includes('reasoning')) return 'alignment';
  if (txt.includes('attention') || txt.includes('svd') || txt.includes('transformer') || txt.includes('tokenizer')) return 'attention';
  return 'essay';
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return dateStr;
  const mon = MONTHS[parseInt(m[2], 10) - 1] || m[2];
  return `${mon} ${parseInt(m[3], 10)}`;
}

export default function SubstackSection({ articles, subSearch, setSubSearch, onSelectPaper }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    return (articles || []).filter(a => {
      if (activeCategory === 'all') return true;
      return getArticleTag(a) === activeCategory;
    });
  }, [articles, activeCategory]);

  const startHere = useMemo(() => {
    const list = articles || [];
    const picks = [];
    const pickBy = (pred) => {
      const found = list.find(a => !picks.includes(a) && pred(a));
      if (found) picks.push(found);
    };
    pickBy(a => getArticleTag(a) === 'attention');
    pickBy(a => getArticleTag(a) === 'alignment');
    pickBy(a => getArticleTag(a) === 'kernels');
    for (const a of list) {
      if (picks.length >= 3) break;
      if (!picks.includes(a)) picks.push(a);
    }
    return picks.slice(0, 3);
  }, [articles]);

  const groupedByYear = useMemo(() => {
    const groups = {};
    for (const a of filtered) {
      const year = String(a.date || '').slice(0, 4) || 'Other';
      if (!groups[year]) groups[year] = [];
      groups[year].push(a);
    }
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  return (
    <section id="substack" className="section fade-up" style={{ borderTop: '1px solid var(--border)' }}>
      <SectionHead
        tag="Technical Writing"
        title="Essays &amp; Deep Dives"
        sub={`Index of ${articles.length} technical notes published at hooshaai.substack.com.`}
      />

      <div className="editorial-wrap">
        <div className="start-here-box" style={{ marginBottom: '1rem' }}>
          <span className="start-here-label">interactive 3d paper labs · hoosha.page</span>
          <ul className="start-here-list">
            <li>
              <a
                href="https://hoosha.page/blog/recursive-flow-matching-1-step-physics/"
                target="_blank"
                rel="noreferrer"
                className="start-here-link"
              >
                <span className="start-here-num">01</span>
                <span className="start-here-title">Recursive Flow Matching: 1-Step Physics Forecasting (3D Wave Lab)</span>
                <span className="start-here-tag">iclr 2027 ↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://hoosha.page/blog/pedagogical-rl-models-teach-themselves/"
                target="_blank"
                rel="noreferrer"
                className="start-here-link"
              >
                <span className="start-here-num">02</span>
                <span className="start-here-title">Pedagogical RL: Teaching Models to Teach Themselves (4 Interactive Labs)</span>
                <span className="start-here-tag">rl ↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://hoosha.page/blog/mose3-world-space-se3-at-every-pixel/"
                target="_blank"
                rel="noreferrer"
                className="start-here-link"
              >
                <span className="start-here-num">03</span>
                <span className="start-here-title">MoSE3: World-Space 3D Position &amp; Rotation at Every Pixel (3D Lab)</span>
                <span className="start-here-tag">neurips 2026 ↗</span>
              </a>
            </li>
          </ul>
        </div>

        {startHere.length > 0 && (
          <div className="start-here-box">
            <span className="start-here-label">start here</span>
            <ul className="start-here-list">
              {startHere.map((a, idx) => (
                <li key={a.link || a.title || idx}>
                  <button
                    type="button"
                    className="start-here-link"
                    onClick={() => onSelectPaper?.({
                      ...a,
                      tag: getArticleTag(a),
                      badge: 'Substack Essay',
                    })}
                  >
                    <span className="start-here-num">0{idx + 1}</span>
                    <span className="start-here-title">{a.title}</span>
                    <span className="start-here-tag">{getArticleTag(a)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Folder Tabs */}
        <div className="editorial-tabs" role="tablist" aria-label="Essay categories">
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              role="tab"
              aria-selected={activeCategory === c.id}
              className={`editorial-tab ${activeCategory === c.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(c.id)}
            >
              {c.label}
              {c.id === 'all' ? ` (${articles.length})` : ''}
            </button>
          ))}
          <a
            href="https://hooshaai.substack.com"
            target="_blank"
            rel="noreferrer"
            className="editorial-tab"
            style={{ marginLeft: 'auto' }}
          >
            substack <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: '0.62rem' }} />
          </a>
        </div>

        {/* Bordered Editorial Sheet */}
        <div className="editorial-sheet">
          <div className="editorial-search-row">
            <i className="fas fa-search" />
            <input
              type="text"
              className="editorial-search-input"
              placeholder={`filter ${filtered.length} essays...`}
              value={subSearch}
              onChange={e => setSubSearch(e.target.value)}
            />
            {subSearch && (
              <button
                type="button"
                onClick={() => setSubSearch('')}
                style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace" }}
              >
                [clear]
              </button>
            )}
          </div>

          {groupedByYear.length === 0 ? (
            <p style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem', padding: '1rem 0' }}>
              No essays match this filter.
            </p>
          ) : (
            groupedByYear.map(([year, items]) => (
              <div key={year}>
                <div className="editorial-year">{year}</div>
                <ul className="essay-list">
                  {items.map((a, i) => {
                    const tag = getArticleTag(a);
                    const href = a.link || a.url;
                    return (
                      <li key={href || i} className="essay-row">
                        <a href={href} target="_blank" rel="noreferrer" className="essay-link">
                          {a.title}
                        </a>
                        <span className="essay-tag">{tag}</span>
                        <span className="essay-dots" aria-hidden="true" />
                        <button
                          type="button"
                          className="essay-bib-btn"
                          onClick={() => onSelectPaper?.(a)}
                          title="Summary & BibTeX"
                        >
                          [bib]
                        </button>
                        <span className="essay-date">{formatShortDate(a.date)}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}

          <div className="editorial-subscribe-bar">
            <span>
              Occasional deep dives on attention surgery, GRPO, and GPU kernels — no spam.
            </span>
            <a
              href="https://hooshaai.substack.com/subscribe"
              target="_blank"
              rel="noreferrer"
              className="editorial-subscribe-link"
            >
              subscribe ↗
            </a>
          </div>

          <div className="editorial-footer">
            <a
              href="https://hooshaai.substack.com/feed"
              target="_blank"
              rel="noreferrer"
              className="editorial-rss"
            >
              [RSS]
            </a>
            <span style={{ color: 'var(--muted)' }}>
              {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
