// src/components/sections/NewsletterSection.jsx

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="section fade-up" style={{ paddingTop: '2rem', paddingBottom: '2.75rem' }}>
      <div className="follow-card">
        <div className="follow-card-top">
          <span className="follow-kicker">WRITING &amp; DISPATCHES</span>
          <h3 className="follow-heading">Follow the technical notes.</h3>
          <p className="follow-desc">
            Long-form write-ups on attention efficiency, post-training, and systems engineering—published alongside open code and weights.
          </p>
        </div>

        <div className="follow-actions">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <a
              href="https://github.com/tahamajs"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              GitHub (@tahamajs) <span aria-hidden="true">↗</span>
            </a>
            <a
              href="assets/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Resume (PDF) <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="follow-channels">
            <a href="https://pypi.org/user/tahamajs/" target="_blank" rel="noreferrer">PyPI</a>
            <a href="https://huggingface.co/tahamajs" target="_blank" rel="noreferrer">Hugging Face</a>
            <a href="https://linkedin.com/in/tahamajlesi" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://x.com/TahaMajlesi" target="_blank" rel="noreferrer">X / @TahaMajlesi</a>
            <a href="https://t.me/tahamajlesii" target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>
      </div>
    </section>
  );
}
