// src/components/sections/NewsletterSection.jsx

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="section fade-up" style={{ paddingTop: '2rem', paddingBottom: '2.5rem' }}>
      <div className="editorial-follow">
        <p className="editorial-follow-desc">
          If you enjoy quiet notes on code, models, or a few frames from Tehran, you can find me here.
        </p>

        <div className="editorial-follow-links">
          <a href="https://hooshaai.substack.com" target="_blank" rel="noreferrer">substack</a>
          <span aria-hidden="true">&middot;</span>
          <a href="https://t.me/tahamajlesii" target="_blank" rel="noreferrer">telegram</a>
          <span aria-hidden="true">&middot;</span>
          <a href="https://x.com/TahaMajlesi" target="_blank" rel="noreferrer">x</a>
          <span aria-hidden="true">&middot;</span>
          <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer">github</a>
          <span aria-hidden="true">&middot;</span>
          <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer">huggingface</a>
        </div>
      </div>
    </section>
  );
}
