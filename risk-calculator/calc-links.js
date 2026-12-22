(() => {
  const T = {
    ru: ['Как пользоваться калькулятором ↗', '/learn/ru/risk-calculator-guide.html'],
    en: ['How to use the calculator ↗', '/learn/risk-calculator-guide.html'],
    de: ['Anleitung (Englisch) ↗', '/learn/risk-calculator-guide.html'],
    es: ['Cómo usarla (en inglés) ↗', '/learn/risk-calculator-guide.html'],
    ja: ['使い方（英語） ↗', '/learn/risk-calculator-guide.html'],
    zh: ['使用说明（英文） ↗', '/learn/risk-calculator-guide.html']
  };
  function apply() {
    const f = document.querySelector('.inside-footer'); if (!f) return;
    let a = document.getElementById('guide-link');
    if (!a) {
      a = document.createElement('a'); a.id = 'guide-link'; a.target = '_blank'; a.rel = 'noopener';
      a.addEventListener('click', () => { try { window.mdTrack && window.mdTrack('calc_guide_click'); } catch (e) {} });
      const g = document.getElementById('open-guide'); g ? g.after(a) : f.prepend(a);
    }
    const t = T[document.documentElement.lang] || T.en;
    a.textContent = t[0]; a.href = t[1];
  }
  const st = document.createElement('style');
  st.textContent = '.inside-footer{flex-wrap:wrap;gap:10px 18px}';
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded', apply);
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  apply();
})();
