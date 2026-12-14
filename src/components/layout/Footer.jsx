// src/components/layout/Footer.jsx

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="site-footer-copy">
            &copy; {new Date().getFullYear()} Mohammad Taha Majlesi
          </p>
          <p style={{ color: '#71717a', fontSize: '.74rem', marginTop: '.2rem' }}>
            AI usage disclosure standard:{' '}
            <a href="ai-policy/" style={{ color: 'var(--muted)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              TM-AIP v1.1
            </a>
          </p>
          <p style={{ color: '#71717a', fontSize: '.72rem', marginTop: '.35rem', maxWidth: '520px', lineHeight: 1.45 }}>
            Hoosha AI is an independent open-source ML research collective (
            <a href="https://github.com/Hooshaai" target="_blank" rel="noreferrer" style={{ color: 'var(--muted)' }}>github.com/Hooshaai</a>
            {', '}
            <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer" style={{ color: 'var(--muted)' }}>huggingface.co/Hooshaai</a>
            ), unaffiliated with the commercial hoosha.ai consumer app.
          </p>
        </div>
        <div className="site-footer-links">
          <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer">
            <i className="fab fa-github" /> GitHub
          </a>
          <a href="https://huggingface.co/Hooshaai" target="_blank" rel="noreferrer">
            <i className="fas fa-robot" /> HuggingFace
          </a>
          <a href="https://hooshaai.substack.com" target="_blank" rel="noreferrer">
            <i className="fas fa-newspaper" /> Substack
          </a>
          <a href="https://linkedin.com/in/tahamajlesi" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin" /> LinkedIn
          </a>
          <a href="assets/resume.pdf" target="_blank" rel="noreferrer">
            <i className="fas fa-file-pdf" /> CV
          </a>
        </div>
      </div>
    </footer>
  );
}
