// src/components/sections/NewsletterSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="section fade-up" style={{ borderTop: '1px solid var(--border)' }}>
      <SectionHead
        tag="Community &amp; Releases"
        title="Follow the Research &amp; Open Releases"
        sub="Get notified when new open-weight checkpoints, attention-surgery benchmarks, and CUDA/Triton deep dives drop — no noise, just reproducible engineering."
      />

      <div className="community-card">
        <div className="community-perks">
          <span><i className="fas fa-cube" /> Open-weight HF checkpoints</span>
          <span><i className="fas fa-code" /> Reproducible PyTorch &amp; CUDA notebooks</span>
          <span><i className="fas fa-comments" /> Direct technical discussions</span>
        </div>

        <div className="community-actions">
          <a
            href="https://hooshaai.substack.com/subscribe"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <i className="fas fa-newspaper" /> Subscribe on Substack
          </a>
          <a
            href="https://t.me/tahamajlesii"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <i className="fab fa-telegram-plane" /> Join on Telegram
          </a>
          <a
            href="https://x.com/TahaMajlesi"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <i className="fab fa-x-twitter" /> Follow on X
          </a>
          <a
            href="https://github.com/tahamajs"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <i className="fab fa-github" /> Star on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
