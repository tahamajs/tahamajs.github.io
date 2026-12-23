// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps and open-source attention-surgery & model efficiency tooling.',
  },
  {
    label: 'writing',
    text: 'Technical essays on ML systems, alignment, and GPU kernels at Hoosha AI.',
  },
  {
    label: 'next',
    text: 'Selectively open to ML systems and research engineering roles (remote or relocation).',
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
          <span className="now-updated">Tehran &middot; Active</span>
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
