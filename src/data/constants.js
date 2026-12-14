// src/data/constants.js — verified portfolio data aligned with resume & public profiles

export const STATS = [
  { num: '46',    label: 'Public GitHub Repos',       href: 'https://github.com/tahamajs?tab=repositories' },
  { num: '549',   label: 'GitHub Followers',          href: 'https://github.com/tahamajs' },
  { num: '170+',  label: 'Public HF Models & Datasets', href: 'https://huggingface.co/Hooshaai' },
  { num: '20',    label: 'Substack Technical Essays', href: 'https://hooshaai.substack.com' },
];

export const SKILLS = [
  {
    cat: 'Systems & GPU',
    proof: [
      { tool: 'Python / PyTorch', work: 'NeuralOps attention surgery engine (GitHub v2.4.0 / PyPI neuralops), Selective Amnesia VAE unlearning, GRPO/SFT trainers' },
      { tool: 'CUDA / Triton',    work: 'Fused warp-reduction kernels, hardware-aware attention benchmarking, UT Systems-for-AI coursework' },
      { tool: 'C++ / Verilog',    work: 'Lead TA grading suite, TCP/UDP socket servers, 5-stage pipelined ARM CPU RTL in Verilog' },
    ],
  },
  {
    cat: 'ML & Modeling',
    proof: [
      { tool: 'Transformers / Hugging Face', work: 'Rank-adaptive SVD linear attention (Hooshaai), BlockDiffuse parallel token diffusion, PEFT/LoRA pipelines' },
      { tool: 'Generative & RL',             work: 'Conditional Flow Matching, DDPM/RealNVP, GRPO fine-tuning on GSM8K, Task Arithmetic shortcut mitigation' },
      { tool: 'NLP & Evaluation',            work: 'FaithScore VLM hallucination ensemble, Persian Ganjoor NLP & Ezafe/spell correction pipelines' },
    ],
  },
  {
    cat: 'Compilers & Backend',
    proof: [
      { tool: 'Java / Compilers',            work: 'Multi-phase SimpleLang compiler (type checking, semantic analysis, IR/code generation); TA at Sharif' },
      { tool: 'Django / DRF / Celery',       work: 'Production REST APIs, Redis/Celery async queues, PostgreSQL schemas, and bootcamp training at Quera' },
      { tool: 'Docker / Linux / CI',         work: 'Reproducible research environments, GitHub Actions workflows, Nginx deployment' },
    ],
  },
];

export const TIMELINE = [
  {
    year: '2025 – Present',
    icon: 'fa-microchip',
    color: '#93c5fd',
    title: 'Co-Founder & AI Systems Researcher — Hoosha AI',
    desc: 'Building open-source foundation model tooling including NeuralOps (PyPI) attention surgery, SVD rank-adaptive linear attention checkpoints, BlockDiffuse, and technical essays on Substack.',
  },
  {
    year: 'Oct 2025 – Present',
    icon: 'fa-graduation-cap',
    color: '#c4b5fd',
    title: 'Teaching Assistant — Sharif University of Technology',
    desc: 'Compiler Programming (lexical analysis, parsing, semantic checks, code generation) and Introduction to Programming with Python under Dr. Zarei.',
  },
  {
    year: 'Jul 2025 – Feb 2026',
    icon: 'fa-flask',
    color: '#86efac',
    title: 'Research Assistant — Tehran Institute for Advanced Studies (TeIAS)',
    desc: 'Investigated internal transformer attention mechanisms for LLM explainability, built time-series forecasting models for crypto markets, and engineered academic AI tooling.',
  },
  {
    year: 'Jun 2025 – Oct 2025',
    icon: 'fa-shield-alt',
    color: '#f59e0b',
    title: 'Research Assistant — Robust & Interpretable ML Lab (RIML)',
    desc: 'Conducted research on robustness and interpretability in deep learning models under the supervision of Dr. Rohban and Dr. Jafari.',
  },
  {
    year: 'Sep 2023 – Present',
    icon: 'fa-chalkboard-teacher',
    color: '#93c5fd',
    title: 'Teaching Assistant (Multiple Courses) — University of Tehran',
    desc: 'Artificial Intelligence (Prof. Yaghoob Zadeh, Dr. Fadaei), Graduate Machine Learning (Dr. Aboalghasemi, Dr. Arrabi), Lead TA for Advanced C++ (Prof. Ramtin Khosravi), Computing Systems (Prof. Moradi, Prof. Hashemi), and Fundamentals (Prof. Dousti).',
  },
  {
    year: 'Jul 2023 – Dec 2023',
    icon: 'fa-code',
    color: '#86efac',
    title: 'Django Software Engineer Intern — Quera',
    desc: 'Engineered scalable Django REST APIs, Celery/Redis async workers, Docker/Nginx deployments, and bootcamp curriculum in Python and Django.',
  },
  {
    year: 'Sep 2022 – Present',
    icon: 'fa-university',
    color: '#e4e4e7',
    title: 'B.Sc. in Computer Engineering — University of Tehran',
    desc: 'GPA 18.0 / 20. Coursework across Deep Generative Models, Large Language Models, Deep Reinforcement Learning (Sharif), System 2 AI, Machine Learning, and Computer Vision.',
  },
];

