// src/components/sections/PhotosSection.jsx
import { useState, useEffect, useCallback } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const PHOTOS = [
  {
    id: '01-hero-smart-casual',
    src: 'assets/photos/01-hero-smart-casual.webp?v=158',
    file: '01-hero-smart-casual.webp',
    title: 'Smart Casual Portrait',
    category: 'studio',
    tag: 'portrait',
    location: 'Tehran, Iran',
    specs: '800 × 800 · 1:1',
    desc: 'Primary profile portrait — Computer Engineering student at University of Tehran.',
  },
  {
    id: '02-academic-bookshelf',
    src: 'assets/photos/02-academic-bookshelf.webp?v=158',
    file: '02-academic-bookshelf.webp',
    title: 'Bookshelf Study',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Quiet portrait beside the bookshelf in natural daylight.',
  },
  {
    id: '03-clean-composed',
    src: 'assets/photos/03-clean-composed.webp?v=158',
    file: '03-clean-composed.webp',
    title: 'Composed Study',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Clean, composed portrait with balanced natural lighting.',
  },
  {
    id: '04-editorial-horizon',
    src: 'assets/photos/04-editorial-horizon.webp?v=158',
    file: '04-editorial-horizon.webp',
    title: 'Editorial Horizon',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Side-lit profile portrait looking past the frame.',
  },
  {
    id: '05-warm-smile-window',
    src: 'assets/photos/05-warm-smile-window.webp?v=158',
    file: '05-warm-smile-window.webp',
    title: 'Warm Smile by the Window',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Close-up portrait bathed in soft window light.',
  },
  {
    id: '06-daylight-confident',
    src: 'assets/photos/06-daylight-confident.webp?v=158',
    file: '06-daylight-confident.webp',
    title: 'Daylight Portrait',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Crisp outdoor portrait in even daylight.',
  },
  {
    id: '07-glasses-natural',
    src: 'assets/photos/07-glasses-natural.webp?v=158',
    file: '07-glasses-natural.webp',
    title: 'Glasses Portrait',
    category: 'studio',
    tag: 'portrait',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Natural portrait with glasses against clean marble stone.',
  },
  {
    id: '08-candid-laugh',
    src: 'assets/photos/08-candid-laugh.webp?v=158',
    file: '08-candid-laugh.webp',
    title: 'Candid Moment',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Candid natural laugh captured in warm indoor lighting.',
  },
  {
    id: '09-wide-arms-crossed',
    src: 'assets/photos/09-wide-arms-crossed.webp?v=158',
    file: '09-wide-arms-crossed.webp',
    title: 'Wide Frame Portrait',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Relaxed wider portrait with arms crossed in soft daylight.',
  },
  {
    id: '10-casual-smile',
    src: 'assets/photos/10-casual-smile.webp?v=158',
    file: '10-casual-smile.webp',
    title: 'Casual Smile',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Warm, relaxed outdoor smile.',
  },
];

const CATEGORIES = [
  { id: 'all',       label: 'all' },
  { id: 'studio',    label: 'studio' },
  { id: 'indoor',    label: 'indoor' },
  { id: 'editorial', label: 'editorial' },
  { id: 'outdoor',   label: 'outdoor' },
];

export default function PhotosSection() {
  const [activeCat, setActiveCat] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filtered = activeCat === 'all' ? PHOTOS : PHOTOS.filter(p => p.category === activeCat);
  const currentPhoto = selectedIndex !== null ? filtered[selectedIndex] : null;

  const handleNext = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIndex(prev => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  const handlePrev = useCallback((e) => {
    e?.stopPropagation();
    setSelectedIndex(prev => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <section id="photos" className="section fade-up">
      <SectionHead
        tag="Contact Sheet"
        title="Portraits &amp; Photo Album"
        sub="Curated portrait archive — upright, 4:5 framed, and optimized in WebP."
      />

      <div className="editorial-wrap album-wrap">
        <div className="editorial-tabs" role="tablist" aria-label="Photo categories">
          {CATEGORIES.map(c => {
            const count = c.id === 'all' ? PHOTOS.length : PHOTOS.filter(p => p.category === c.id).length;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={activeCat === c.id}
                className={`editorial-tab ${activeCat === c.id ? 'active' : ''}`}
                onClick={() => { setActiveCat(c.id); setSelectedIndex(null); }}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="editorial-sheet album-sheet">
          <div className="photo-gallery-grid">
            {filtered.map((p, index) => (
              <button
                key={p.id}
                type="button"
                className="photo-card"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${p.title}`}
              >
                <div className="photo-img-wrap">
                  <img
                    src={p.src}
                    alt={p.title}
                    className="photo-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="photo-caption">
                  <span className="photo-card-title">{p.title}</span>
                  <span className="photo-caption-meta">
                    <span className="essay-tag">{p.tag}</span>
                    <span className="photo-index">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="editorial-footer">
            <span style={{ color: 'var(--muted)' }}>press ← / → in lightbox</span>
            <span style={{ color: 'var(--muted)' }}>
              {filtered.length} {filtered.length === 1 ? 'plate' : 'plates'}
            </span>
          </div>
        </div>
      </div>

      {currentPhoto && (
        <Modal open={!!currentPhoto} onClose={() => setSelectedIndex(null)}>
          <div className="photo-lightbox-content">
            <div className="lightbox-img-wrap">
              <img src={currentPhoto.src} alt={currentPhoto.title} className="lightbox-img" />
              {filtered.length > 1 && (
                <>
                  <button type="button" className="lightbox-nav-btn prev" onClick={handlePrev} aria-label="Previous Photo">
                    <i className="fas fa-chevron-left" />
                  </button>
                  <button type="button" className="lightbox-nav-btn next" onClick={handleNext} aria-label="Next Photo">
                    <i className="fas fa-chevron-right" />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-details">
              <div className="lightbox-meta" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <div style={{ display: 'flex', gap: '.45rem', alignItems: 'center', flexWrap: 'wrap', fontSize: '.74rem' }}>
                  <span style={{ color: 'var(--ed-rose)' }}>{currentPhoto.tag}</span>
                  <span style={{ color: 'var(--muted)' }}>&middot;</span>
                  <span style={{ color: 'var(--muted)' }}>{currentPhoto.location}</span>
                  <span style={{ color: 'var(--muted)' }}>&middot;</span>
                  <span style={{ color: 'var(--muted)' }}>{currentPhoto.specs}</span>
                </div>
                <span className="lightbox-counter">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </span>
              </div>
              <h2 className="lightbox-title">{currentPhoto.title}</h2>
              <p className="lightbox-desc">{currentPhoto.desc}</p>
              <div className="lightbox-actions">
                <a href={currentPhoto.src} download={currentPhoto.file} className="btn-secondary" style={{ fontSize: '.8rem', padding: '.4rem 1rem' }}>
                  <i className="fas fa-download" /> Download WebP
                </a>
                <button type="button" className="btn-primary" onClick={() => setSelectedIndex(null)} style={{ fontSize: '.8rem', padding: '.4rem 1.25rem' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
