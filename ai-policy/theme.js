(function () {
  var cur = 'paper';
  try {
    cur = localStorage.getItem('tm_theme') || 'paper';
  } catch (e) {}

  function apply(t) {
    document.documentElement.dataset.theme = t;
    var btn = document.getElementById('policy-theme-btn');
    var mark = document.getElementById('tm-mark');
    if (btn) btn.textContent = t === 'dark' ? 'light' : 'dark';
    if (mark) mark.style.filter = t === 'dark' ? 'none' : 'invert(1) brightness(0.15)';
  }

  // Apply immediately in <head> to avoid theme flash
  document.documentElement.dataset.theme = cur;

  function bind() {
    apply(cur);
    var btn = document.getElementById('policy-theme-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      cur = cur === 'dark' ? 'paper' : 'dark';
      try {
        localStorage.setItem('tm_theme', cur);
      } catch (e) {}
      apply(cur);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
