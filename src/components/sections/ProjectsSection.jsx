// src/components/sections/ProjectsSection.jsx
import { useState, useMemo } from 'react';
import SectionHead from '../ui/SectionHead.jsx';
import Modal from '../ui/Modal.jsx';

const POLICY_COLORS = {
  'AIP-0': '#10b981',
  'AIP-1': '#60a5fa',
  'AIP-2': '#00f0ff',
  'AIP-3': '#8a2be2',
  'AIP-4': '#f59e0b',
};

function buildVerifyUrl(payload) {
  const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
  return `ai-policy/#verify=${encoded}`;
}

const FEATURED_SYSTEMS = [
  {
    name: 'NeuralOps',
    tag: 'Systems & Compression',
    status: 'Released Package',
    desc: 'A PyTorch library for swapping standard softmax attention with linear and state-space alternatives behind automated numerical verification gates.',
    evidence: 'PyPI neuralops v2.1.0 · forward & autograd verification checks',
    lang: 'Python / PyTorch',
    links: [
      { label: 'Live Leaderboard', href: 'https://hoosha.page/leaderboard/', icon: 'fas fa-chart-line' },
      { label: 'Docs', href: 'https://hoosha.page/docs/', icon: 'fas fa-book' },
      { label: 'GitHub', href: 'https://github.com/tahamajs/NeuralOps', icon: 'fab fa-github' },
      { label: 'PyPI', href: 'https://pypi.org/project/neuralops/', icon: 'fas fa-cube' },
    ],
    aiPolicy: 'AIP-3',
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
    verifyUrl: buildVerifyUrl({
      project: 'NeuralOps (Attention Surgery Engine)',
      tier: 'AIP-3',
      core: 'Attention-surgery architecture, correctness gates, and hardware-aware benchmarking specification',
      scope: 'Refactoring, CLI scaffolding, pytest suite, and documentation',
      tools: 'Claude, Gemini',
      verify: ['Line-by-line diff', 'Unit tests (pytest)', 'Benchmark validation'],
      oral: true,
    }),
  },
  {
    name: 'SVD & Attention Compression',
    tag: 'Efficiency / VLM',
    status: 'Empirical Study',
    desc: 'Compressing transformer and vision-language attention layers via activation-aware rank-adaptive SVD and PADRe surgery on a single 24GB GPU.',
    evidence: 'ScienceQA: 66.88% Full / 65.62% PADRe (vs. 63.75% teacher) · SST-2: 79.47%',
    lang: 'Python / NeuralOps',
    links: [
      { label: 'Pareto Frontier', href: 'https://hoosha.page/blog/mapping-the-attention-zoo-629-runs-pareto-frontier/', icon: 'fas fa-flask' },
      { label: 'GitHub (NeuralOps)', href: 'https://github.com/tahamajs/NeuralOps', icon: 'fab fa-github' },
      { label: 'LLaVA Checkpoint', href: 'https://huggingface.co/Hooshaai/llava-qwen-0.5b-full-attention-scienceqa', icon: 'fas fa-robot' },
      { label: 'RoBERTa SVD', href: 'https://huggingface.co/Hooshaai/svd-linear-attention-roberta-adaptive-ranks', icon: 'fas fa-robot' },
    ],
    aiPolicy: 'AIP-3',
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
    verifyUrl: buildVerifyUrl({
      project: 'SVD Linear Attention',
      tier: 'AIP-3',
      core: 'Rank-adaptive SVD factorization formulation and activation-aware weighting design',
      scope: 'Evaluation harness scripts, checkpoint export boilerplate, and README formatting',
      tools: 'Claude, Gemini',
      verify: ['Line-by-line diff', 'Independent math recomputation', 'Checkpoint evaluation'],
      oral: true,
    }),
  },
  {
    name: 'Shortcut Learning via Task Arithmetic',
    tag: 'Interpretability / Robustness',
    status: 'Preprint Draft',
    desc: 'Investigating layer-selective task-vector negation in weight space to mitigate spurious correlations without full retraining.',
    evidence: 'PCA/CCA probing · worst-group evaluation suite + LaTeX draft',
    lang: 'Python / LaTeX Draft',
    links: [
      { label: 'Interactive Guide', href: 'https://hoosha.page/blog/shortcut-learning-through-task-arithmetic/', icon: 'fas fa-flask' },
      { label: 'GitHub & Draft', href: 'https://github.com/tahamajs/Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic', icon: 'fab fa-github' },
      { label: 'Large-Scale Study', href: 'https://github.com/tahamajs/Shortcut_Learning_in_Large-Scale_Models', icon: 'fab fa-github' },
    ],
    aiPolicy: 'AIP-2',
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
    verifyUrl: buildVerifyUrl({
      project: 'Shortcut Learning via Task Arithmetic',
      tier: 'AIP-2',
      core: 'Task-vector negation hypothesis, PCA/CCA probing methodology, and worst-group evaluation analysis',
      scope: 'Boilerplate CLI wrappers, plotting scripts, and LaTeX formatting',
      tools: 'Gemini, Claude',
      verify: ['Line-by-line diff', 'Reproducible experiment scripts', 'Primary-source citation check'],
      oral: true,
    }),
  },
  {
    name: 'BlockDiffuse',
    tag: 'Generative Modeling',
    status: 'Research Prototype',
    desc: 'Open-weight parallel block diffusion checkpoints exploring non-autoregressive token generation.',
    evidence: '10-layer, 14-head backbone · 5,000-step public HF checkpoints',
    lang: 'PyTorch / Hugging Face',
    links: [
      { label: 'BlockDiffuse (HF)', href: 'https://huggingface.co/Hooshaai/BlockDiffuse', icon: 'fas fa-robot' },
    ],
    aiPolicy: 'AIP-2',
    caseStudy: {
      subtitle: 'Parallel Block Diffusion Prototype (10 Layers, 14 Heads)',
      problem: 'Autoregressive decoding generates tokens sequentially, creating memory-bandwidth bottlenecks at inference time.',
      approach: 'Explores parallel block-wise diffusion sampling with open checkpoints trained up to 5,000 steps.',
      highlights: [
        'Public model card and weights hosted on Hugging Face',
        '10-layer, 14-head backbone trained on block diffusion objectives',
      ],
      limitations: 'Small-scale research prototype focused on feasibility rather than frontier generation quality; not directly comparable to large-scale AR models.',
    },
    verifyUrl: buildVerifyUrl({
      project: 'BlockDiffuse',
      tier: 'AIP-2',
      core: 'Diffusion training configuration and block-length architecture choices',
      scope: 'Training utilities and model-card formatting',
      tools: 'Claude, Gemini',
      verify: ['Line-by-line diff', 'Model-card & evaluation review'],
      oral: true,
    }),
  },
  {
    name: 'GSM8K Reasoning — GRPO vs. SFT',
    tag: 'Post-Training / RL',
    status: 'Completed Experiment',
    desc: 'A reproducible two-stage PyTorch/TRL pipeline comparing SFT and GRPO post-training on Qwen3-4B for verifiable math reasoning.',
    evidence: 'Two-stage SFT → GRPO on Qwen3-4B · GSM8K reward verification',
    lang: 'PyTorch / TRL',
    links: [
      { label: 'GitHub Pipeline', href: 'https://github.com/tahamajs/FineTuning-4B-LLM-GSM8k-GRPO-SFT', icon: 'fab fa-github' },
    ],
    aiPolicy: 'AIP-2',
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
    verifyUrl: buildVerifyUrl({
      project: 'GSM8K GRPO vs. SFT Pipeline',
      tier: 'AIP-2',
      core: 'Reward shaping and GRPO vs. SFT comparison design',
      scope: 'Data formatting scripts and training loop boilerplate',
      tools: 'Claude, Gemini',
      verify: ['Line-by-line diff', 'Evaluation script review'],
      oral: true,
    }),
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
        {r.aiPolicy && (
          <span
            role="link"
            tabIndex={0}
            className="bento-pill bento-policy-pill"
            title={`View ${r.aiPolicy} disclosure`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              window.open(`ai-policy/#${r.aiPolicy.toLowerCase()}`, '_blank', 'noopener');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                window.open(`ai-policy/#${r.aiPolicy.toLowerCase()}`, '_blank', 'noopener');
              }
            }}
          >
            {r.aiPolicy}
          </span>
        )}
      </div>
    </a>
  );
}

