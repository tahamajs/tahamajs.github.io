// src/components/sections/ContactSection.jsx
import { useState } from 'react';
import SectionHead from '../ui/SectionHead.jsx';

const LINKS = [
  { label: 'Hoosha AI',   handle: 'hoosha.page',           href: 'https://hoosha.page/' },
  { label: 'GitHub',      handle: '@tahamajs',             href: 'https://github.com/tahamajs' },
  { label: 'PyPI',        handle: '@tahamajs',             href: 'https://pypi.org/user/tahamajs/' },
  { label: 'Hugging Face',handle: '@Hooshaai / @tahamajs', href: 'https://huggingface.co/Hooshaai' },
  { label: 'Substack',    handle: 'hooshaai.substack.com', href: 'https://hooshaai.substack.com' },
  { label: 'LinkedIn',    handle: 'in/tahamajlesi',        href: 'https://linkedin.com/in/tahamajlesi' },
  { label: 'Telegram',    handle: '@tahamajlesii',         href: 'https://t.me/tahamajlesii' },
  { label: 'X',           handle: '@TahaMajlesi',          href: 'https://x.com/TahaMajlesi' },
];

export default function ContactSection({ onHire }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('tahamajlesi@ut.ac.ir');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section fade-up">
      <SectionHead
        tag="Contact"
        title="Get in Touch"
        sub="Open to ML systems roles, research collaborations, and technical discussions."
      />

      <div className="editorial-wrap contact-wrap">
        <div className="editorial-sheet contact-sheet">
          <div className="contact-direct-row">
            <a href="mailto:tahamajlesi@ut.ac.ir" className="contact-direct-email">
              tahamajlesi@ut.ac.ir
            </a>
            <div className="contact-direct-actions">
              <button type="button" className="contact-inline-btn" onClick={copyEmail}>
                {copied ? '[copied ✓]' : '[copy]'}
              </button>
              <button type="button" className="contact-inline-btn accent" onClick={onHire}>
                [send note]
              </button>
            </div>
          </div>

          <div className="editorial-year" style={{ marginTop: '1.5rem' }}>elsewhere</div>
          <ul className="essay-list">
            {LINKS.map((l) => (
              <li key={l.label} className="essay-row">
                <a href={l.href} target="_blank" rel="noreferrer" className="essay-link">
                  {l.label}
                </a>
                <span className="essay-dots" aria-hidden="true" />
                <span className="essay-tag">{l.handle}</span>
              </li>
            ))}
          </ul>

          <div className="editorial-footer">
            <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="editorial-rss">
              [CV · PDF]
            </a>
            <span style={{ color: 'var(--muted)' }}>Tehran, IR · UTC+3:30</span>
          </div>
        </div>
      </div>
    </section>
  );
}
