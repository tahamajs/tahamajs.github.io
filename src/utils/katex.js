// src/utils/katex.js
// Shared lazy loader and renderer for KaTeX equations.

let katexLoadPromise = null;

export function loadKatex() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.renderMathInElement) return Promise.resolve();
  if (katexLoadPromise) return katexLoadPromise;

  katexLoadPromise = new Promise((resolve) => {
    if (!document.querySelector('link[href*="katex.min.css"]')) {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
      document.head.appendChild(css);
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';
    script.onload = () => {
      const auto = document.createElement('script');
      auto.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js';
      auto.onload = resolve;
      auto.onerror = resolve;
      document.head.appendChild(auto);
    };
    script.onerror = resolve;
    document.head.appendChild(script);
  });

  return katexLoadPromise;
}

export function renderMath(el) {
  if (!el || typeof window === 'undefined') return Promise.resolve();
  return loadKatex().then(() => {
    if (window.renderMathInElement && el.isConnected) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    }
  });
}
