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
              width="112"
              height="112"
              decoding="async"
            />
          </div>

          <p className="hero-kicker">
            University of Tehran · Sharif University TA · Tehran
          </p>

          <h1 className="hero-title">
            Mohammad Taha Majlesi
            <br />
            <span className="gradient-text">AI Systems Engineer &amp; Researcher</span>
          </h1>

          <p className="hero-subtitle">
            Distributed GPU training, generative modeling (Flow Matching &amp; Diffusion), LLM alignment (GRPO),
            and sub-quadratic attention architectures.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onOpenProjects}>
              <i className="fas fa-cubes" /> Projects
            </button>
            <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fas fa-file-pdf" /> Resume
            </a>
            <a href="ai-policy/" className="btn-secondary">
              <i className="fas fa-shield-alt" /> AI Policy
            </a>
            <button className="btn-secondary" onClick={onHire}>
              <i className="fas fa-envelope" /> Contact
            </button>
          </div>

          <div className="social-row">
            {[
              ['fab fa-github', 'https://github.com/tahamajs', 'GitHub'],
              ['fas fa-robot', 'https://huggingface.co/tahamajs', 'HuggingFace'],
              ['fab fa-linkedin-in', 'https://linkedin.com/in/tahamajlesi', 'LinkedIn'],
              ['fas fa-newspaper', 'https://hooshaai.substack.com', 'Substack'],
              ['fab fa-telegram', 'https://t.me/tahamajlesii', 'Telegram'],
              ['fas fa-envelope', 'mailto:tahamajlesi@ut.ac.ir', 'Email'],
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
          <div key={s.label} className="stat-cell">
            <span className="stat-num">{s.num}</span>
            <span className="stat-lbl">{s.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
