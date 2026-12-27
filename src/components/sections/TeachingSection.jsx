// src/components/sections/TeachingSection.jsx
import { useState } from 'react';
import SectionHead from '../ui/SectionHead.jsx';

const RESEARCH_AND_ENGINEERING = [
  {
    code: 'Research Assistant',
    role: 'Jul 2025 – Feb 2026',
    title: 'Tehran Institute for Advanced Studies (TeIAS)',
    inst: 'Tehran, Iran',
    desc: 'Conducted research on Large Language Model (LLM) explainability via internal attention mechanisms, developed time-series cryptocurrency market models, and built research automation tooling.',
    topics: ['LLM Explainability', 'Attention Mechanics', 'Time-Series Modeling'],
    href: 'https://huggingface.co/datasets/tahamajs/bitcoin-individual-news-dataset',
    hrefLabel: 'HF Dataset',
  },
  {
    code: 'Research Assistant',
    role: 'Jun 2025 – Oct 2025',
    title: 'Robust & Interpretable Machine Learning Lab (RIML)',
    inst: 'Supervised by Dr. Rohban & Dr. Jafari',
    desc: 'Researched robustness, shortcut learning, and interpretability in deep neural architectures under Dr. Mohammad Hossein Rohban and Dr. Jafari.',
    topics: ['Robustness', 'Interpretability', 'Shortcut Mitigation'],
    href: 'https://github.com/tahamajs/Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic',
    hrefLabel: 'Code',
  },
  {
    code: 'Software Engineer Intern',
    role: 'Jul 2023 – Dec 2023',
    title: 'Quera',
    inst: 'Tehran, Iran',
    desc: 'Engineered scalable Django REST Framework (DRF) APIs with Celery/Redis asynchronous workers, Docker/Nginx deployments, and bootcamp instructional material.',
    topics: ['Django REST', 'Celery & Redis', 'Docker & Nginx'],
    href: 'https://github.com/tahamajs/Course-Selection-System_Project',
    hrefLabel: 'Code',
  },
];

const TEACHING_ROLES = [
  {
    inst: 'University of Tehran',
    term: 'Sep 2023 – Present',
    role: 'Teaching Assistant (5 Courses)',
    courses: [
      { name: 'Artificial Intelligence', meta: 'Prof. Yaghoob Zadeh & Dr. Fadaei (Oct 2025 – Present)', href: 'https://github.com/tahamajs/Artificial_Intelligence_Projects' },
      { name: 'Machine Learning (Graduate)', meta: 'Dr. Aboalghasemi & Dr. Arrabi (Sep 2025 – Oct 2025)', href: 'https://github.com/tahamajs/machine_learning_course' },
      { name: 'Advanced Programming (C++) — Lead TA', meta: 'Prof. Ramtin Khosravi · Designed assignments & automated Python test-case grader', href: 'https://ap-ece-ut.github.io/ta' },
      { name: 'Introduction to Computing Systems & Programming', meta: 'Prof. Hadi Moradi & Prof. Mahmoud Reza Hashemi' },
      { name: 'Fundamentals of Programming', meta: 'Prof. Mohammad Javad Dousti' },
    ],
  },
];

const COURSE_PORTALS = [
  { code: 'ACAD', title: 'Advanced Real-Time & Embedded Systems', href: 'https://tahamajlesi.me/ACAD/', note: 'UT · CPS' },
  { code: 'DOL',  title: 'Distributed Optimization & Learning',    href: 'https://tahamajlesi.me/DOL/',  note: 'UT · Graduate' },
  { code: 'ACM',  title: 'Advanced Computer Mathematics',          href: 'https://tahamajlesi.me/ACM/',  note: 'UT · Fall 1404' },
  { code: 'ACN',  title: 'Advanced Computer Networks',             href: 'https://tahamajlesi.me/ACN/',  note: 'UT · Graduate' },
];

const COURSEWORK_REPOS = [
  { code: 'LLM',   title: 'Large Language Models — Final Project & Course', href: 'https://github.com/tahamajs/LLM_UT_FINAL_PROJECT',                             note: 'UT' },
  { code: 'DGM',   title: 'Deep Generative Models',                          href: 'https://github.com/tahamajs/Deep_Generative_models_course',                      note: 'UT · Graduate' },
  { code: 'NLP',   title: 'Natural Language Processing Projects',            href: 'https://github.com/tahamajs/Natural-Language-Processing-Projects',               note: 'UT' },
  { code: 'DL',    title: 'Deep Learning Assignments',                       href: 'https://github.com/tahamajs/DeepLearning_Assignments',                           note: 'UT' },
  { code: 'TAI',   title: 'Trustworthy AI Course Assignments',               href: 'https://github.com/tahamajs/Trustworthy_AI_Course_Assignments',                  note: 'UT' },
  { code: 'S2AI',  title: 'System 2 in AI Assignments',                      href: 'https://github.com/tahamajs/Systems_2_in_AI__Course_Assignments',                note: 'UT' },
  { code: 'ML',    title: 'Machine Learning Course',                         href: 'https://github.com/tahamajs/machine_learning_course',                            note: 'UT · Graduate' },
  { code: 'OS',    title: 'Operating Systems Lab (Modified xv6)',            href: 'https://github.com/tahamajs/xv6-Modified_OS_Lab_Projects',                       note: 'UT' },
  { code: 'CA',    title: 'Computer Architecture Projects (Verilog)',        href: 'https://github.com/tahamajs/Computer_Architecture_Projects',                     note: 'UT' },
  { code: 'COMP',  title: 'Programming Languages & Compiler Theory',         href: 'https://github.com/tahamajs/Programming_Languages_and_Compiler_Theory_course',   note: 'UT' },
  { code: 'SE2',   title: 'Software Engineering II',                         href: 'https://github.com/tahamajs/SE2_UT',                                             note: 'UT' },
  { code: 'AP',    title: 'Advanced Programming Projects (C++)',             href: 'https://github.com/tahamajs/Advanced_programming_Projects',                      note: 'UT' },
];

