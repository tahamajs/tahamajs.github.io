// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps and small model-efficiency experiments.',
  },
  {
    label: 'writing',
    text: 'Notes on ML systems, alignment, and GPU kernels.',
  },
  {
    label: 'teaching',
    text: 'TA for courses at University of Tehran.',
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
              <span className="now-text">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