export const CONSTELLATION = [
  { id: 'core',     label: 'Taha Majlesi',   type: 'core',     x: 50, y: 50, desc: 'B.Sc. Computer Engineering @ University of Tehran · Co-Founder @ Hoosha AI' },
  { id: 'hoosha',   label: 'Hoosha AI',      type: 'startup',  x: 24, y: 28, desc: 'Open-source attention surgery, SVD linear attention checkpoints, and BlockDiffuse on Hugging Face.' },
  { id: 'ut',       label: 'Univ. of Tehran',type: 'academic', x: 75, y: 28, desc: 'B.Sc. Computer Engineering (Sep 2022–Present, GPA 18.0/20) & multi-course TA since Sep 2023.' },
  { id: 'sharif',   label: 'Sharif Univ.',   type: 'academic', x: 78, y: 72, desc: 'Teaching Assistant for Compiler Programming and Python under Dr. Zarei (Oct 2025–Present).' },
  { id: 'teias',    label: 'TeIAS & RIML',   type: 'science',  x: 22, y: 72, desc: 'Research Assistant in LLM explainability (TeIAS) and robust/interpretable ML (RIML Lab, Dr. Rohban & Dr. Jafari).' },
  { id: 'neural',   label: 'NeuralOps',      type: 'system',   x: 50, y: 16, desc: 'Correctness-gated platform for in-place attention surgery, compression, and hardware benchmarking (PyPI).' },
  { id: 'sub',      label: 'Substack (20)',  type: 'research', x: 50, y: 84, desc: '20 technical deep-dives covering linear attention, GRPO variants, Helion GPU kernels, and causal verification.' },
  { id: 'quera',    label: 'Quera (Intern)', type: 'startup',  x: 12, y: 50, desc: 'Django REST Framework, Celery/Redis async processing, and Docker/Nginx deployment (2023).' },
];

export const CMD_ITEMS = [
  { text: 'Go to Overview',                       icon: 'fas fa-home',         id: 'overview' },
  { text: 'Browse All Projects & HF Assets',      icon: 'fas fa-cubes',        id: 'projects' },
  { text: 'Read Reports & Technical Writing',     icon: 'fas fa-scroll',       id: 'papers' },
  { text: 'Explore Simulations & Stack',          icon: 'fas fa-flask',        id: 'lab' },
  { text: 'View Photos & Moments',                icon: 'fas fa-camera-retro', id: 'photos' },
  { text: 'Contact & Collaboration',              icon: 'fas fa-paper-plane',  id: 'contact' },
  { text: 'Open Interactive CLI Shell (⌘J)',      icon: 'fas fa-terminal',     id: 'cli' },
  { text: 'AI Usage Policy (TM-AIP v1.1)',        icon: 'fas fa-shield-alt',   id: 'aiPolicy' },
  { text: 'Download Resume PDF',                  icon: 'fas fa-file-pdf',     id: 'resume' },
  { text: 'Open GitHub (@tahamajs)',              icon: 'fab fa-github',       id: 'github' },
  { text: 'View HuggingFace (@Hooshaai)',         icon: 'fas fa-robot',        id: 'hf' },
  { text: 'Read Substack Technical Essays',       icon: 'fas fa-newspaper',    id: 'substack' },
  { text: 'Open LinkedIn (@tahamajlesi)',         icon: 'fab fa-linkedin',     id: 'linkedin' },
  { text: 'Email (tahamajlesi@ut.ac.ir)',         icon: 'fas fa-envelope',     id: 'email' },
];

export const HIGHLIGHTS = [
  'UNIVERSITY OF TEHRAN CE',
  'HOOSHA AI RESEARCH',
  'NEURALOPS (PYPI)',
  'SVD LINEAR ATTENTION',
  'UT & SHARIF TA',
  'TEIAS & RIML LAB',
];