function HfCard({ h }) {
  const [copied, setCopied] = useState(false);
  const isModel = (h.type || '').toLowerCase() === 'model';
  const copyCode = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!h.code) return;
    navigator.clipboard.writeText(h.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <a href={h.url} target="_blank" rel="noreferrer" className="hf-card">
      <div className={`hf-type ${isModel ? 'model' : 'dataset'}`}>
        <i className={isModel ? 'fas fa-cube' : 'fas fa-database'} /> {isModel ? 'MODEL' : 'DATASET'}
      </div>
      <div className="hf-id">{h.id}</div>
      {(h.downloads != null || h.dls || h.likes != null || h.upd) && (
        <div className="hf-meta">
          {(h.downloads != null || h.dls) && <span><i className="fas fa-download" /> {h.downloads ?? h.dls}</span>}
          {h.likes != null && <span><i className="fas fa-heart" /> {h.likes}</span>}
          {h.upd && <span><i className="fas fa-clock" /> {h.upd}</span>}
        </div>
      )}
      {h.code && (
        <div className="hf-code-wrap">
          <div className="hf-code">{h.code}</div>
          <button type="button" className="hf-copy-btn" onClick={copyCode} aria-label="Copy snippet" title="Copy code">
            <i className={copied ? 'fas fa-check' : 'fas fa-copy'} />
          </button>
        </div>
      )}
      <div className="hf-link">Open on Hugging Face <i className="fas fa-arrow-right" /></div>
    </a>
  );
}

