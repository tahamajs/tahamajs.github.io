// src/components/modals/TerminalModal.jsx
import { useState, useRef, useEffect } from 'react';

const COMMANDS = [
  'help', 'about', 'whoami', 'now', 'projects', 'hoosha', 'neuralops',
  'skills', 'papers', 'repos', 'hire', 'contact', 'theme',
  'quote', 'coffee', 'date', 'clear',
];

const HELP_TEXT = `Available commands:
  help        - Show this help menu
  about       - Overview of Mohammad Taha Majlesi
  now         - What I am currently building & writing
  projects    - Show selected systems & open-source projects
  hoosha      - About Hoosha AI (hoosha.page)
  neuralops   - Inspect NeuralOps attention surgery quick info
  skills      - List core technical capabilities & stack
  papers      - List published technical reports & papers
  repos       - Show featured GitHub repositories
  theme       - Toggle Warm Paper / Dark Ink color theme
  hire        - Collaboration & role inquiries
  contact     - Display contact information
  quote       - Random systems/ML engineering note
  coffee      - Brew a virtual espresso
  date        - Output current time in Tehran (UTC+3:30)
  clear       - Clear terminal history

Tip: Press Tab to autocomplete, ↑/↓ for command history, ESC to close.`;

const QUOTES = [
  '"Premature optimization is fine if you measure peak VRAM first."',
  '"Sub-quadratic attention is a marathon of correctness gates, not a sprint."',
  '"If you cannot defend every line orally, you do not own the abstraction."',
];

export default function TerminalModal({ open, onClose, onToggleTheme, beep }) {
  const [history, setHistory] = useState([
    { type: 'sys', text: 'Taha Majlesi AI Systems Shell [v2.2.0]' },
    { type: 'sys', text: 'Type "help" for available commands (projects, papers, theme, clear).' },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histCursor, setHistCursor] = useState(-1);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, open]);

  if (!open) return null;

  const handleCommand = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = histCursor === -1 ? cmdHistory.length - 1 : Math.max(0, histCursor - 1);
      setHistCursor(nextIdx);
      setInput(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histCursor === -1) return;
      const nextIdx = histCursor + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistCursor(-1);
        setInput('');
      } else {
        setHistCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = COMMANDS.find(c => c.startsWith(q));
      if (match) setInput(match);
      return;
    }

    if (e.key !== 'Enter') return;
    e.preventDefault();
    const raw = input.trim();
    const cmd = raw.toLowerCase();
    if (!cmd) return;

    beep?.(750, 'square');
    setCmdHistory(prev => [...prev, raw]);
    setHistCursor(-1);
    const newHist = [...history, { type: 'cmd', text: `taha@tahamajs:~$ ${raw}` }];

    switch (cmd) {
      case 'help':
        newHist.push({ type: 'res', text: HELP_TEXT });
        break;
      case 'about':
      case 'whoami':
        newHist.push({ type: 'res', text: 'Mohammad Taha Majlesi — Computer Engineering at University of Tehran · Founder, Hoosha AI (hoosha.page).' });
        break;
      case 'now':
        newHist.push({ type: 'res', text: 'Building: NeuralOps (PyPI) & 629-run Attention Zoo leaderboard (https://hoosha.page/leaderboard/)\nWriting:  Interactive 3D paper labs & essays (https://hoosha.page/blog/)\nTeaching: University of Tehran (AI, Graduate ML, Systems)' });
        break;
      case 'hoosha':
        newHist.push({ type: 'res', text: 'Hoosha AI — Independent open research in Attention Surgery (NeuralOps), Block Diffusion & interactive paper labs.\nSite: https://hoosha.page/  |  HF: https://huggingface.co/Hooshaai\n(Not affiliated with commercial hoosha.ai.)' });
        break;
      case 'neuralops':
        newHist.push({ type: 'res', text: 'pip install neuralops  # v2.1.0\nCorrectness-gated in-place softmax -> linear/SVD/Mamba attention surgery.\nRepo: https://github.com/tahamajs/NeuralOps' });
        break;
      case 'theme':
        onToggleTheme?.();
        newHist.push({ type: 'res', text: 'Toggled color theme (Warm Paper ↔ Dark Ink).' });
        break;
      case 'quote': {
        const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        newHist.push({ type: 'res', text: q });
        break;
      }
      case 'coffee':
        newHist.push({ type: 'res', text: '☕ Brewing espresso... done. Ready to profile CUDA kernels.' });
        break;
      case 'projects':
        newHist.push({ type: 'res', text: 'Selected Systems: NeuralOps (neuralops on PyPI), SVD & Attention Compression, Task Arithmetic Shortcut Patcher, BlockDiffuse, GSM8K GRPO vs. SFT.' });
        break;
      case 'skills':
        newHist.push({ type: 'res', text: 'Core Stack: Python, PyTorch, CUDA/Triton, C++, Java, Verilog, Hugging Face, PEFT/LoRA, TRL, Django/DRF, Docker, Linux.' });
        break;
      case 'repos':
        newHist.push({ type: 'res', text: 'Featured Repos: NeuralOps, Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic, FineTuning-4B-LLM-GSM8k-GRPO-SFT -> https://github.com/tahamajs?tab=repositories' });
        break;
      case 'papers':
        newHist.push({ type: 'res', text: 'Reports & Labs: NeuralOps Technical Report, GSM8K GRPO vs. SFT, Shortcut Learning via Task Arithmetic, and Interactive 3D Paper Labs -> https://hoosha.page/blog/' });
        break;
      case 'hire':
      case 'contact':
        newHist.push({ type: 'res', text: 'Email: tahamajlesi@ut.ac.ir | Telegram: @tahamajlesii — always happy to chat about research or projects.' });
        break;
      case 'date': {
        const now = new Date().toLocaleString('en-US', { timeZone: 'Asia/Tehran', dateStyle: 'medium', timeStyle: 'medium' });
        newHist.push({ type: 'res', text: `Tehran (IRST, UTC+3:30): ${now}` });
        break;
      }
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newHist.push({ type: 'err', text: `zsh: command not found: ${raw}. Type "help" for a list of commands.` });
    }

    setHistory(newHist);
    setInput('');
    beep?.(600, 'square');
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="cli-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Shell"
        onClick={e => {
          e.stopPropagation();
          inputRef.current?.focus();
        }}
      >
        <div className="cli-header">
          <div className="t-dots">
            <button type="button" className="t-dot r" onClick={onClose} aria-label="Close terminal" />
            <div className="t-dot y" aria-hidden="true" />
            <div className="t-dot g" aria-hidden="true" />
          </div>
          <span className="cli-title">taha@tahamajs:~ (zsh)</span>
          <button type="button" className="cli-close" onClick={onClose}>ESC</button>
        </div>

        <div className="cli-body">
          {history.map((h, i) => (
            <div key={i} className={`cli-line cli-${h.type}`}>
              <pre>{h.text}</pre>
            </div>
          ))}
          <div className="cli-input-line">
            <span className="cli-prompt">taha@tahamajs:~$</span>
            <input
              ref={inputRef}
              autoFocus
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="cli-input"
              aria-label="Terminal command input"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
