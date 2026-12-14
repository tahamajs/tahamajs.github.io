// src/components/sections/NewsletterSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="section fade-up" style={{ borderTop: '1px solid var(--border)' }}>
      <SectionHead
        tag="Hoosha AI Journal"
        title="Technical Essays &amp; Field Notes"
        sub="Read mathematical breakdowns on scaling LLMs, custom CUDA kernels, Flow Matching ODEs, and GRPO alignment on Substack."
      />

      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a
          href="https://hooshaai.substack.com/subscribe"
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <i className="fas fa-newspaper" /> Subscribe on Substack
        </a>
        <a
          href="https://huggingface.co/spaces/tahamajs/Blog"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          <i className="fas fa-book-open" /> Browse Archive on Hugging Face
        </a>
      </div>
    </section>
  );
}
