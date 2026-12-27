// src/components/modals/PaperReaderModal.jsx
import { useState, useEffect, useRef } from 'react';
import { renderMath } from '../../utils/katex.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatShortDate(dateStr) {
  if (!dateStr) return '2026';
  const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(dateStr);
  const mon = MONTHS[parseInt(m[2], 10) - 1] || m[2];
  return `${mon} ${parseInt(m[3], 10)}, ${m[1]}`;
}

export default function PaperReaderModal({ paper, onClose, onCopyBib, onNotify }) {
  const [tab, setTab] = useState('abstract');
  const mathRef = useRef(null);

  useEffect(() => {
    setTab('abstract');
  }, [paper]);

  useEffect(() => {
    if (!paper) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prevOverflow; };
  }, [paper]);

  useEffect(() => {
    if (!paper || !mathRef.current) return;
    const text = (paper.abstract || '') + (paper.desc || '');
    if (!/\$|\\\(|\\\[/.test(text)) return;
    renderMath(mathRef.current);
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
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal-box paper-reader-box"
        role="dialog"
        aria-modal="true"
        aria-label={paper.title}
        onClick={e => e.stopPropagation()}
      >
        <div className="paper-reader-header">
          <div className="paper-tag-badge">{paper.badge || paper.tag || 'Technical Essay'}</div>
          <h2 className="paper-title">{paper.title}</h2>
          <div className="paper-meta" style={{ fontFamily: "'JetBrains Mono', monospace", display: 'flex', flexWrap: 'wrap', gap: '.45rem', alignItems: 'center' }}>
            <span>{formatShortDate(paper.date || paper.year)}</span>
            <span style={{ color: 'var(--muted)' }}>&middot;</span>
            <span style={{ color: 'var(--ed-rose)' }}>{paper.tag || paper.badge || 'research'}</span>
            <span style={{ color: 'var(--muted)' }}>&middot;</span>
            <span>{paper.authors || 'Mohammad Taha Majlesi'}</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><i className="fas fa-times" /></button>
        </div>

        <div className="paper-reader-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'abstract'}
            className={`paper-tab ${tab === 'abstract' ? 'active' : ''}`}
            onClick={() => setTab('abstract')}
          >
            <i className="fas fa-file-alt" aria-hidden="true" /> Summary &amp; Links
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'bibtex'}
            className={`paper-tab ${tab === 'bibtex' ? 'active' : ''}`}
            onClick={() => setTab('bibtex')}
          >
            <i className="fas fa-quote-right" aria-hidden="true" /> BibTeX Citation
          </button>
        </div>

        <div className="paper-reader-body" ref={mathRef}>
          {tab === 'abstract' && (
            <div className="paper-section-content">
              <h4>Abstract</h4>
              <p className="paper-paragraph">{paper.abstract || paper.desc}</p>
              {paper.code && (
                <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginTop: '1.2rem' }}>
                  <a href={paper.code} target="_blank" rel="noreferrer" className="btn-secondary">
                    <i className="fab fa-github" aria-hidden="true" /> Repository &amp; Code
                  </a>
                </div>
              )}
            </div>
          )}

          {tab === 'bibtex' && (
            <div className="paper-section-content">
              <h4>BibTeX Citation</h4>
              <pre className="paper-bibtex-block">{bibText}</pre>
              <button type="button" className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => onCopyBib?.(bibText)}>
                <i className="fas fa-copy" aria-hidden="true" /> Copy Citation
              </button>
            </div>
          )}
        </div>

        <div className="paper-reader-footer">
          <div style={{ display: 'flex', gap: '.55rem', flexWrap: 'wrap' }}>
            <a href={paperUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <i className="fas fa-external-link-alt" aria-hidden="true" /> Read Full Document
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                navigator.clipboard?.writeText(paperUrl);
                if (onNotify) onNotify('Link copied to clipboard.');
                else onCopyBib?.(paperUrl);
              }}
              title="Copy article link"
            >
              <i className="fas fa-link" aria-hidden="true" /> Share Link
            </button>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
