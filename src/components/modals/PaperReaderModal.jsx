// src/components/modals/PaperReaderModal.jsx
import { useState, useEffect, useRef } from 'react';

function formatShortDate(dateStr) {
  if (!dateStr) return '2026';
  const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(dateStr);
  return `${m[1]} ${parseInt(m[2], 10)} ${parseInt(m[3], 10)}`;
}

let katexLoadPromise = null;

function loadKatex() {
  if (window.renderMathInElement) return Promise.resolve();
  if (katexLoadPromise) return katexLoadPromise;

  katexLoadPromise = new Promise((resolve) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
    document.head.appendChild(css);

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';
    script.onload = () => {
      const auto = document.createElement('script');
      auto.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js';
      auto.onload = resolve;
      auto.onerror = resolve;
      document.head.appendChild(auto);
    };
    script.onerror = resolve;
    document.head.appendChild(script);
  });

  return katexLoadPromise;
}

export default function PaperReaderModal({ paper, onClose, onCopyBib }) {
  const [tab, setTab] = useState('abstract');
  const mathRef = useRef(null);

  useEffect(() => {
    setTab('abstract');
  }, [paper]);

  useEffect(() => {
    if (!paper || !mathRef.current) return;
    const text = (paper.abstract || '') + (paper.desc || '');
    if (!/\$|\\\(|\\\[/.test(text)) return;

    let cancelled = false;
    loadKatex().then(() => {
      if (!cancelled && window.renderMathInElement && mathRef.current) {
        window.renderMathInElement(mathRef.current, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false },
          ],
        });
      }
    });
    return () => { cancelled = true; };
  }, [paper, tab]);

  if (!paper) return null;

  const paperUrl = paper.link || paper.url || 'https://hooshaai.substack.com';
  const bibText = paper.bib || `@article{majlesi${paper.year || '2026'},
  title   = {${paper.title}},
  author  = {Majlesi, Mohammad Taha},
  year    = {${paper.year || (paper.date ? paper.date.slice(0, 4) : '2026')}},
  url     = {${paperUrl}}
}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box paper-reader-box" onClick={e => e.stopPropagation()}>
        <div className="paper-reader-header">
          <div className="paper-tag-badge">{paper.badge || paper.tag || 'Technical Essay'}</div>
          <h2 className="paper-title">{paper.title}</h2>
          <div className="paper-meta" style={{ fontFamily: "'JetBrains Mono', monospace", display: 'flex', flexWrap: 'wrap', gap: '.45rem', alignItems: 'center' }}>
            <span>{formatShortDate(paper.date || paper.year)}</span>
            <span style={{ color: 'var(--ed-olive)' }}>&amp;&amp;</span>
            <span style={{ color: 'var(--ed-rose)' }}>{paper.tag || paper.badge || 'research'}</span>
            <span style={{ color: 'var(--ed-olive)' }}>&amp;&amp;</span>
            <span>{paper.authors || 'Mohammad Taha Majlesi'}</span>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close"><i className="fas fa-times" /></button>
        </div>

        <div className="paper-reader-tabs">
          <button className={`paper-tab ${tab === 'abstract' ? 'active' : ''}`} onClick={() => setTab('abstract')}>
            <i className="fas fa-file-alt" /> Summary &amp; Links
          </button>
          <button className={`paper-tab ${tab === 'bibtex' ? 'active' : ''}`} onClick={() => setTab('bibtex')}>
            <i className="fas fa-quote-right" /> BibTeX Citation
          </button>
        </div>

        <div className="paper-reader-body" ref={mathRef}>
          {tab === 'abstract' && (
            <div className="paper-section-content">
              <h4>Abstract</h4>
              <p className="paper-paragraph">{paper.abstract || paper.desc}</p>
              <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginTop: '1.2rem' }}>
                {paper.code && (
                  <a href={paper.code} target="_blank" rel="noreferrer" className="btn-secondary">
                    <i className="fab fa-github" /> Repository &amp; Code
                  </a>
                )}
                <a href="https://tahamajlesi.me/ai-policy/" target="_blank" rel="noreferrer" className="btn-secondary">
                  <i className="fas fa-shield-alt" /> AI Transparency Policy
                </a>
              </div>
            </div>
          )}

          {tab === 'bibtex' && (
            <div className="paper-section-content">
              <h4>BibTeX Citation</h4>
              <pre className="paper-bibtex-block">{bibText}</pre>
              <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => onCopyBib?.(bibText)}>
                <i className="fas fa-copy" /> Copy Citation
              </button>
            </div>
          )}
        </div>

        <div className="paper-reader-footer">
          <a href={paperUrl} target="_blank" rel="noreferrer" className="btn-primary">
            <i className="fas fa-external-link-alt" /> Read Full Document
          </a>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
