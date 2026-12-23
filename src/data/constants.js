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
    year: '2025 – present',
    title: 'Hoosha AI (open-source collective)',
    desc: 'Built NeuralOps (PyPI) for attention surgery, trained SVD rank-adaptive linear attention and BlockDiffuse checkpoints, and published technical notes on Substack.',
  },
  {
    year: 'oct 2025 – present',
    title: 'Teaching Assistant, Sharif University of Technology',
    desc: 'Compiler Programming (lexing, parsing, semantic checks, code generation) and Python under Dr. Zarei.',
  },
  {
    year: 'jul 2025 – feb 2026',
    title: 'Research Assistant, TeIAS',
    desc: 'Studied transformer attention internals for LLM explainability and built time-series forecasting pipelines for crypto markets.',
  },
  {
    year: 'jun 2025 – oct 2025',
    title: 'Research Assistant, RIML Lab',
    desc: 'Worked on deep learning robustness, interpretability, and shortcut mitigation under Dr. Rohban and Dr. Jafari.',
  },
  {
    year: 'sep 2023 – present',
    title: 'Teaching Assistant, University of Tehran',
    desc: 'AI, Graduate ML, Lead TA for Advanced C++, Computing Systems, and Programming Fundamentals.',
  },
  {
    year: 'jul 2023 – dec 2023',
    title: 'Backend Intern, Quera',
    desc: 'Built Django REST APIs, Celery/Redis workers, and Docker/Nginx deployments; wrote Python/Django bootcamp material.',
  },
  {
    year: 'sep 2022 – present',
    title: 'B.Sc. Computer Engineering, University of Tehran',
    desc: 'GPA 18.0/20. Coursework in deep generative models, LLMs, reinforcement learning, systems, and computer vision.',
  },
];

export const CONSTELLATION = [
  { id: 'core',     label: 'Taha Majlesi',   type: 'core',     x: 50, y: 50, desc: 'B.Sc. Computer Engineering @ University of Tehran · Open-source ML systems' },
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
  { text: 'AI Usage Policy (TM-AIP v1.2)',        icon: 'fas fa-shield-alt',   id: 'aiPolicy' },
  { text: 'Download Resume PDF',                  icon: 'fas fa-file-pdf',     id: 'resume' },
  { text: 'Open GitHub (@tahamajs)',              icon: 'fab fa-github',       id: 'github' },
  { text: 'View HuggingFace (@Hooshaai)',         icon: 'fas fa-robot',        id: 'hf' },
  { text: 'Read Substack Technical Essays',       icon: 'fas fa-newspaper',    id: 'substack' },
  { text: 'Open LinkedIn (@tahamajlesi)',         icon: 'fab fa-linkedin',     id: 'linkedin' },
  { text: 'Email (tahamajlesi@ut.ac.ir)',         icon: 'fas fa-envelope',     id: 'email' },
];

export const HIGHLIGHTS = [
  'UNIVERSITY OF TEHRAN CE',
  'OPEN-SOURCE ML',
  'NEURALOPS (PYPI)',
  'SVD LINEAR ATTENTION',
  'UT & SHARIF TA',
  'TEIAS & RIML LAB',
];
