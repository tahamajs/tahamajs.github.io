// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps (PyPI) & the 629-run Attention Zoo leaderboard — correctness-gated attention surgery and rank-adaptive SVD compression.',
    link: { href: 'https://hoosha.page/leaderboard/', label: 'hoosha.page/leaderboard ↗' },
  },
  {
    label: 'writing',
    text: 'Interactive 3D paper reviews (RecFM, Pedagogical RL, MoSE3) and essays on linear attention, GRPO, and GPU kernels.',
    link: { href: 'https://hoosha.page/blog/', label: 'hoosha.page/blog ↗' },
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
                      style={{ textDecoration: 'underline', textUnderlineOffset: '3px', color: 'var(--text)' }}
                    >
                      {link.label}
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