export default function TeachingSection() {
  const [showAllCourses, setShowAllCourses] = useState(false);
  const visibleRepos = showAllCourses ? COURSEWORK_REPOS : COURSEWORK_REPOS.slice(0, 4);
  const hiddenCount = COURSEWORK_REPOS.length - 4;

  return (
    <section id="teaching" className="section fade-up">
      <SectionHead
        tag="Research &amp; Teaching"
        title="Research, Industry &amp; Teaching Experience"
        sub="Verified roles across TeIAS, RIML Lab, University of Tehran, and Quera."
      />

      <div className="teaching-grid teaching-grid-3">
        {RESEARCH_AND_ENGINEERING.map((item) => (
          <div key={item.title} className="teaching-card">
            <div className="teaching-header">
              <span className="teaching-code">{item.code}</span>
              <span className="teaching-role">{item.role}</span>
            </div>
            <h3 className="teaching-title">
              {item.title}
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-proof-link"
                >
                  {`[${item.hrefLabel || 'Link'} ↗]`}
                </a>
              )}
            </h3>
            <div className="teaching-inst">{item.inst}</div>
            <p className="teaching-desc">{item.desc}</p>
            <div className="teaching-topics">
              {item.topics.map(t => (
                <span key={t} className="teaching-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="teaching-grid teaching-grid-2" style={{ marginTop: '1.25rem' }}>
        {TEACHING_ROLES.map((group) => (
          <div key={group.inst} className="teaching-card">
            <div className="teaching-header">
              <span className="teaching-code">{group.role}</span>
              <span className="teaching-role">{group.term}</span>
            </div>
            <h3 className="teaching-title">{group.inst}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem', marginTop: '.25rem' }}>
              {group.courses.map((c) => (
                <div key={c.name} style={{ borderLeft: '2px solid var(--border)', paddingLeft: '.75rem' }}>
                  <div style={{ fontSize: '.9rem', color: 'var(--text)', fontWeight: 500 }}>
                    {c.name}
                    {c.href && (
                      <a href={c.href} target="_blank" rel="noreferrer" className="inline-proof-link">
                        [repo ↗]
                      </a>
                    )}
                  </div>
                  <div style={{ fontSize: '.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>{c.meta}</div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="teaching-card">
          <div className="teaching-header">
            <span className="teaching-code">Education</span>
            <span className="teaching-role">Sep 2022 – Present</span>
          </div>
          <h3 className="teaching-title">B.Sc. Computer Engineering</h3>
          <div className="teaching-inst">University of Tehran &middot; GPA 18.0 / 20</div>
          <p className="teaching-desc">
            Focus in machine learning systems, deep generative models, large language models, reinforcement learning, computer architecture, and distributed optimization.
          </p>
          <div className="teaching-topics">
            <span className="teaching-tag">Deep Generative Models</span>
            <span className="teaching-tag">LLMs &amp; RL</span>
            <span className="teaching-tag">Systems &amp; Compilers</span>
            <span className="teaching-tag">Computer Vision</span>
          </div>
        </div>
      </div>
      <div className="editorial-sheet" style={{ marginTop: '1.5rem', maxWidth: '100%', padding: '1.35rem 1.6rem' }}>
        <div className="editorial-year" style={{ marginTop: 0, marginBottom: '0.6rem' }}>Course Portals &amp; Notes</div>
        <ul className="essay-list">
          {COURSE_PORTALS.map((c) => (
            <li key={c.code} className="essay-row">
              <a href={c.href} target="_blank" rel="noreferrer" className="essay-link">
                {c.title}
              </a>
              <span className="essay-tag">{c.code}</span>
              <span className="essay-dots" aria-hidden="true" />
              <span className="essay-date">{c.note}</span>
            </li>
          ))}
        </ul>

        <div className="editorial-year" style={{ marginTop: '1.4rem', marginBottom: '0.6rem' }}>Selected University Coursework &amp; Lab Repos</div>
        <ul className="essay-list">
          {visibleRepos.map((c) => (
            <li key={c.code} className="essay-row">
              <a href={c.href} target="_blank" rel="noreferrer" className="essay-link">
                {c.title}
              </a>
              <span className="essay-tag">{c.code}</span>
              <span className="essay-dots" aria-hidden="true" />
              <span className="essay-date">{c.note}</span>
            </li>
          ))}
        </ul>
        {hiddenCount > 0 && (
          <div className="editorial-footer" style={{ marginTop: '0.85rem', paddingTop: '0.7rem' }}>
            <button
              type="button"
              className="contact-inline-btn"
              onClick={() => setShowAllCourses(v => !v)}
            >
              {showAllCourses ? '[show fewer]' : `[show ${hiddenCount} more]`}
            </button>
            <a
              href="https://github.com/tahamajs?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="editorial-rss"
            >
              [all repos ↗]
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
