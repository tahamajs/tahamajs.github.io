// src/components/sections/SkillsSection.jsx
import { SKILLS } from '../../data/constants.js';
import SectionHead from '../ui/SectionHead.jsx';

export default function SkillsSection() {
  return (
    <section id="skills" className="section fade-up">
      <SectionHead
        tag="Engineering Stack"
        title="Tools &amp; Verified Proof-of-Work"
        sub="Production and research stack tied directly to implemented repositories, courses, and systems artifacts."
      />

      <div className="teaching-grid">
        {SKILLS.map((group) => (
          <div key={group.cat} className="teaching-card">
            <h3 className="teaching-title">{group.cat}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem', marginTop: '.25rem' }}>
              {group.proof.map((item) => (
                <div key={item.tool} style={{ borderLeft: '2px solid var(--border)', paddingLeft: '.75rem' }}>
                  <div style={{ fontSize: '.86rem', color: '#f4f4f5', fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}>
                    {item.tool}
                  </div>
                  <div style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.55, marginTop: '.15rem' }}>
                    {item.work}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
