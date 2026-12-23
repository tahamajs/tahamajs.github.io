// src/components/modals/TerminalModal.jsx
import { useState, useRef, useEffect } from 'react';

const HELP_TEXT = `
Available commands:
  help        - Show this help menu
  about       - Overview of Mohammad Taha Majlesi
  projects    - Show selected systems & open-source projects
  skills      - List core technical capabilities & stack
  papers      - List published technical reports & papers
  repos       - Show featured GitHub repositories
  policy      - View AI Usage & Transparency Policy (TM-AIP v1.2)
  hire        - Collaboration & role inquiries
  contact     - Display contact information
  date        - Output current time in Tehran (UTC+3:30)
  clear       - Clear terminal history
`;

export default function TerminalModal({ open, onClose, beep }) {
  const [history, setHistory] = useState([
    { type: 'sys', text: 'Taha Majlesi AI Systems Shell [v2.4.0-release]' },
    { type: 'sys', text: 'Type "help" for available commands (projects, papers, policy, hire, clear).' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, open]);

  if (!open) return null;

  const handleCommand = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    beep?.(750, 'square');
    const newHist = [...history, { type: 'cmd', text: `taha@tahamajs:~$ ${input}` }];

    switch (cmd) {
      case 'help':
        newHist.push({ type: 'res', text: HELP_TEXT });
        break;
      case 'about':
        newHist.push({ type: 'res', text: 'Mohammad Taha Majlesi — CE @ University of Tehran · Co-Founder @ Hoosha AI.' });
        break;
      case 'projects':
        newHist.push({ type: 'res', text: 'Selected Systems: NeuralOps (neuralops on PyPI), SVD & Multimodal Surgery, Task Arithmetic Shortcut Patcher, BlockDiffuse.' });
        break;
      case 'skills':
        newHist.push({ type: 'res', text: 'Core Stack: Python, PyTorch, CUDA/Triton, C++, Java, Verilog, Hugging Face, PEFT/LoRA, TRL, Django/DRF, Docker, Linux.' });
        break;
      case 'repos':
        newHist.push({ type: 'res', text: 'Featured Repos: NeuralOps, Shortcut_Learning_Through_the_Lens_of_Task_Arithmetic, FineTuning-4B-LLM-GSM8k-GRPO-SFT -> https://github.com/tahamajs?tab=repositories' });
        break;
      case 'policy':
      case 'ai-policy':
        newHist.push({ type: 'res', text: 'TM-AIP v1.2 (AIP-0..AIP-3, +S) — Human-authored core, validation boundaries & oral defensibility -> https://tahamajlesi.me/ai-policy/' });
        break;
      case 'papers':
        newHist.push({ type: 'res', text: 'Reports & Essays: NeuralOps Technical Report, Shortcut Learning via Task Arithmetic, GRPO vs SFT, Grounded Causal Verification.' });
        break;
      case 'hire':
      case 'contact':
        newHist.push({ type: 'res', text: 'Email: tahamajlesi@ut.ac.ir | Telegram: @tahamajlesii | Open to high-impact AI Research & Systems Engineering roles.' });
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
        newHist.push({ type: 'err', text: `zsh: command not found: ${input}. Type "help" for a list of commands.` });
    }

    setHistory(newHist);
    setInput('');
    beep?.(600, 'square');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cli-modal" onClick={e => e.stopPropagation()}>
        <div className="cli-header">
          <div className="t-dots">
            <div className="t-dot r" onClick={onClose} /><div className="t-dot y" /><div className="t-dot g" />
          </div>
          <span className="cli-title">taha@tahamajs:~ (zsh)</span>
          <button className="cli-close" onClick={onClose}>ESC</button>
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
              autoFocus
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleCommand}
              className="cli-input"
            />
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
