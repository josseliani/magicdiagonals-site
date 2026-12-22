(() => {
  const T = {
    ru: ['Как пользоваться', '/learn/ru/risk-calculator-guide.html', '← На главную', '/ru'],
    en: ['How to use', '/learn/risk-calculator-guide.html', '← Main page', '/'],
    de: ['Anleitung (EN)', '/learn/risk-calculator-guide.html', '← Startseite', '/de.html'],
    es: ['Cómo usarla (EN)', '/learn/risk-calculator-guide.html', '← Inicio', '/es.html'],
    ja: ['使い方（英語）', '/learn/risk-calculator-guide.html', '← ホーム', '/ja.html'],
    zh: ['使用说明（英文）', '/learn/risk-calculator-guide.html', '← 首页', '/zh.html']
  };
  const st = document.createElement('style');
  st.textContent = '.tabs{flex-wrap:wrap;gap:6px}.tabs button,.tabs .tab-link{padding:5px 9px;font-size:12px;border-radius:999px;line-height:1.3}' +
    '.tabs .tab-link{border:1px solid var(--line);color:var(--muted);text-decoration:none;display:inline-flex;align-items:center}.tabs .tab-link:hover{color:var(--text,#fff);border-color:var(--accent)}' +
    '#open-guide{display:none!important}.inside-footer{align-items:center}';
  document.head.appendChild(st);
  function apply() {
    const t = T[document.documentElement.lang] || T.en;
    const nav = document.querySelector('.tabs');
    if (nav) {
      let a = document.getElementById('tab-learn');
      if (!a) {
        a = document.createElement('a'); a.id = 'tab-learn'; a.className = 'tab-link'; a.target = '_blank'; a.rel = 'noopener';
        a.addEventListener('click', () => { try { window.mdTrack && window.mdTrack('calc_guide_click'); } catch (e) {} });
        nav.appendChild(a);
      }
      a.textContent = t[0]; a.href = t[1];
    }
    const f = document.querySelector('.inside-footer');
    if (f) {
      let h = document.getElementById('home-link');
      if (!h) {
        h = document.createElement('a'); h.id = 'home-link';
        h.addEventListener('click', () => { try { window.mdTrack && window.mdTrack('calc_home_click'); } catch (e) {} });
        f.prepend(h);
      }
      h.textContent = t[2]; h.href = t[3];
    }
  }
  document.addEventListener('DOMContentLoaded', apply);
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  apply();
})();
