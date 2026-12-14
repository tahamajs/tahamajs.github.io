// src/components/sections/HeroSection.jsx
import { useState, useEffect } from 'react';
import { TAGS, STATS } from '../../data/constants.js';
import { useTehranClock } from '../../hooks/index.js';

const FOCUS_DOMAINS = [
  'Flow Matching & Continuous Normalizing Flows',
  'First-Principles CUDA 12 & 4D Parallelism',
  'GRPO LLM Alignment & Mathematical Reasoning',
  'SVD Rank-r Linear Attention (6× Less VRAM)',
  '162 Open Hugging Face Models & Benchmarks',
];

function TehranClock() {
  const time = useTehranClock();
  return (
    <div className="hero-clock">
      Tehran: <b>{time}</b> (UTC+3:30) &nbsp;·&nbsp;
      <span className="status-green">Available for Research &amp; Systems Roles</span>
    </div>
  );
}

export default function HeroSection({ onHire, setSearch, onOpenProjects, onOpenTerminal }) {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx(prev => (prev + 1) % FOCUS_DOMAINS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section id="about" className="hero">
        <div className="hero-inner fade-up">
          <div className="avatar-wrap">
            <div className="avatar-ring" />
            <img
              src="assets/avatar.jpg"
              alt="Mohammad Taha Majlesi"
              className="avatar-img"
              width="126"
              height="126"
              decoding="async"
            />
          </div>

          <div className="hero-badge">
            <span className="dot" />
            Co-Founder &amp; AI Architect @ Hoosha AI · University of Tehran
          </div>

          <TehranClock />

          <h1 className="hero-title">
            Mohammad Taha Majlesi
            <br />
            <span className="gradient-text">AI Systems Engineer &amp; Researcher</span>
          </h1>

          <div
            className="hero-focus-rotator"
            onClick={() => setFocusIdx(p => (p + 1) % FOCUS_DOMAINS.length)}
            title="Click to cycle research domains"
          >
            <span className="focus-rotator-label">Focus</span>
            <span className="focus-rotator-val">{FOCUS_DOMAINS[focusIdx]}</span>
          </div>

          <p className="hero-subtitle">
            Building scalable AI systems, distributed GPU infrastructure, and generative models.
            Co-Founder of <b>Hoosha AI</b> · <b>17.1k+ LinkedIn community</b> ·
            CE at <b>University of Tehran</b> · Compiler Construction TA at <b>Sharif University</b>.
          </p>

          <div className="tag-cloud">
            {TAGS.map(tag => (
              <button
                key={tag}
                className="tag-pill"
                onClick={() => {
                  setSearch(tag);
                  onOpenProjects();
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onHire}>
              <i className="fas fa-briefcase" /> Hire / Collaborate
            </button>
            <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fas fa-file-pdf" /> Resume PDF
            </a>
            <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer" className="btn-secondary">
              <i className="fab fa-github" /> GitHub (@tahamajs)
            </a>
            <a href="ai-policy/" className="btn-secondary">
              <i className="fas fa-shield-alt" /> AI Policy
            </a>
            <button className="btn-secondary" onClick={onOpenTerminal} title="Interactive Shell (⌘J)">
              <i className="fas fa-terminal" /> CLI
            </button>
          </div>

          <div className="social-row">
            {[
              ['fab fa-github', 'https://github.com/tahamajs', 'GitHub'],
              ['fas fa-robot', 'https://huggingface.co/tahamajs', 'HuggingFace'],
              ['fab fa-linkedin-in', 'https://linkedin.com/in/tahamajlesi', 'LinkedIn 17.1k'],
              ['fas fa-newspaper', 'https://hooshaai.substack.com', 'Substack'],
              ['fab fa-telegram', 'https://t.me/tahamajlesii', 'Telegram'],
              ['fas fa-heart', 'https://github.com/sponsors/tahamajs', 'Sponsor'],
              ['fas fa-envelope', 'mailto:tahamajlesi@ut.ac.ir', 'Email'],
            ].map(([ic, href, lbl]) => (
              <a
                key={lbl}
                href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noreferrer"
                className={`social-btn${lbl === 'Sponsor' ? ' social-sponsor' : ''}`}
                aria-label={lbl}
                title={lbl}
              >
                <i className={ic} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="stats-bar">
        {STATS.map(s => (
          <div key={s.label} className="stat-cell">
            <span className="stat-num">{s.num}</span>
            <span className="stat-lbl">{s.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
