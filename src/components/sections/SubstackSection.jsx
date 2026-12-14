// src/components/sections/SubstackSection.jsx
import { useState } from 'react';
import SectionHead from '../ui/SectionHead.jsx';

export default function SubstackSection({ articles, subSearch, setSubSearch, onSelectPaper }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all',       label: 'All Essays' },
    { id: 'attention', label: 'Attention & Compression' },
    { id: 'alignment', label: 'GRPO & Verification' },
    { id: 'kernels',   label: 'GPU Kernels & Local AI' },
  ];

  const filteredArticles = articles.filter(a => {
    if (activeCategory === 'all') return true;
    const txt = `${a.title || ''} ${a.desc || ''}`.toLowerCase();
    if (activeCategory === 'attention') return txt.includes('attention') || txt.includes('svd') || txt.includes('transformer') || txt.includes('tokenizer');
    if (activeCategory === 'alignment') return txt.includes('grpo') || txt.includes('epistemic') || txt.includes('judge') || txt.includes('reasoning');
    if (activeCategory === 'kernels') return txt.includes('helion') || txt.includes('gpu') || txt.includes('gguf') || txt.includes('kernel');
    return true;
  });

  return (
    <section id="substack" className="section fade-up" style={{ borderTop: '1px solid var(--border)' }}>
      <SectionHead
        tag="Technical Writing"
        title="Essays &amp; Deep Dives (Substack)"
        sub={`All ${articles.length} technical notes and architectural breakdowns published at hooshaai.substack.com.`}
      />

      <div className="filter-chips" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
        {categories.map(c => (
          <button
            key={c.id}
            className={`chip ${activeCategory === c.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto 2rem' }}>
        <div className="search-wrap" style={{ margin: 0 }}>
          <i className="fas fa-search search-icon" />
          <input
            type="text"
            placeholder={`Filter ${articles.length} Substack essays...`}
            value={subSearch}
            onChange={e => setSubSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="articles-grid">
        {filteredArticles.map((a, i) => (
          <div key={a.url || i} className="article-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
              <span className="article-date">{a.date}</span>
              {(a.read || a.words) && (
                <span className="article-read-time" style={{ fontSize: '.75rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace" }}>
                  {[a.read, a.words].filter(Boolean).join(' · ')}
                </span>
              )}
            </div>

            <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '.5rem', lineHeight: '1.4' }}>{a.title}</h3>
            {a.desc && <p style={{ fontSize: '.86rem', color: 'var(--muted)', lineHeight: '1.6', flex: 1 }}>{a.desc}</p>}

            <div className="article-actions" style={{ display: 'flex', gap: '.6rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <a href={a.url || a.link} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '.38rem .78rem', fontSize: '.78rem' }}>
                Read Essay <i className="fas fa-external-link-alt" />
              </a>
              <button
                className="pub-btn"
                onClick={() => onSelectPaper?.(a)}
              >
                Summary &amp; BibTeX
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
