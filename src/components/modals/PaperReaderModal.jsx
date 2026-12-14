// src/components/modals/PaperReaderModal.jsx
import { useState, useEffect, useRef } from 'react';

export default function PaperReaderModal({ paper, onClose, onCopyBib }) {
  const [tab, setTab] = useState('abstract');
  const mathRef = useRef(null);

  useEffect(() => {
    setTab('abstract');
  }, [paper]);

  useEffect(() => {
    if (paper && window.renderMathInElement && mathRef.current) {
      window.renderMathInElement(mathRef.current, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
      });
    }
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
          <div className="paper-tag-badge">{paper.badge || paper.tag || 'Research Paper'}</div>
          <h2 className="paper-title">{paper.title}</h2>
          <div className="paper-meta">
            <span><i className="fas fa-user-edit" /> {paper.authors || 'Mohammad Taha Majlesi'}</span>
            <span><i className="fas fa-calendar-alt" /> {paper.date || paper.year || '2026'}</span>
            <span><i className="fas fa-book" /> {paper.venue || 'Hoosha AI Technical Series'}</span>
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
