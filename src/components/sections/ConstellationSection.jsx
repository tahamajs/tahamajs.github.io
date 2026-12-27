// src/components/sections/ConstellationSection.jsx
import { useState } from 'react';
import { CONSTELLATION } from '../../data/constants.js';
import SectionHead from '../ui/SectionHead.jsx';

const VIEW_W = 760;
const VIEW_H = 440;
const PAD_X = 96;
const PAD_Y = 58;

const EDGES = [
  { from: 'core', to: 'hoosha' },
  { from: 'core', to: 'ut' },
  { from: 'core', to: 'teias' },
  { from: 'core', to: 'neural' },
  { from: 'core', to: 'sub' },
  { from: 'core', to: 'quera' },
  { from: 'hoosha', to: 'neural' },
  { from: 'hoosha', to: 'sub', curve: -58 },
  { from: 'ut', to: 'teias', curve: 92 },
];

const TYPE_META = {
  core:     { color: 'var(--ed-olive)', label: 'Core' },
  startup:  { color: '#8b6bb8',         label: 'Industry' },
  academic: { color: '#4c8b6f',         label: 'Academic' },
  system:   { color: '#b57d2c',         label: 'Systems' },
  science:  { color: '#4d7aa8',         label: 'Research' },
  research: { color: 'var(--ed-rose)',  label: 'Writing' },
};

function getPos(node) {
  return {
    x: PAD_X + (node.x / 100) * (VIEW_W - PAD_X * 2),
    y: PAD_Y + (node.y / 100) * (VIEW_H - PAD_Y * 2),
  };
}

function buildEdgePath(a, b, curve = 0) {
  if (!curve) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * curve;
  const cy = my + (dx / len) * curve;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

export default function ConstellationSection({ beep }) {
  const [active, setActive] = useState(null);
  const activeNode = CONSTELLATION.find(n => n.id === active);

  const toggleNode = (id) => {
    setActive(prev => (prev === id ? null : id));
    beep?.();
  };

  return (
    <section id="constellation" className="section fade-up">
      <SectionHead
        tag="Knowledge Graph"
        title="Research &amp; Affiliation Constellation"
        sub="Click any node to inspect affiliations, systems work, and research vectors."
      />

      <div className="constellation-wrap">
        <div className="constellation-stage">
          <div className="constellation-hint" aria-hidden="true">
            <span>{CONSTELLATION.length} nodes · click to inspect</span>
          </div>

          <svg
            className="constellation-svg"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Interactive graph of Taha Majlesi's research affiliations and projects"
          >
            {/* Edges */}
            {EDGES.map(({ from, to, curve }, i) => {
              const a = CONSTELLATION.find(n => n.id === from);
              const b = CONSTELLATION.find(n => n.id === to);
              if (!a || !b) return null;
              const aPos = getPos(a);
              const bPos = getPos(b);
              const isActive = active === from || active === to;
              return (
                <path
                  key={i}
                  d={buildEdgePath(aPos, bPos, curve)}
                  fill="none"
                  className={`constellation-edge${isActive ? ' active' : ''}`}
                  stroke={isActive ? 'var(--ed-olive)' : undefined}
                  strokeWidth={isActive ? 2 : 1.15}
                  strokeDasharray={curve ? '4 4' : undefined}
                  style={{ transition: 'stroke 0.25s, stroke-width 0.25s, opacity 0.25s' }}
                />
              );
            })}

            {/* Nodes */}
            {CONSTELLATION.map(node => {
              const { x, y } = getPos(node);
              const meta = TYPE_META[node.type] || TYPE_META.core;
              const isActive = active === node.id;
              const isCore = node.id === 'core';
              const r = isCore ? 22 : isActive ? 15 : 11;
              const labelY = node.y < 22 ? y - r - 11 : y + r + 18;
              return (
                <g
                  key={node.id}
                  className="constellation-node"
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.desc}`}
                  aria-pressed={isActive}
                  onClick={() => toggleNode(node.id)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleNode(node.id);
                    }
                  }}
                >
                  <circle cx={x} cy={y} r={r + 12} fill="transparent" />
                  {isActive && (
                    <circle
                      cx={x}
                      cy={y}
                      r={r + 6}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth={1}
                      strokeOpacity={0.45}
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    className={isActive || isCore ? undefined : 'constellation-node-idle'}
                    fill={isActive || isCore ? meta.color : undefined}
                    stroke={meta.color}
                    strokeWidth={isActive ? 2.5 : 1.75}
                    style={{ transition: 'all 0.25s ease' }}
                  />
                  <text
                    x={x}
                    y={labelY}
                    textAnchor="middle"
                    className={isActive || isCore ? 'constellation-node-label active' : 'constellation-node-label'}
                    fill={isActive ? meta.color : undefined}
                    fontSize={isCore ? 13 : 11.5}
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight={isCore || isActive ? 600 : 500}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className={`constellation-dock${activeNode ? ' has-node' : ''}`} aria-live="polite">
          {activeNode ? (
            <div
              className="constellation-dock-card"
              style={{ borderLeftColor: (TYPE_META[activeNode.type] || TYPE_META.core).color }}
            >
              <button
                type="button"
                className="constellation-panel-close"
                onClick={() => setActive(null)}
                aria-label="Close node details"
              >
                <i className="fas fa-times" aria-hidden="true" />
              </button>
              <div
                className="constellation-panel-kicker"
                style={{ color: (TYPE_META[activeNode.type] || TYPE_META.core).color }}
              >
                {(TYPE_META[activeNode.type] || TYPE_META.core).label}
              </div>
              <h4>{activeNode.label}</h4>
              <p className="constellation-panel-desc">{activeNode.desc}</p>
            </div>
          ) : (
            <p className="constellation-dock-placeholder">
              Select any node above to inspect its role, affiliations, and scope.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
