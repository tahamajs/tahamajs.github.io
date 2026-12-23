// src/components/sections/ContactSection.jsx
import { useState } from 'react';
import SectionHead from '../ui/SectionHead.jsx';

const CONTACTS = [
  { icon: 'fab fa-github',         href: 'https://github.com/tahamajs',         label: 'GitHub',       val: '@tahamajs',             color: 'var(--text)' },
  { icon: 'fas fa-robot',          href: 'https://huggingface.co/Hooshaai',     label: 'HuggingFace',  val: '@Hooshaai & @tahamajs', color: '#ffd21e' },
  { icon: 'fas fa-newspaper',      href: 'https://hooshaai.substack.com',       label: 'Substack',     val: 'hooshaai.substack.com', color: '#ff6719' },
  { icon: 'fab fa-linkedin-in',    href: 'https://linkedin.com/in/tahamajlesi', label: 'LinkedIn',     val: '@tahamajlesi',          color: '#0a66c2' },
  { icon: 'fab fa-telegram-plane', href: 'https://t.me/tahamajlesii',           label: 'Telegram',     val: '@tahamajlesii',         color: '#229ed9' },
  { icon: 'fab fa-x-twitter',      href: 'https://x.com/TahaMajlesi',           label: 'X / Twitter',  val: '@TahaMajlesi',          color: 'var(--text)' },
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
        title="Collaboration &amp; Inquiries"
        sub="Direct academic email and public research profiles."
      />

      <div className="contact-grid">
        <div className="contact-ctas">
          <div className="contact-cta-card primary-cta" onClick={onHire}>
            <i className="fas fa-envelope-open-text" />
            <div>
              <h4>Send a Message or Inquiry</h4>
              <p>Research collaboration, engineering roles, or academic mentoring</p>
            </div>
            <i className="fas fa-arrow-right" style={{ marginLeft: 'auto', opacity: .6 }} />
          </div>

          <a href="assets/resume.pdf" target="_blank" rel="noreferrer" className="contact-cta-card sponsor-cta">
            <i className="fas fa-file-pdf" />
            <div>
              <h4>Download Curriculum Vitae (PDF)</h4>
              <p>Sanitized public CV · University of Tehran &amp; Sharif TA records</p>
            </div>
            <i className="fas fa-arrow-right" style={{ marginLeft: 'auto', opacity: .6 }} />
          </a>

          <div className="contact-email-row">
            <div className="contact-email-display">
              <i className="fas fa-envelope" style={{ color: 'var(--accent)' }} />
              <span>tahamajlesi@ut.ac.ir</span>
            </div>
            <button className="btn-secondary contact-copy" onClick={copyEmail}>
              {copied ? <><i className="fas fa-check" style={{ color: 'var(--emerald)' }} /> Copied</> : <><i className="fas fa-copy" /> Copy</>}
            </button>
          </div>
        </div>

        <div className="contact-social-grid">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-icon" style={{ color: c.color }}>
                <i className={c.icon} />
              </div>
              <div className="contact-info">
                <span className="contact-label">{c.label}</span>
                <span className="contact-val">{c.val}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
