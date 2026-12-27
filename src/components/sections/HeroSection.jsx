// src/components/sections/HeroSection.jsx

const PRESENCE_LINKS = [
  { icon: 'fas fa-flask',          href: 'https://hoosha.page/',                 label: 'Hoosha AI' },
  { icon: 'fab fa-github',         href: 'https://github.com/tahamajs',          label: 'GitHub' },
  { icon: 'fas fa-cube',           href: 'https://pypi.org/user/tahamajs/',      label: 'PyPI' },
  { icon: 'fas fa-robot',          href: 'https://huggingface.co/Hooshaai',      label: 'Hugging Face' },
  { icon: 'fas fa-newspaper',      href: 'https://hooshaai.substack.com',        label: 'Substack' },
  { icon: 'fab fa-x-twitter',      href: 'https://x.com/TahaMajlesi',            label: 'X' },
  { icon: 'fab fa-telegram-plane', href: 'https://t.me/tahamajlesii',            label: 'Telegram' },
  { icon: 'fab fa-linkedin-in',    href: 'https://linkedin.com/in/tahamajlesi',  label: 'LinkedIn' },
];

export default function HeroSection({ onHire, onOpenProjects, onOpenPapers }) {
  return (
    <section id="about" className="hero hero-editorial">
      <div className="hero-inner fade-up">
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
              <span>Computer Engineering</span>
              <span className="byline-sep" aria-hidden="true">&middot;</span>
              <span>University of Tehran</span>
              <span className="byline-sep" aria-hidden="true">&middot;</span>
              <span className="hero-byline-group">
                Founder,{' '}
                <a
                  href="https://hoosha.page/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Hoosha AI &#8599;
                </a>
              </span>
            </p>
          </div>
        </div>

        <p className="hero-lead">
          I build efficient machine learning systems, attention-compression tooling, and reproducible open-source research.
        </p>

        <p className="hero-subtitle">
          Focused on subquadratic attention, model compression, post-training (GRPO), and low-level GPU systems. Open to ML systems and research engineering roles.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={onOpenProjects}>
            Selected Work
          </button>
          <button className="btn-secondary" onClick={onOpenPapers}>
            Writing
          </button>
          <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
            Resume (PDF)
          </a>
          <button className="btn-secondary" onClick={onHire}>
            Get in touch
          </button>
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
