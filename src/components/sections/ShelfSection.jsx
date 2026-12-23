// src/components/sections/ShelfSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

const OPEN_QUESTIONS = [
  'How much of quadratic softmax attention is genuinely needed once a model already knows how to attend?',
  'When does weight-space editing fix spurious correlations without quietly erasing real generalization?',
  'What is the smallest reproducible test that catches silent numerical drift during model compression?',
];

const READING_SHELF = [
  {
    title: 'Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention',
    author: 'Katharopoulos et al.',
    year: '2020',
    href: 'https://arxiv.org/abs/2006.16236',
  },
  {
    title: 'Flow Matching for Generative Modeling',
    author: 'Lipman et al.',
    year: '2022',
    href: 'https://arxiv.org/abs/2210.02747',
  },
  {
    title: 'Editing Models with Task Arithmetic',
    author: 'Ilharco et al.',
    year: '2022',
    href: 'https://arxiv.org/abs/2212.04089',
  },
  {
    title: 'The Unreasonable Effectiveness of Recurrent Neural Networks',
    author: 'Andrej Karpathy',
    year: '2015',
    href: 'https://karpathy.github.io/2015/05/21/rnn-effectiveness/',
  },
  {
    title: 'A Recipe for Training Neural Networks',
    author: 'Andrej Karpathy',
    year: '2019',
    href: 'https://karpathy.github.io/2019/04/25/recipe/',
  },
];

export default function ShelfSection({ onOpenPapers }) {
  return (
    <section id="shelf" className="section fade-up">
      <SectionHead
        tag="Notes &amp; Curiosity"
        title="Open Questions &amp; Reading Shelf"
        sub="A few questions I keep returning to, and papers I still enjoy rereading."
      />

      <div className="shelf-grid">
        <div className="editorial-sheet shelf-sheet">
          <div className="editorial-year" style={{ marginTop: 0 }}>open questions</div>
          <ol className="question-list">
            {OPEN_QUESTIONS.map((q) => (
              <li key={q} className="question-item">{q}</li>
            ))}
          </ol>
          <div className="editorial-footer">
            <span style={{ color: 'var(--muted)' }}>Working on something similar?</span>
            <button
              type="button"
              className="contact-inline-btn accent"
              onClick={onOpenPapers}
            >
              [read essays →]
            </button>
          </div>
        </div>

        <div className="editorial-sheet shelf-sheet">
          <div className="editorial-year" style={{ marginTop: 0 }}>worth rereading</div>
          <ul className="essay-list">
            {READING_SHELF.map((item) => (
              <li key={item.href} className="essay-row">
                <a href={item.href} target="_blank" rel="noreferrer" className="essay-link">
                  {item.title}
                </a>
                <span className="essay-dots" aria-hidden="true" />
                <span className="essay-date">{item.year}</span>
              </li>
            ))}
          </ul>
          <div className="editorial-footer">
            <span style={{ color: 'var(--muted)' }}>essential reading</span>
            <span style={{ color: 'var(--muted)' }}>{READING_SHELF.length} papers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
