// src/components/sections/ProjectsSection.jsx
import { useState, useMemo } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const FEATURED_SYSTEMS = [
  {
    index: '01',
    name: 'NeuralOps',
    installCmd: 'pip install neuralops',
    tag: 'Systems & Compression',
    status: 'Released Package',
    desc: 'A PyTorch library for swapping standard softmax attention with linear and state-space alternatives behind automated numerical verification gates.',
    evidence: 'PyPI neuralops v2.1.0 · forward & autograd verification checks',
    lang: 'Python / PyTorch',
    links: [
      { label: 'GitHub', href: 'https://github.com/tahamajs/NeuralOps', icon: 'fab fa-github' },
      { label: 'PyPI', href: 'https://pypi.org/project/neuralops/', icon: 'fas fa-cube' },
    ],
    caseStudy: {
      subtitle: 'Correctness-Gated Attention Surgery Package (PyPI: neuralops v2.1.0)',
      problem: 'Standard transformer self-attention scales quadratically O(N²) in memory and compute. Naive drop-in replacements can silently degrade accuracy or break autograd correctness.',
      approach: 'Modular surgery engine that replaces softmax attention in-place with factorized linear, Cosformer, and Mamba/SSM blocks behind automated forward/gradient verification checks.',
      highlights: [
        'Published PyPI package: neuralops (v2.1.0) with tests, docs, and scripts',
        'Hardware-aware latency and peak-VRAM benchmarking utilities',
        'Automated checks for forward outputs, gradients, and regression bounds',
      ],
      limitations: 'Reported test counts are from the project suite; independent end-to-end reproduction and PyPI trusted publishing/provenance attestation are still pending.',
    },
  },
  {
    index: '02',
    name: 'SVD & Attention Compression',
    tag: 'Efficiency / VLM',
    status: 'Empirical Study',
    desc: 'Compressing transformer and vision-language attention layers via activation-aware rank-adaptive SVD and PADRe surgery on a single 24GB GPU.',
    evidence: 'ScienceQA: 66.88% Full / 65.62% PADRe (vs. 63.75% teacher) · SST-2: 79.47%',
    lang: 'Python / NeuralOps',
    links: [
      { label: 'GitHub (NeuralOps)', href: 'https://github.com/tahamajs/NeuralOps', icon: 'fab fa-github' },
    ],
    caseStudy: {
      subtitle: 'Rank-Adaptive SVD & PADRe Attention Surgery Checkpoints (RTX 3090)',
      problem: 'Compressing vision-language and encoder models on a single 24GB GPU requires preserving high-energy attention subspaces without full-scale pretraining.',
      approach: 'Applied activation-aware rank-adaptive SVD factorization and PADRe surgery across transformer layers, fine-tuned and evaluated against full-attention teachers.',
      highlights: [
        'LLaVA-Qwen-0.5B Full Attention on ScienceQA: 66.88% (vs 63.75% teacher)',
        'LLaVA-Qwen-0.5B PADRe surgery on ScienceQA: 65.62%',
        'Adaptive-rank SVD RoBERTa on SST-2: 79.47%',
      ],
      limitations: 'Validation runs were performed on a single RTX 3090 (24GB). Multi-seed variance bars and full FLOPs/wall-clock Pareto curves across larger models are planned next.',
    },
  },
  {
    index: '03',
    name: 'Shortcut Learning via Task Arithmetic',
    tag: 'Interpretability / Robustness',
    status: 'Preprint Draft',
    desc: 'Investigating layer-selective task-vector negation in weight space to mitigate spurious correlations without full retraining.',
    evidence: 'PCA/CCA probing · worst-group evaluation suite + LaTeX draft',
    lang: 'Python / LaTeX Draft',
    links: [
      { label: 'GitHub & Draft', href: 'https://github.com/tahamajs/Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic', icon: 'fab fa-github' },
      { label: 'Large-Scale Study', href: 'https://github.com/tahamajs/Shortcut_Learning_in_Large-Scale_Models', icon: 'fab fa-github' },
    ],
    caseStudy: {
      subtitle: 'Exploratory Draft & Reproducible Patching Suite (shortcut_patcher)',
      problem: 'Fine-tuned classifiers often latch onto spurious correlations (shortcuts) that hurt worst-group accuracy under distribution shift.',
      approach: 'Tests task-vector negation and layer-selective weight-space editing alongside PCA/CCA probing and gradient-alignment diagnostics.',
      highlights: [
        'Reproducible experiment scripts outputting structured CSV/JSON logs',
        'PCA/CCA representation probing and worst-group accuracy evaluation',
        'Full LaTeX research draft included in repository',
      ],
      limitations: 'Currently a preprint draft / experimental suite — not peer-reviewed. Further ablations are needed to isolate when editing preserves in-distribution accuracy.',
    },
  },
  {
    index: '04',
    name: 'GSM8K Reasoning — GRPO vs. SFT',
    tag: 'Post-Training / RL',
    status: 'Completed Experiment',
    desc: 'A reproducible two-stage PyTorch/TRL pipeline comparing SFT and GRPO post-training on Qwen3-4B for verifiable math reasoning.',
    evidence: 'Two-stage SFT → GRPO on Qwen3-4B · GSM8K reward verification',
    lang: 'PyTorch / TRL',
    links: [
      { label: 'GitHub Pipeline', href: 'https://github.com/tahamajs/FineTuning-4B-LLM-GSM8k-GRPO-SFT', icon: 'fab fa-github' },
    ],
    caseStudy: {
      subtitle: 'Two-Stage Reasoning Alignment Pipeline on GSM8K',
      problem: 'Comparing supervised fine-tuning (SFT) against group-normalized policy optimization (GRPO) on verifiable math reasoning with limited compute.',
      approach: 'Implements a clean two-stage SFT followed by GRPO fine-tuning loop on Qwen3-4B with structured reward verification on GSM8K.',
      highlights: [
        'Self-contained, reproducible training scripts for both SFT and GRPO stages',
        'Clear evaluation setup tailored to verifiable math answers',
      ],
      limitations: 'Scoped to a single 4B model family and GSM8K dataset; generalization to broader reasoning benchmarks is not claimed.',
    },
  },
];

