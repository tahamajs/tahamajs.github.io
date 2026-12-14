// src/components/sections/PublicationsSection.jsx
import { PUBLICATIONS } from '../../data/publications.js';
import SectionHead from '../ui/SectionHead.jsx';

export default function PublicationsSection({ onCopyBib, onSelectPaper }) {
  return (
    <section id="publications" className="section fade-up">
      <SectionHead
        tag="Reports &amp; Course Research"
        title="Technical Reports &amp; Preprints"
        sub="Open-source software reports, preprint drafts, and reproducible research projects (distinct from Substack essays)."
      />
      <div className="pub-list">
        {PUBLICATIONS.map((p, i) => (
          <div key={i} className="pub-card">
            <div className="pub-badge">{p.badge} &middot; {p.year}</div>
            <h3 className="pub-title"><a href={p.link} target="_blank" rel="noreferrer">{p.title}</a></h3>
            <div className="pub-meta">{p.authors} &nbsp;&middot;&nbsp; {p.venue}</div>
            <p className="pub-abstract">{p.abstract}</p>
            <div className="pub-links">
              <button className="pub-btn" style={{ borderColor: 'rgba(255,255,255,0.22)', color: '#f4f4f5' }} onClick={() => onSelectPaper(p)}>
                <i className="fas fa-book-open" /> Abstract &amp; Cite
              </button>
              <a href={p.link} target="_blank" rel="noreferrer" className="pub-btn">
                <i className="fas fa-external-link-alt" /> Read Report
              </a>
              {p.code && (
                <a href={p.code} target="_blank" rel="noreferrer" className="pub-btn">
                  <i className="fab fa-github" /> View Code
                </a>
              )}
              <button className="pub-btn" onClick={() => onCopyBib(p.bib)}>
                <i className="fas fa-quote-right" /> Cite (BibTeX)
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
