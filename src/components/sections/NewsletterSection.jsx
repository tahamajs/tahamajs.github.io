// src/components/sections/NewsletterSection.jsx

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="section fade-up" style={{ paddingTop: '2rem', paddingBottom: '2.75rem' }}>
      <div className="follow-card">
        <div className="follow-card-top">
          <span className="follow-kicker">NOTES &amp; ESSAYS</span>
          <h3 className="follow-heading">Still reading? Follow the notes.</h3>
          <p className="follow-desc">
            Occasional write-ups on model efficiency, open-source code, and things I learn along the way.
          </p>
        </div>

        <div className="follow-actions">
          <a
            href="https://hooshaai.substack.com"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Read on Substack <span aria-hidden="true">&nearr;</span>
          </a>
          <div className="follow-channels">
            <a href="https://x.com/TahaMajlesi" target="_blank" rel="noreferrer">X / @TahaMajlesi</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://t.me/tahamajlesii" target="_blank" rel="noreferrer">Telegram</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer">GitHub</a>
            <span aria-hidden="true">&middot;</span>
            <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer">Hugging Face</a>
          </div>
        </div>
      </div>
    </section>
  );
}