function RepoCard({ r }) {
  const icon = r.cat === 'ai' ? 'fas fa-brain' : r.cat === 'systems' ? 'fas fa-microchip' : r.cat === 'web' ? 'fas fa-globe' : 'fas fa-graduation-cap';
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className="bento-card">
      <div className="bento-tag-row">
        <div className="bento-tag">
          <i className={icon} />
          <span>{r.tag}</span>
        </div>
        {r.stars > 0 && (
          <span className="bento-stars" title={`${r.stars} GitHub stars`}>
            <i className="fas fa-star" /> {r.stars}
          </span>
        )}
      </div>
      <h3 className="bento-title">{r.title || r.name}</h3>
      <p className="bento-desc">{r.desc}</p>
      <div className="bento-footer">
        <span className="bento-pill" style={{ color: 'var(--text)', borderColor: 'var(--border)' }}>{r.lang}</span>
        {r.uni && <span className="bento-pill" style={{ color: 'var(--ed-rose)', borderColor: 'rgba(216,155,176,0.22)' }}>{r.uni}</span>}
        {r.lib?.split(',').map(l => <span key={l} className="bento-pill">{l.trim()}</span>)}
      </div>
    </a>
  );
}

export default function ProjectsSection({
  repos,
  search,
  setSearch,
  filter,
  setFilter,
  counts,
  previewOnly = false,
  onViewAllProjects,
}) {
  const [sortBy, setSortBy] = useState('stars');
  const [langFilter, setLangFilter] = useState('all');
  const [caseStudy, setCaseStudy] = useState(null);
  const [copiedCmd, setCopiedCmd] = useState(null);

  const handleCopyCmd = (cmd) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmd(cmd);
    window.setTimeout(() => setCopiedCmd(prev => (prev === cmd ? null : prev)), 1800);
  };

  const languages = useMemo(() => {
    const set = new Set((repos || []).map(r => r.lang).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [repos]);

  const displayedRepos = useMemo(() => {
    let list = [...(repos || [])];
    if (langFilter !== 'all') {
      list = list.filter(r => r.lang === langFilter);
    }
    if (sortBy === 'stars') {
      list.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    } else if (sortBy === 'name') {
      list.sort((a, b) => (a.title || a.name || '').localeCompare(b.title || b.name || ''));
    }
    return list;
  }, [repos, sortBy, langFilter]);

  return (
    <section id="projects" className="section fade-up">
      <SectionHead
        tag={previewOnly ? 'selected work' : 'archive'}
        title={previewOnly ? 'Selected Work' : 'Projects & Open Weights'}
        sub={previewOnly
          ? 'Open-source ML systems, compression studies, and reproducible research prototypes.'
          : 'Public repositories and open-weight models on GitHub and Hugging Face.'}
      />

      {previewOnly ? (
        <>
          <div className="bento bento-featured">
            {FEATURED_SYSTEMS.map((p, idx) => (
              <article key={p.name} className={`bento-card${idx === 0 ? ' bento-lead' : ''}`} style={{ cursor: 'default' }}>
                <div className="bento-tag-row">
                  <div className="bento-tag-group">
                    {p.index && <span className="bento-index">{p.index}</span>}
                    <div className="bento-tag">{p.tag}</div>
                  </div>
                  {p.status && (
                    <span className="bento-status">{p.status}</span>
                  )}
                </div>
                <div className={idx === 0 ? 'bento-lead-head' : ''}>
                  <h3 className="bento-title">{p.name}</h3>
                  {p.installCmd && (
                    <button
                      type="button"
                      className={`install-pill${copiedCmd === p.installCmd ? ' copied' : ''}`}
                      onClick={() => handleCopyCmd(p.installCmd)}
                      aria-label={`Copy command: ${p.installCmd}`}
                      title={copiedCmd === p.installCmd ? 'Copied!' : 'Copy install command'}
                    >
                      <span className="install-prompt" aria-hidden="true">$</span>
                      <code>{p.installCmd}</code>
                      <i className={`fas ${copiedCmd === p.installCmd ? 'fa-check' : 'fa-copy'}`} aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="bento-desc">{p.desc}</p>
                {p.evidence && <p className="bento-evidence">{p.evidence}</p>}
                <div className="bento-meta-row">
                  <span className="bento-meta-lang">{p.lang}</span>
                </div>
                <div className="bento-actions">
                  {p.links.map(l => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="pub-btn">
                      <i className={l.icon} /> {l.label}
                    </a>
                  ))}
                  {p.caseStudy && (
                    <button
                      type="button"
                      className="pub-btn pub-btn-study"
                      onClick={() => setCaseStudy(p)}
                    >
                      <i className="fas fa-diagram-project" /> Case Study
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="featured-more-row">
            <button className="btn-secondary btn-arrow" onClick={onViewAllProjects}>
              <span>Browse All Projects &amp; Releases</span>
              <i className="fas fa-arrow-right" aria-hidden="true" />
            </button>
            <a href="https://github.com/tahamajs?tab=repositories" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fab fa-github" aria-hidden="true" />
              <span>View All {counts.all || 45} Repositories</span>
            </a>
          </div>
        </>
      ) : (
        <>
          <div className="projects-toolbar">
            <div className="search-wrap" style={{ margin: 0, flex: 1 }}>
              <i className="fas fa-search search-icon" />
              <input
                type="text"
                placeholder="Search repositories..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button type="button" className="search-clear-btn" onClick={() => setSearch('')} aria-label="Clear search">
                  [clear]
                </button>
              )}
            </div>
            <div className="projects-controls">
              <select
                className="projects-select"
                value={langFilter}
                onChange={e => setLangFilter(e.target.value)}
                aria-label="Filter by language"
              >
                {languages.map(l => (
                  <option key={l} value={l}>{l === 'all' ? 'All Languages' : l}</option>
                ))}
              </select>
              <select
                className="projects-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                aria-label="Sort repositories"
              >
                <option value="stars">Sort: Stars ↓</option>
                <option value="name">Sort: A → Z</option>
              </select>
            </div>
          </div>

          <div className="filter-tabs">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => { setFilter('all'); setLangFilter('all'); }}>All ({counts.all})</button>
            <button className={`filter-btn ${filter === 'course' ? 'active' : ''}`} onClick={() => { setFilter('course'); setLangFilter('all'); }}>University Courses ({counts.course})</button>
            <button className={`filter-btn ${filter === 'ai' ? 'active' : ''}`} onClick={() => { setFilter('ai'); setLangFilter('all'); }}>ML &amp; Generative AI ({counts.ai})</button>
            <button className={`filter-btn ${filter === 'systems' ? 'active' : ''}`} onClick={() => { setFilter('systems'); setLangFilter('all'); }}>Systems &amp; Architecture ({counts.systems})</button>
            <button className={`filter-btn ${filter === 'web' ? 'active' : ''}`} onClick={() => { setFilter('web'); setLangFilter('all'); }}>Software &amp; Web ({counts.web})</button>
          </div>

          <div className="projects-meta-line">
            <span>Showing {displayedRepos.length} of {counts.all || repos.length} repositories</span>
            <a href="https://github.com/tahamajs?tab=repositories" target="_blank" rel="noreferrer" className="editorial-rss">
              [github ↗]
            </a>
          </div>

          <div className="bento">
            {displayedRepos.map((r, i) => <RepoCard key={r.name || i} r={r} />)}
            {displayedRepos.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                No repositories found matching your filters.
              </div>
            )}
          </div>
        </>
      )}

      {caseStudy && (
        <Modal open={!!caseStudy} onClose={() => setCaseStudy(null)} ariaLabel={`${caseStudy.name} Case Study`}>
          <div className="case-study-modal">
            <div className="case-study-kicker">
              <span style={{ color: 'var(--ed-rose)' }}>{caseStudy.tag}</span>
              <span style={{ color: 'var(--muted)' }}>&middot;</span>
              <span style={{ color: 'var(--muted)' }}>{caseStudy.lang}</span>
              {caseStudy.status && (
                <>
                  <span style={{ color: 'var(--muted)' }}>&middot;</span>
                  <span className="bento-status">{caseStudy.status}</span>
                </>
              )}
            </div>
            <h2 className="case-study-title">{caseStudy.name}</h2>
            <p className="case-study-sub">{caseStudy.caseStudy.subtitle}</p>

            <div className="case-study-block">
              <h4>Problem</h4>
              <p>{caseStudy.caseStudy.problem}</p>
            </div>
            <div className="case-study-block">
              <h4>Approach</h4>
              <p>{caseStudy.caseStudy.approach}</p>
            </div>
            <div className="case-study-block">
              <h4>Reported Results &amp; Artifacts</h4>
              <ul>
                {caseStudy.caseStudy.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            {caseStudy.caseStudy.limitations && (
              <div className="case-study-block">
                <h4>Limitations &amp; Scope</h4>
                <p style={{ color: 'var(--muted)' }}>{caseStudy.caseStudy.limitations}</p>
              </div>
            )}

            <div className="case-study-actions">
              {caseStudy.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: '.8rem', padding: '.42rem .95rem' }}>
                  <i className={l.icon} /> {l.label}
                </a>
              ))}
              <button type="button" className="btn-primary" onClick={() => setCaseStudy(null)} style={{ fontSize: '.8rem', padding: '.42rem 1.2rem' }}>
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
