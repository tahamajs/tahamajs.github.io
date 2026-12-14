// src/components/sections/HeroSection.jsx
import { STATS } from '../../data/constants.js';

export default function HeroSection({ onHire, onOpenProjects }) {
  return (
    <>
      <section id="about" className="hero">
        <div className="hero-inner fade-up">
          <div className="avatar-wrap">
            <img
              src="assets/avatar.jpg"
              alt="Mohammad Taha Majlesi"
              className="avatar-img"
              width="96"
              height="96"
              decoding="async"
            />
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
              <i className="fas fa-cubes" /> Selected Projects
            </button>
            <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fas fa-file-pdf" /> CV (PDF)
            </a>
            <a href="ai-policy/" className="btn-secondary">
              <i className="fas fa-shield-alt" /> AI Policy (TM-AIP v1.1)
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
