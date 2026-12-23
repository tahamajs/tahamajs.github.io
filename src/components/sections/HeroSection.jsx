// src/components/sections/HeroSection.jsx

export default function HeroSection({ onHire, onOpenProjects }) {
  return (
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

        <h1 className="hero-title">Mohammad Taha Majlesi</h1>

        <p className="hero-subtitle">
          Computer engineering student in Tehran focused on machine learning systems, model
          efficiency, and clean software. Open to ML systems, research engineering, or backend roles
          where careful work matters.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={onOpenProjects}>
            Projects
          </button>
          <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
            Resume (PDF)
          </a>
          <button className="btn-secondary" onClick={onHire}>
            Get in touch
          </button>
        </div>

        <div className="social-row">
          {[
            ['fab fa-github',    'https://github.com/tahamajs',          'GitHub'],
            ['fas fa-robot',     'https://huggingface.co/Hooshaai',      'Hugging Face'],
            ['fas fa-newspaper', 'https://hooshaai.substack.com',        'Substack'],
            ['fab fa-linkedin-in','https://linkedin.com/in/tahamajlesi', 'LinkedIn'],
            ['fab fa-x-twitter', 'https://x.com/TahaMajlesi',            'X'],
            ['fab fa-telegram-plane','https://t.me/tahamajlesii',        'Telegram'],
            ['fas fa-envelope',  'mailto:tahamajlesi@ut.ac.ir',          'Email'],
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
  );
}
