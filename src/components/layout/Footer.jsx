// src/components/layout/Footer.jsx

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-copy">
          &copy; {new Date().getFullYear()} Mohammad Taha Majlesi · AI Systems Engineer &amp; Researcher
        </p>
        <div className="site-footer-links">
          <a href="https://github.com/tahamajs" target="_blank" rel="noreferrer">
            <i className="fab fa-github" /> GitHub
          </a>
          <a href="https://huggingface.co/tahamajs" target="_blank" rel="noreferrer">
            <i className="fas fa-robot" /> HuggingFace
          </a>
          <a href="https://hooshaai.substack.com" target="_blank" rel="noreferrer">
            <i className="fas fa-newspaper" /> Substack
          </a>
          <a href="https://linkedin.com/in/tahamajlesi" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin" /> LinkedIn
          </a>
          <a href="https://github.com/sponsors/tahamajs" target="_blank" rel="noreferrer" style={{ color: '#ea4aaa' }}>
            <i className="fas fa-heart" /> Sponsor
          </a>
          <a href="ai-policy/" style={{ color: 'var(--accent)', fontWeight: 500 }}>
            <i className="fas fa-shield-alt" /> AI Policy (TM-AIP v1.0)
          </a>
        </div>
      </div>
    </footer>
  );
}
