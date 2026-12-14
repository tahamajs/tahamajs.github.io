// src/components/sections/ProjectsSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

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
    name: 'NeuralOps — Attention Surgery & Compression Engine',
    tag: 'Systems & Compression',
    desc: 'Correctness-gated platform (PyPI neuralops v2.4.0) for in-place replacement of quadratic softmax attention with linear, Mamba, and Cosformer variants plus hardware-aware benchmarking.',
    lang: 'Python / PyTorch',
    links: [
      { label: 'GitHub', href: 'https://github.com/tahamajs/NeuralOps', icon: 'fab fa-github' },
      { label: 'Hooshaai HF', href: 'https://huggingface.co/Hooshaai', icon: 'fas fa-robot' },
    ],
    aiPolicy: 'AIP-3',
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
    name: 'SVD Linear Attention — Rank-Adaptive Compression',
    tag: 'Efficiency / SVD',
    desc: 'Activation-aware and adaptive-rank SVD factorization of QKV and linear attention projections across BERT, RoBERTa, DistilBERT, and GPT-2 checkpoints.',
    lang: 'Python / Transformers',
    links: [
      { label: 'GitHub', href: 'https://github.com/tahamajs/SVD_linear_Attention', icon: 'fab fa-github' },
      { label: 'HF Checkpoint', href: 'https://huggingface.co/Hooshaai/svd-linear-attention-roberta-adaptive-ranks', icon: 'fas fa-robot' },
    ],
    aiPolicy: 'AIP-3',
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
    desc: 'Weight-space task-vector arithmetic (w_finetuned - w_pretrained) with PCA/CCA probing and worst-group accuracy evaluation to suppress spurious correlations without retraining.',
    lang: 'Python / LaTeX Draft',
    links: [
      { label: 'GitHub & Draft', href: 'https://github.com/tahamajs/Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic', icon: 'fab fa-github' },
    ],
    aiPolicy: 'AIP-2',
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
    name: 'BlockDiffuse & GSM8K GRPO Alignment',
    tag: 'Generative & Alignment',
    desc: 'Open-weight parallel block diffusion checkpoints paired with a reproducible GSM8K comparison between GRPO and supervised fine-tuning on 4B reasoning models.',
    lang: 'PyTorch / TRL',
    links: [
      { label: 'BlockDiffuse (HF)', href: 'https://huggingface.co/Hooshaai/BlockDiffuse', icon: 'fas fa-robot' },
      { label: 'GRPO Pipeline', href: 'https://github.com/tahamajs/FineTuning-4B-LLM-GSM8k-GRPO-SFT', icon: 'fab fa-github' },
    ],
    aiPolicy: 'AIP-2',
    verifyUrl: buildVerifyUrl({
      project: 'BlockDiffuse & GSM8K GRPO Alignment',
      tier: 'AIP-2',
      core: 'Reward shaping, GRPO vs. SFT comparison design, and diffusion training configuration',
      scope: 'Training loop utilities, data formatting scripts, and model-card prose polish',
      tools: 'Claude, Gemini',
      verify: ['Line-by-line diff', 'Model-card & evaluation review'],
      oral: true,
    }),
  },
];

