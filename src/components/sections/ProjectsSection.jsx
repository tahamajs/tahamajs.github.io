// src/components/sections/ProjectsSection.jsx
import SectionHead from '../ui/SectionHead.jsx';

const POLICY_COLORS = {
  'AIP-0': '#10b981',
  'AIP-1': '#60a5fa',
  'AIP-2': '#00f0ff',
  'AIP-3': '#8a2be2',
  'AIP-4': '#f59e0b',
};

function RepoCard({ r }) {
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className={`bento-card ${r.star ? 'bento-wide' : ''}`}>
      {r.star && (
        <div style={{ position: 'absolute', top: '.8rem', right: '.8rem', color: 'var(--emerald)', fontSize: '.75rem' }}>
          <i className="fas fa-star" /> Featured
        </div>
      )}
      <div className="bento-tag">
        <i className={r.cat === 'ai' ? 'fas fa-brain' : r.cat === 'systems' ? 'fas fa-microchip' : 'fas fa-book'} />
        {r.tag}
      </div>
      <h3 className="bento-title">{r.name}</h3>
      <p className="bento-desc">{r.desc}</p>
      <div className="bento-footer">
        <span className="bento-pill" style={{ color: 'var(--accent)', borderColor: 'rgba(0,240,255,0.4)' }}>{r.lang}</span>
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
  const visibleRepos = previewOnly ? repos.slice(0, 6) : repos;

  return (
    <section id="projects" className="section fade-up">
      <SectionHead
        tag="Engineering Hub"
        title={previewOnly ? 'Selected Open-Source Projects' : 'Open-Source Infrastructure & AI Models'}
        sub={
          <>
            Curated selection across {counts.all || 45} showcased repositories and 162 Hugging Face assets spanning CUDA systems, Flow Matching, and Persian LLMs.{' '}
            <a href="ai-policy/" style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              AI Usage Policy (TM-AIP v1.0)
            </a>
          </>
        }
      />

      {!previewOnly && (
        <>
          <div className="search-wrap" style={{ marginTop: '2rem' }}>
            <i className="fas fa-search search-icon" />
            <input
              type="text"
              placeholder="Search repositories (e.g., 'SVD', 'Flow Matching', 'CUDA')..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All ({counts.all})</button>
            <button className={`filter-btn ${filter === 'course' ? 'active' : ''}`} onClick={() => setFilter('course')}>University Labs ({counts.course})</button>
            <button className={`filter-btn ${filter === 'ai' ? 'active' : ''}`} onClick={() => setFilter('ai')}>ML &amp; Generative AI ({counts.ai})</button>
            <button className={`filter-btn ${filter === 'systems' ? 'active' : ''}`} onClick={() => setFilter('systems')}>Systems &amp; CUDA ({counts.systems})</button>
          </div>
        </>
      )}

      <div className="bento" style={{ marginTop: previewOnly ? '2rem' : '0' }}>
        {visibleRepos.map((r, i) => <RepoCard key={r.name || i} r={r} />)}
        {!previewOnly && visibleRepos.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            No repositories found matching &ldquo;{search}&rdquo;
          </div>
        )}
      </div>

      {previewOnly && (
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button className="btn-secondary" onClick={onViewAllProjects}>
            Explore All {counts.all} Repositories &amp; 162 HF Assets <i className="fas fa-arrow-right" />
          </button>
        </div>
      )}

      {!previewOnly && (
        <>
          <h3 style={{ marginTop: '4.5rem', marginBottom: '1.2rem', color: '#fff', fontSize: '1.4rem' }}>
            <i className="fas fa-robot" style={{ color: 'var(--accent)' }} /> Hugging Face Assets (162 total)
          </h3>
          <div className="filter-tabs">
            <button className={`filter-btn ${hfFilter === 'all' ? 'active' : ''}`} onClick={() => setHfFilter('all')}>All Assets (162)</button>
            <button className={`filter-btn ${hfFilter === 'model' ? 'active' : ''}`} onClick={() => setHfFilter('model')}>Models (92)</button>
            <button className={`filter-btn ${hfFilter === 'dataset' ? 'active' : ''}`} onClick={() => setHfFilter('dataset')}>Datasets (70)</button>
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
                <div className="hf-meta">
                  <span><i className="fas fa-download" /> {h.dls}</span>
                  <span><i className="fas fa-heart" /> {h.likes}</span>
                  <span><i className="fas fa-clock" /> {h.upd}</span>
                </div>
                {h.code && <div className="hf-code">{h.code}</div>}
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
