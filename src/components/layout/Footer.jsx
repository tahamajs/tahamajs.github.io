// src/components/layout/Footer.jsx

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="site-footer-copy">
            &copy; {new Date().getFullYear()} Mohammad Taha Majlesi
          </p>
          <p style={{ color: 'var(--muted)', fontSize: '.78rem', marginTop: '.25rem' }}>
            All repositories and technical reports on this site follow the{' '}
            <a href="ai-policy/" style={{ color: '#e4e4e7', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              TM-AIP v1.1 AI Usage &amp; Defensibility Policy
            </a>.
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
          <a href="ai-policy/" style={{ color: 'var(--text)', fontWeight: 500 }}>
            <i className="fas fa-shield-alt" /> TM-AIP v1.1
          </a>
        </div>
      </div>
    </footer>
  );
}
