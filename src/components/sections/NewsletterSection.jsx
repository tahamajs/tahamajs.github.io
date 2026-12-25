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
              href="https://hoosha.page/blog/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Interactive Labs on Hoosha AI <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://hooshaai.substack.com"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Read on Substack <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="follow-channels">
            <a href="https://hoosha.page/" target="_blank" rel="noreferrer">Hoosha AI</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer">GitHub</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://pypi.org/user/tahamajs/" target="_blank" rel="noreferrer">PyPI</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer">Hugging Face</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://x.com/TahaMajlesi" target="_blank" rel="noreferrer">X / @TahaMajlesi</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://t.me/tahamajlesii" target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>
      </div>
    </section>
  );
}
