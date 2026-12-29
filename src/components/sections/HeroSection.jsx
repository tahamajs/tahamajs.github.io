// src/components/sections/HeroSection.jsx

const PRESENCE_LINKS = [
  { icon: 'fab fa-github',         href: 'https://github.com/tahamajs',          label: 'GitHub' },
  { icon: 'fas fa-cube',           href: 'https://pypi.org/user/tahamajs/',      label: 'PyPI' },
  { icon: 'fas fa-robot',          href: 'https://huggingface.co/tahamajs',      label: 'Hugging Face' },
  { icon: 'fab fa-x-twitter',      href: 'https://x.com/TahaMajlesi',            label: 'X' },
  { icon: 'fab fa-telegram-plane', href: 'https://t.me/tahamajlesii',            label: 'Telegram' },
  { icon: 'fab fa-linkedin-in',    href: 'https://linkedin.com/in/tahamajlesi',  label: 'LinkedIn' },
];

const HERO_METRICS = [
  { num: '45',     label: 'Public Repos',   href: 'https://github.com/tahamajs?tab=repositories' },
  { num: 'v2.1.0', label: 'NeuralOps PyPI', href: 'https://pypi.org/project/neuralops/' },
  { num: '5',      label: 'UT TA Courses',  href: 'https://ap-ece-ut.github.io/ta' },
  { num: '18.0',   label: 'GPA / 20 · UT',  href: 'assets/resume.pdf' },
];

export default function HeroSection({ onHire, onOpenProjects }) {
  return (
    <section id="about" className="hero hero-editorial">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-inner fade-up">
        <div className="hero-status-pill">
          <span className="hero-status-dot" aria-hidden="true" />
          <span>Tehran, IR</span>
          <span className="byline-sep" aria-hidden="true">&middot;</span>
          <span>Open to ML Systems &amp; Research Engineering</span>
        </div>

        <div className="hero-masthead">
          <div className="avatar-wrap">
            <picture>
              <source srcSet="assets/avatar.webp?v=145" type="image/webp" />
              <img
                src="assets/avatar.jpg?v=142"
                alt="Mohammad Taha Majlesi"
                className="avatar-img"
                width="104"
                height="104"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
          <div className="hero-identity">
            <h1 className="hero-title">Mohammad Taha Majlesi</h1>
            <p className="hero-byline">
              <span>B.Sc. Computer Engineering</span>
              <span className="byline-sep" aria-hidden="true">&middot;</span>
              <span>University of Tehran</span>
            </p>
          </div>
        </div>

        <p className="hero-lead">
          I build efficient machine learning systems, <em>attention-compression tooling</em>, and <em>reproducible open-source research</em>.
        </p>

        <p className="hero-subtitle">
          Focused on subquadratic attention, rank-adaptive SVD compression, post-training (GRPO), and low-level GPU kernels in CUDA &amp; Triton.
        </p>

        <div className="hero-actions">
          <button className="btn-primary btn-arrow" onClick={onOpenProjects}>
            <span>Selected Work</span>
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </button>
          <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
            <i className="fas fa-file-pdf" aria-hidden="true" />
            <span>Resume (PDF)</span>
          </a>
          <button className="btn-secondary" onClick={onHire}>
            <i className="fas fa-envelope" aria-hidden="true" />
            <span>Get in touch</span>
          </button>
        </div>

        <div className="hero-metrics" aria-label="Snapshot">
          {HERO_METRICS.map(({ num, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="hero-metric"
            >
              <span className="hero-metric-num">{num}</span>
              <span className="hero-metric-lbl">{label}</span>
            </a>
          ))}
        </div>

        <div className="hero-presence" aria-label="Public profiles">
          {PRESENCE_LINKS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="presence-link"
            >
              <i className={icon} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
