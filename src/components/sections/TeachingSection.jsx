// src/components/sections/TeachingSection.jsx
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
    inst: 'Sharif University of Technology',
    term: 'Oct 2025 – Present',
    role: 'Teaching Assistant',
    courses: [
      {
        name: 'Compiler Programming',
        meta: 'Lexical analysis, parsing, type/semantic analysis, and code generation (SimpleLang coursework)',
        href: 'https://github.com/tahamajs/Programming_Languages_and_Compiler_Theory_course',
      },
      {
        name: 'Introduction to Programming with Python',
        meta: 'Dr. Zarei · Code reviews, problem-solving labs, and troubleshooting sessions',
      },
    ],
  },
  {
    inst: 'University of Tehran',
    term: 'Sep 2023 – Present',
    role: 'Teaching Assistant (5 Courses)',
    courses: [
      { name: 'Artificial Intelligence', meta: 'Prof. Yaghoob Zadeh & Dr. Fadaei (Oct 2025 – Present)' },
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

export default function TeachingSection() {
  return (
    <section id="teaching" className="section fade-up">
      <SectionHead
        tag="Research &amp; Teaching"
        title="Research, Industry &amp; Teaching Experience"
        sub="Verified roles across TeIAS, RIML Lab, University of Tehran, Sharif University of Technology, and Quera."
      />

      <div className="teaching-grid">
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
                  style={{ marginLeft: '.55rem', fontSize: '.76rem', fontWeight: 400, color: 'var(--muted)', textDecoration: 'underline' }}
                >
                  {item.hrefLabel || 'Link'}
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

      <div className="teaching-grid" style={{ marginTop: '1.5rem' }}>
        {TEACHING_ROLES.map((group) => (
          <div key={group.inst} className="teaching-card">
            <div className="teaching-header">
              <span className="teaching-code">{group.role}</span>
              <span className="teaching-role">{group.term}</span>
            </div>
            <h3 className="teaching-title">{group.inst}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginTop: '.25rem' }}>
              {group.courses.map((c) => (
                <div key={c.name} style={{ borderLeft: '2px solid var(--border)', paddingLeft: '.75rem' }}>
                  <div style={{ fontSize: '.9rem', color: 'var(--text)', fontWeight: 500 }}>
                    {c.name}
                    {c.href && (
                      <a href={c.href} target="_blank" rel="noreferrer" style={{ marginLeft: '.5rem', fontSize: '.76rem', color: 'var(--muted)', textDecoration: 'underline' }}>
                        Repo
                      </a>
                    )}
                  </div>
                  <div style={{ fontSize: '.78rem', color: 'var(--muted)', lineHeight: 1.5 }}>{c.meta}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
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
      </div>
    </section>
  );
}
