// src/components/sections/PhotosSection.jsx
import { useState, useEffect, useCallback } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const PHOTOS = [
  {
    id: '01-hero-smart-casual',
    src: 'assets/photos/01-hero-smart-casual.webp?v=158',
    file: '01-hero-smart-casual.webp',
    title: 'Bio / Profile',
    category: 'bio',
    tag: 'bio',
    location: 'Tehran, 2026',
    specs: '800 × 800 · 1:1',
  },
  {
    id: '02-academic-bookshelf',
    src: 'assets/photos/02-academic-bookshelf.webp?v=158',
    file: '02-academic-bookshelf.webp',
    title: 'Indoor, bookshelf',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '07-glasses-natural',
    src: 'assets/photos/07-glasses-natural.webp?v=158',
    file: '07-glasses-natural.webp',
    title: 'Bio / Glasses',
    category: 'bio',
    tag: 'bio',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '06-daylight-confident',
    src: 'assets/photos/06-daylight-confident.webp?v=158',
    file: '06-daylight-confident.webp',
    title: 'Daylight',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '04-editorial-horizon',
    src: 'assets/photos/04-editorial-horizon.webp?v=158',
    file: '04-editorial-horizon.webp',
    title: 'Side light',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '05-warm-smile-window',
    src: 'assets/photos/05-warm-smile-window.webp?v=158',
    file: '05-warm-smile-window.webp',
    title: 'Window light',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '08-candid-laugh',
    src: 'assets/photos/08-candid-laugh.webp?v=158',
    file: '08-candid-laugh.webp',
    title: 'Candid',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '09-wide-arms-crossed',
    src: 'assets/photos/09-wide-arms-crossed.webp?v=158',
    file: '09-wide-arms-crossed.webp',
    title: 'Wide frame',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
  {
    id: '10-casual-smile',
    src: 'assets/photos/10-casual-smile.webp?v=158',
    file: '10-casual-smile.webp',
    title: 'Outdoor, casual',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, 2026',
    specs: '960 × 1200 · 4:5',
  },
];

const CATEGORIES = [
  { id: 'all',     label: 'all' },
  { id: 'bio',     label: 'bio' },
  { id: 'indoor',  label: 'indoor' },
  { id: 'outdoor', label: 'outdoor' },
];

const INITIAL_LIMIT = 6;

export default function PhotosSection() {
  const [activeCat, setActiveCat] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filtered = activeCat === 'all' ? PHOTOS : PHOTOS.filter(p => p.category === activeCat);
  const visible = activeCat === 'all' && !showAll ? filtered.slice(0, INITIAL_LIMIT) : filtered;
  const hiddenCount = filtered.length - visible.length;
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
        tag="Photos"
        title="Photos"
        sub="A few recent photos — feel free to use any of these for talk bios, articles, or introductions."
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
            {visible.map((p, index) => (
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
                    loading={index < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
                <div className="photo-caption">
                  <span className="photo-card-title">{p.title}</span>
                  <span className="photo-caption-meta">
                    <span className="photo-index">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="editorial-footer">
            {activeCat === 'all' && filtered.length > INITIAL_LIMIT ? (
              <button
                type="button"
                className="contact-inline-btn accent"
                onClick={() => setShowAll(prev => !prev)}
              >
                {showAll ? '[show less]' : `[show ${hiddenCount} more]`}
              </button>
            ) : (
              <span style={{ color: 'var(--muted)' }}>← / → in lightbox</span>
            )}
            <span style={{ color: 'var(--muted)' }}>
              {visible.length} / {filtered.length}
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