function RepoCard({ r }) {
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className="bento-card">
      <div className="bento-tag">
        <i className={r.cat === 'ai' ? 'fas fa-brain' : r.cat === 'systems' ? 'fas fa-microchip' : 'fas fa-book'} />
        {r.tag}
      </div>
      <h3 className="bento-title">{r.name}</h3>
      <p className="bento-desc">{r.desc}</p>
      <div className="bento-footer">
        <span className="bento-pill" style={{ color: '#e4e4e7', borderColor: 'rgba(255,255,255,0.16)' }}>{r.lang}</span>
        {r.lib?.split(',').map(l => <span key={l} className="bento-pill">{l.trim()}</span>)}
        {r.aiPolicy && (
          <span
            role="link"
            tabIndex={0}
            className="bento-pill"
            style={{
              color: POLICY_COLORS[r.aiPolicy] || '#10b981',
              borderColor: `${POLICY_COLORS[r.aiPolicy] || '#10b981'}66`,
              position: 'relative',
              zIndex: 2,
              cursor: 'pointer',
            }}
            title={`View ${r.aiPolicy} disclosure standard`}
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
            <i className="fas fa-shield-alt" /> {r.aiPolicy}
          </span>
        )}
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
  hfAssets,
  hfFilter,
  setHfFilter,
  counts,
  previewOnly = false,
  onViewAllProjects,
}) {
  return (
    <section id="projects" className="section fade-up">
      <SectionHead
        tag={previewOnly ? 'Selected Systems & Research' : 'Repository Index'}
        title={previewOnly ? 'Selected Systems &amp; Research Projects' : 'Public Repositories &amp; Model Artifacts'}
        sub={
          <>
            {previewOnly
              ? 'Core open-source systems with verifiable code, weights, and evaluation artifacts.'
              : `Index of ${counts.all || 45} curated repositories (46 public repos on GitHub) and public Hugging Face releases under @Hooshaai and @tahamajs.`}{' '}
            <a href="ai-policy/" style={{ color: '#f4f4f5', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              TM-AIP v1.1
            </a>
          </>
        }
      />

      {previewOnly ? (
        <>
          <div className="bento" style={{ marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            {FEATURED_SYSTEMS.map((p) => (
              <div key={p.name} className="bento-card" style={{ cursor: 'default' }}>
                <div className="bento-tag">{p.tag}</div>
                <h3 className="bento-title">{p.name}</h3>
                <p className="bento-desc">{p.desc}</p>
                <div className="bento-footer" style={{ gap: '.45rem' }}>
                  <span className="bento-pill" style={{ color: '#e4e4e7', borderColor: 'rgba(255,255,255,0.16)' }}>{p.lang}</span>
                  {p.links.map(l => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="pub-btn">
                      <i className={l.icon} /> {l.label}
                    </a>
                  ))}
                  <a
                    href={p.verifyUrl || `ai-policy/#${p.aiPolicy.toLowerCase()}`}
                    className="bento-pill"
                    style={{ color: POLICY_COLORS[p.aiPolicy], borderColor: `${POLICY_COLORS[p.aiPolicy]}66` }}
                    title={`Open verified TM-AIP v1.1 declaration for ${p.name}`}
                  >
                    <i className="fas fa-shield-alt" /> {p.aiPolicy}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '.75rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <button className="btn-secondary" onClick={onViewAllProjects}>
              Browse All Curated Projects &amp; HF Releases <i className="fas fa-arrow-right" />
            </button>
            <a href="https://github.com/tahamajs?tab=repositories" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fab fa-github" /> View All 46 Public Repositories
            </a>
          </div>
        </>
      ) : (
        <>
          <div className="search-wrap" style={{ marginTop: '2rem' }}>
            <i className="fas fa-search search-icon" />
            <input
              type="text"
              placeholder="Search repositories (e.g., 'NeuralOps', 'Task Arithmetic', 'CUDA')..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All ({counts.all})</button>
            <button className={`filter-btn ${filter === 'course' ? 'active' : ''}`} onClick={() => setFilter('course')}>University Courses ({counts.course})</button>
            <button className={`filter-btn ${filter === 'ai' ? 'active' : ''}`} onClick={() => setFilter('ai')}>ML &amp; Generative AI ({counts.ai})</button>
            <button className={`filter-btn ${filter === 'systems' ? 'active' : ''}`} onClick={() => setFilter('systems')}>Systems &amp; Architecture ({counts.systems})</button>
          </div>

          <div className="bento">
            {repos.map((r, i) => <RepoCard key={r.name || i} r={r} />)}
            {repos.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                No repositories found matching &ldquo;{search}&rdquo;
              </div>
            )}
          </div>

          <h3 style={{ marginTop: '4.5rem', marginBottom: '1.2rem', color: '#fff', fontSize: '1.35rem' }}>
            Highlighted Public Hugging Face Assets
          </h3>
          <div className="filter-tabs">
            <button className={`filter-btn ${hfFilter === 'all' ? 'active' : ''}`} onClick={() => setHfFilter('all')}>Showcased ({hfAssets.length})</button>
            <button className={`filter-btn ${hfFilter === 'model' ? 'active' : ''}`} onClick={() => setHfFilter('model')}>Models</button>
            <button className={`filter-btn ${hfFilter === 'dataset' ? 'active' : ''}`} onClick={() => setHfFilter('dataset')}>Datasets</button>
            <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer" className="filter-btn" style={{ color: 'var(--text)' }}>
              @Hooshaai Org (100+ Models) <i className="fas fa-external-link-alt" />
            </a>
          </div>
          <div className="hf-grid">
            {hfAssets.map((h, i) => (
              <a key={h.id || i} href={h.url} target="_blank" rel="noreferrer" className="hf-card">
                <div
                  className="hf-type"
                  style={{
                    color: h.type === 'Model' ? '#60a5fa' : '#a78bfa',
                    background: h.type === 'Model' ? 'rgba(96,165,250,0.08)' : 'rgba(167,139,250,0.08)',
                    borderColor: h.type === 'Model' ? 'rgba(96,165,250,0.15)' : 'rgba(167,139,250,0.15)',
                  }}
                >
                  <i className={h.type === 'Model' ? 'fas fa-cube' : 'fas fa-database'} /> {h.type}
                </div>
                <div className="hf-id">{h.id}</div>
                {(h.dls || h.likes || h.upd) && (
                  <div className="hf-meta">
                    {h.dls && <span><i className="fas fa-download" /> {h.dls}</span>}
                    {h.likes && <span><i className="fas fa-heart" /> {h.likes}</span>}
                    {h.upd && <span><i className="fas fa-clock" /> {h.upd}</span>}
                  </div>
                )}
                {h.code && <div className="hf-code">{h.code}</div>}
                <div className="hf-link">Open on Hugging Face <i className="fas fa-arrow-right" /></div>
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
