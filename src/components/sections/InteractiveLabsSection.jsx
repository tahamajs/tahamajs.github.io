// src/components/sections/InteractiveLabsSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

const INTERACTIVE_LABS = [
  {
    num: '01',
    title: 'Recursive Flow Matching: 1-Step Physics Forecasting (3D Wave Lab)',
    tag: 'iclr 2027 ↗',
    href: 'https://hoosha.page/blog/recursive-flow-matching-1-step-physics/',
  },
  {
    num: '02',
    title: 'Pedagogical RL: Teaching Models to Teach Themselves (4 Interactive Labs)',
    tag: 'rl ↗',
    href: 'https://hoosha.page/blog/pedagogical-rl-models-teach-themselves/',
  },
  {
    num: '03',
    title: 'MoSE3: World-Space 3D Position & Rotation at Every Pixel (3D Lab)',
    tag: 'neurips 2026 ↗',
    href: 'https://hoosha.page/blog/mose3-world-space-se3-at-every-pixel/',
  },
  {
    num: '04',
    title: 'Mapping the Attention Zoo: 629 Runs & the Pareto Frontier',
    tag: 'attention ↗',
    href: 'https://hoosha.page/blog/mapping-the-attention-zoo-629-runs-pareto-frontier/',
  },
  {
    num: '05',
    title: 'Shortcut Learning Through the Lens of Task Arithmetic (Interactive Guide)',
    tag: 'robustness ↗',
    href: 'https://hoosha.page/blog/shortcut-learning-through-task-arithmetic/',
  },
];

export default function InteractiveLabsSection() {
  return (
    <section id="labs" className="section fade-up" style={{ borderTop: '1px solid var(--border)' }}>
      <SectionHead
        tag="Interactive Writing"
        title="Interactive 3D Paper Labs &amp; Guides"
        sub="Explorable 3D paper walkthroughs, benchmark studies, and interactive technical notes published on hoosha.page."
      />

      <div className="editorial-wrap">
        <div className="start-here-box">
          <span className="start-here-label">interactive labs · hoosha.page/blog</span>
          <ul className="start-here-list">
            {INTERACTIVE_LABS.map((lab) => (
              <li key={lab.href}>
                <a
                  href={lab.href}
                  target="_blank"
                  rel="noreferrer"
                  className="start-here-link"
                >
                  <span className="start-here-num">{lab.num}</span>
                  <span className="start-here-title">{lab.title}</span>
                  <span className="start-here-tag">{lab.tag}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="editorial-footer" style={{ marginTop: '1rem', paddingTop: '0.75rem' }}>
            <a
              href="https://hoosha.page/blog/"
              target="_blank"
              rel="noreferrer"
              className="editorial-rss"
            >
              [all interactive labs on hoosha.page ↗]
            </a>
            <span style={{ color: 'var(--muted)' }}>{INTERACTIVE_LABS.length} featured</span>
          </div>
        </div>
      </div>
    </section>
  );
}
