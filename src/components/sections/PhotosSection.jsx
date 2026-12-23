// src/components/sections/PhotosSection.jsx
import { useState, useEffect, useCallback } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const PHOTOS = [
  {
    id: 'portrait',
    src: 'assets/photos/photo_portrait.webp?v=144',
    file: 'photo_portrait.webp',
    title: 'Studio Portrait',
    category: 'studio',
    tag: 'studio',
    location: 'Tehran, Iran',
    specs: '800 × 800 · profile',
    desc: 'Primary profile portrait — Computer Engineering at University of Tehran & Co-Founder at Hoosha AI.',
  },
  {
    id: 'photo_8008',
    src: 'assets/photos/photo_8008.webp?v=144',
    file: 'photo_8008.webp',
    title: 'Study Portrait I',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '800 × 1200 · natural light',
    desc: 'Indoor portrait beside the bookshelf in soft daylight.',
  },
  {
    id: 'photo_8006',
    src: 'assets/photos/photo_8006.webp?v=144',
    file: 'photo_8006.webp',
    title: 'Study Portrait II',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '800 × 1200 · neutral',
    desc: 'Direct indoor headshot taken alongside the bookshelf.',
  },
  {
    id: 'photo_7980',
    src: 'assets/photos/photo_7980.webp?v=144',
    file: 'photo_7980.webp',
    title: 'Daylight Close-Up',
    category: 'indoor',
    tag: 'indoor',
    location: 'Tehran, Iran',
    specs: '800 × 1200 · close-up',
    desc: 'Warm close-up portrait in soft ambient light.',
  },
  {
    id: 'photo_0080',
    src: 'assets/photos/photo_0080.webp?v=144',
    file: 'photo_0080.webp',
    title: 'Stone Wall I',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '900 × 1200 · overcast',
    desc: 'Outdoor portrait against a marble stone facade in even overcast light.',
  },
  {
    id: 'photo_0088',
    src: 'assets/photos/photo_0088.webp?v=144',
    file: 'photo_0088.webp',
    title: 'Stone Wall II',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '900 × 1200 · direct sun',
    desc: 'Outdoor portrait in direct afternoon sunlight.',
  },
  {
    id: 'photo_0106',
    src: 'assets/photos/photo_0106.webp?v=144',
    file: 'photo_0106.webp',
    title: 'Stone Wall III',
    category: 'outdoor',
    tag: 'outdoor',
    location: 'Tehran, Iran',
    specs: '900 × 1200 · high contrast',
    desc: 'High-contrast sunlit portrait outdoors.',
  },
];

const CATEGORIES = [
  { id: 'all',     label: 'all' },
  { id: 'studio',  label: 'studio' },
  { id: 'indoor',  label: 'indoor' },
  { id: 'outdoor', label: 'outdoor' },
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
        sub="Clean portrait archive — rotated upright, color-balanced, and optimized in WebP."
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
                  <span style={{ color: 'var(--ed-olive)' }}>&amp;&amp;</span>
                  <span style={{ color: 'var(--muted)' }}>{currentPhoto.location}</span>
                  <span style={{ color: 'var(--ed-olive)' }}>&amp;&amp;</span>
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
