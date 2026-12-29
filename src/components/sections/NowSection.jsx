// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps (PyPI) — correctness-gated attention surgery and rank-adaptive SVD compression.',
    link: { href: 'https://github.com/tahamajs/NeuralOps', label: 'github.com/tahamajs/NeuralOps ↗' },
  },
  {
    label: 'teaching',
    text: 'Teaching Assistant for AI, Graduate ML, and Systems at University of Tehran.',
  },
];

const FOCUS_TAGS = [
  'Subquadratic Attention',
  'SVD Compression',
  'GRPO Post-Training',
  'CUDA / Triton',
  'Interpretability',
];

export default function NowSection() {
  return (
    <section className="now-strip fade-up" aria-label="Now">
      <div className="now-inner">
        <div className="now-header">
          <span className="now-status">
            <span className="now-dot" aria-hidden="true" />
            NOW
          </span>
          <span className="now-updated">Tehran &middot; Dec 2026</span>
        </div>
        <ul className="now-list">
          {NOW_ITEMS.map(({ label, text, link }) => (
            <li key={label} className="now-row">
              <span className="now-label">{label}</span>
              <span className="now-text">
                {text}
                {link && (
                  <>
                    {' '}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="now-link"
                    >
                      {link.label}
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="now-focus-row" aria-label="Current research interests">
          <span className="now-label">focus</span>
          <div className="now-focus-tags">
            {FOCUS_TAGS.map(tag => (
              <span key={tag} className="now-focus-chip">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
