// src/components/sections/NowSection.jsx
const NOW_ITEMS = [
  {
    label: 'building',
    text: 'NeuralOps attention surgery gates & hardware-aware benchmarking on RTX 3090',
  },
  {
    label: 'writing',
    text: 'Deep-dive essays on linear attention, GRPO variants, and causal verification at Hoosha AI Substack',
  },
  {
    label: 'teaching',
    text: 'Compiler Programming & Python (Sharif) and AI / ML / Systems courses (University of Tehran)',
  },
];

export default function NowSection() {
  return (
    <section className="now-strip" aria-label="What I am working on now">
      <div className="now-inner">
        <div className="now-header">
          <span className="now-status">
            <span className="now-dot" aria-hidden="true" />
            NOW
          </span>
          <span className="now-updated">updated Dec 2026</span>
        </div>
        <ul className="now-list">
          {NOW_ITEMS.map((item) => (
            <li key={item.label} className="now-row">
              <span className="now-label">{item.label}</span>
              <span className="now-text">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
