// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps (PyPI) — correctness-gated attention surgery and rank-adaptive SVD compression.',
  },
  {
    label: 'writing',
    text: 'Technical essays on linear attention, GRPO post-training, and GPU kernels.',
  },
  {
    label: 'teaching',
    text: 'Teaching Assistant for AI, Graduate ML, and Systems at University of Tehran.',
  },
];

export default function NowSection() {
  return (
    <section className="now-strip" aria-label="Now">
      <div className="now-inner">
        <div className="now-header">
          <span className="now-status">
            <span className="now-dot" aria-hidden="true" />
            NOW
          </span>
          <span className="now-updated">Tehran &middot; Dec 2026</span>
        </div>
        <ul className="now-list">
          {NOW_ITEMS.map(({ label, text }) => (
            <li key={label} className="now-row">
              <span className="now-label">{label}</span>
              <span className="now-text">
                {text}
                {label === 'building' && (
                  <>
                    {' '}
                    <a
                      href="https://hoosha.page/"
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: 'underline', textUnderlineOffset: '3px', color: 'var(--text)' }}
                    >
                      hoosha.page &#8599;
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
