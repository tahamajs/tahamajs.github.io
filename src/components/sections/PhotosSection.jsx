// src/components/sections/PhotosSection.jsx
import { useState, useEffect, useCallback } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const PHOTOS = [
  {
    id: '01-hero-stylish-warm',
    src: 'assets/photos/01-hero-stylish-warm.webp?v=148',
    file: '01-hero-stylish-warm.webp',
    title: 'Hero Portrait',
    category: 'studio',
    tag: 'studio',
    location: 'Tehran, Iran',
    specs: '800 × 800 · 1:1',
    desc: 'Primary editorial profile portrait — Computer Engineering at University of Tehran & Co-Founder at Hoosha AI.',
  },
  {
    id: '02-warm-smile-window',
    src: 'assets/photos/02-warm-smile-window.webp?v=148',
    file: '02-warm-smile-window.webp',
    title: 'Warm Smile by the Window',
    category: 'window',
    tag: 'window',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Close-up portrait bathed in natural window light with softened background.',
  },
  {
    id: '03-friendly-smile-direct',
    src: 'assets/photos/03-friendly-smile-direct.webp?v=148',
    file: '03-friendly-smile-direct.webp',
    title: 'Direct Portrait',
    category: 'window',
    tag: 'window',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Direct, approachable portrait with balanced highlights and soft ambient falloff.',
  },
  {
    id: '04-candid-warm-laugh',
    src: 'assets/photos/04-candid-warm-laugh.webp?v=148',
    file: '04-candid-warm-laugh.webp',
    title: 'Candid Moment',
    category: 'window',
    tag: 'window',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Candid natural laugh captured in warm golden indoor lighting.',
  },
  {
    id: '05-editorial-horizon',
    src: 'assets/photos/05-editorial-horizon.webp?v=148',
    file: '05-editorial-horizon.webp',
    title: 'Editorial Horizon',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Side-lit editorial portrait looking past the frame with subtle vignette.',
  },
  {
    id: '05-editorial-horizon-bw',
    src: 'assets/photos/05-editorial-horizon-bw.webp?v=148',
    file: '05-editorial-horizon-bw.webp',
    title: 'Editorial Horizon (B&W)',
    category: 'editorial',
    tag: 'monochrome',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Monochrome silver-gelatin edition of the horizon study with fine film grain.',
  },
  {
    id: '06-clean-composed',
    src: 'assets/photos/06-clean-composed.webp?v=148',
    file: '06-clean-composed.webp',
    title: 'Composed Study',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Clean, composed portrait study with warm skin tones and muted backdrop.',
  },
  {
    id: '07-relaxed-portrait',
    src: 'assets/photos/07-relaxed-portrait.webp?v=148',
    file: '07-relaxed-portrait.webp',
    title: 'Relaxed Portrait',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Relaxed portrait session with gentle contrast lift and soft background blur.',
  },
  {
    id: '08-minimal-side-gaze',
    src: 'assets/photos/08-minimal-side-gaze.webp?v=148',
    file: '08-minimal-side-gaze.webp',
    title: 'Minimal Side Gaze',
    category: 'editorial',
    tag: 'editorial',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Minimalist three-quarter portrait with opened shadows and restrained backdrop.',
  },
  {
    id: '09-daylight-confident',
    src: 'assets/photos/09-daylight-confident.webp?v=148',
    file: '09-daylight-confident.webp',
    title: 'Daylight Portrait',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Crisp outdoor daylight portrait with desaturated, softened stone backdrop.',
  },
  {
    id: '10-smart-glasses',
    src: 'assets/photos/10-smart-glasses.webp?v=148',
    file: '10-smart-glasses.webp',
    title: 'Glasses Portrait',
    category: 'studio',
    tag: 'studio',
    location: 'Tehran, Iran',
    specs: '960 × 1200 · 4:5',
    desc: 'Portrait with glasses — softened stone wall and controlled lens highlights.',
  },
];

const CATEGORIES = [
  { id: 'all',       label: 'all' },
  { id: 'studio',    label: 'studio' },
  { id: 'window',    label: 'window' },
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
        sub="Curated 4:5 portrait archive — individually graded with subtle analog grain in WebP."
      />

      <div className="editorial-wrap album-wrap">
        {/* Folder Tabs */}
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

        {/* Bordered Editorial Sheet */}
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
            <span style={{ color: 'var(--muted)' }}>
              press ← / → in lightbox
            </span>
            <span style={{ color: 'var(--muted)' }}>
              {filtered.length} {filtered.length === 1 ? 'plate' : 'plates'}
            </span>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox */}
      {currentPhoto && (
        <Modal open={!!currentPhoto} onClose={() => setSelectedIndex(null)}>
          <div className="photo-lightbox-content">
            <div className="lightbox-img-wrap">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="lightbox-img"
              />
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
