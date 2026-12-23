// src/components/sections/TimelineSection.jsx
import { TIMELINE } from '../../data/constants.js';
import SectionHead from '../ui/SectionHead.jsx';

export default function TimelineSection() {
  return (
    <section id="experience" className="section fade-up">
      <SectionHead
        tag="timeline"
        title="Experience &amp; Background"
      />
      <ol className="k-timeline">
        {TIMELINE.map((t, i) => (
          <li key={i} className="k-tl-row">
            <span className="k-tl-year">{t.year}</span>
            <div className="k-tl-body">
              <h4 className="k-tl-title">{t.title}</h4>
              <p className="k-tl-desc">{t.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
