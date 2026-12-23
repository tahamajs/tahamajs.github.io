// src/components/sections/HeroSection.jsx
import { STATS } from '../../data/constants.js';

export default function HeroSection({ onHire, onOpenProjects }) {
  return (
    <>
      <section id="about" className="hero">
        <div className="hero-inner fade-up">
          <div className="avatar-wrap">
            <picture>
              <source srcSet="assets/avatar.webp?v=145" type="image/webp" />
              <img
                src="assets/avatar.jpg?v=142"
                alt="Mohammad Taha Majlesi"
                className="avatar-img"
                width="96"
                height="96"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>

          <div className="hero-status-pill">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>Building NeuralOps &amp; Open-Weight Research &middot; Open to Collaborations</span>
          </div>

          <h1 className="hero-title">Mohammad Taha Majlesi</h1>

          <p style={{ color: '#e4e4e7', fontSize: '.92rem', fontWeight: 500, marginBottom: '.55rem', letterSpacing: '-0.01em' }}>
            Computer Engineering @ University of Tehran &middot; Co-Founder @ Hoosha AI
          </p>

          <p className="hero-subtitle">
            Machine learning systems, foundation model compression (attention surgery, SVD linear attention,
            state-space models), LLM alignment, and custom CUDA/Triton kernels.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onOpenProjects}>
              <i className="fas fa-cubes" /> Projects
            </button>
            <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fas fa-file-pdf" /> CV (PDF)
            </a>
            <button className="btn-secondary" onClick={onHire}>
              <i className="fas fa-envelope" /> Contact
            </button>
          </div>

          <div className="social-row">
            {[
              ['fab fa-github',    'https://github.com/tahamajs',          'GitHub (@tahamajs)'],
              ['fas fa-robot',     'https://huggingface.co/Hooshaai',      'Hugging Face (@Hooshaai)'],
              ['fas fa-newspaper', 'https://hooshaai.substack.com',        'Substack'],
              ['fab fa-linkedin-in','https://linkedin.com/in/tahamajlesi', 'LinkedIn'],
              ['fab fa-x-twitter', 'https://x.com/TahaMajlesi',            'X (@TahaMajlesi)'],
              ['fab fa-telegram-plane','https://t.me/tahamajlesii',        'Telegram (@tahamajlesii)'],
              ['fas fa-envelope',  'mailto:tahamajlesi@ut.ac.ir',          'Email (tahamajlesi@ut.ac.ir)'],
            ].map(([ic, href, lbl]) => (
              <a
                key={lbl}
                href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noreferrer"
                className="social-btn"
                aria-label={lbl}
                title={lbl}
              >
                <i className={ic} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="stats-bar">
        {STATS.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="stat-cell">
            <span className="stat-num">{s.num}</span>
            <span className="stat-lbl">{s.label}</span>
          </a>
        ))}
      </div>
    </>
  );
}
