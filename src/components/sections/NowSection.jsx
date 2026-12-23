// src/components/sections/NowSection.jsx
const LATELY = [
  'building open-source attention-surgery tooling and benchmarking compact models',
  'writing technical notes on model efficiency, alignment, and GPU kernels',
  'open to ML engineering, research, and backend roles (remote or relocation)',
];

export default function NowSection() {
  return (
    <section className="now-strip" aria-label="Lately">
      <div className="now-inner">
        <span className="now-heading">lately</span>
        <ul className="now-list">
          {LATELY.map((line) => (
            <li key={line} className="now-line">
              <span className="now-dash" aria-hidden="true">&mdash;</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