export default function ProjectsSection({
  repos,
  search,
  setSearch,
  filter,
  setFilter,
  hfAssets,
  hfFilter,
  setHfFilter,
  counts,
  previewOnly = false,
  onViewAllProjects,
}) {
  const [sortBy, setSortBy] = useState('stars');
  const [langFilter, setLangFilter] = useState('all');
  const [caseStudy, setCaseStudy] = useState(null);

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
              <div key={p.name} className={`bento-card${idx === 0 ? ' bento-lead' : ''}`} style={{ cursor: 'default' }}>
                <div className="bento-tag-row">
                  <div className="bento-tag">{p.tag}</div>
                  {p.status && (
                    <span className="bento-status">{p.status}</span>
                  )}
                </div>
                <h3 className="bento-title">{p.name}</h3>
                <p className="bento-desc">{p.desc}</p>
                {p.evidence && <p className="bento-evidence">{p.evidence}</p>}
                <div className="bento-meta-row">
                  <span className="bento-meta-lang">{p.lang}</span>
                  <span className="bento-meta-dot" aria-hidden="true">&middot;</span>
                  <a
                    href={p.verifyUrl || `ai-policy/#${p.aiPolicy.toLowerCase()}`}
                    className="bento-meta-policy"
                    title={`Verified disclosure (${p.aiPolicy})`}
                  >
                    {p.aiPolicy}
                  </a>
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
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <button className="btn-secondary" onClick={onViewAllProjects}>
              Browse All Projects &amp; Releases <i className="fas fa-arrow-right" />
            </button>
            <a href="https://github.com/tahamajs?tab=repositories" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fab fa-github" /> View All {counts.all || 45} Public Repositories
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

          <h3 style={{ marginTop: '4.5rem', marginBottom: '1.2rem', color: 'var(--text)', fontSize: '1.35rem', fontFamily: "'Newsreader', Georgia, serif", fontWeight: 400 }}>
            Highlighted Public Hugging Face Assets
          </h3>
          <div className="filter-tabs">
            <button className={`filter-btn ${hfFilter === 'all' ? 'active' : ''}`} onClick={() => setHfFilter('all')}>Showcased ({counts.hfAll ?? hfAssets.length})</button>
            <button className={`filter-btn ${hfFilter === 'model' ? 'active' : ''}`} onClick={() => setHfFilter('model')}>Models ({counts.hfModel ?? ''})</button>
            <button className={`filter-btn ${hfFilter === 'dataset' ? 'active' : ''}`} onClick={() => setHfFilter('dataset')}>Datasets ({counts.hfDataset ?? ''})</button>
            <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer" className="filter-btn" style={{ color: 'var(--text)' }}>
              @Hooshaai on Hugging Face <i className="fas fa-external-link-alt" />
            </a>
          </div>
          <div className="hf-grid">
            {hfAssets.map((h, i) => <HfCard key={h.id || i} h={h} />)}
          </div>
        </>
      )}

      {caseStudy && (
        <Modal open={!!caseStudy} onClose={() => setCaseStudy(null)}>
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
