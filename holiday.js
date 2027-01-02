/* Holiday snow + small greeting. Turns itself off after 4 Jan 2027 (Cyprus time). */
(() => {
  const END = Date.UTC(2027, 0, 4, 22, 0, 0); // 5 Jan 2027 00:00 Cyprus
  if (Date.now() > END) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const ru = lang === 'ru';
  const accent = ru ? '163,201,238' : '217,188,120';

  // ---- greeting pill (dismissible) ----
  const NEWYEAR = Date.now() >= Date.UTC(2026, 11, 31, 22, 0, 0); // 1 Jan 2027 00:00 Cyprus
  const MSG = NEWYEAR ? {
    en: 'Happy New Year 2027!', ru: 'С Новым 2027 годом!',
    de: 'Frohes neues Jahr 2027!', es: '¡Feliz Año Nuevo 2027!',
    ja: 'あけましておめでとうございます 2027', zh: '2027 新年快乐！'
  } : {
    en: 'Merry Christmas & Happy New Year', ru: 'С наступающим Новым годом!',
    de: 'Frohe Weihnachten & ein gutes neues Jahr', es: 'Feliz Navidad y Próspero Año Nuevo',
    ja: 'メリークリスマス & よいお年を', zh: '圣诞快乐，新年快乐'
  };
  let closed = false;
  try { closed = sessionStorage.getItem('md-holiday-closed') === '1'; } catch (e) {}
  if (!closed) {
    const css = document.createElement('style');
    css.textContent = `.md-holiday{position:fixed;left:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:10px;padding:9px 12px 9px 14px;border-radius:999px;background:rgba(12,17,16,.88);border:1px solid rgba(${accent},.55);color:#f3f1ea;font:500 13px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);backdrop-filter:blur(6px)}
.md-holiday b{color:rgb(${accent});font-weight:600}.md-holiday button{all:unset;cursor:pointer;color:#9aa29e;font-size:15px;line-height:1;padding:0 2px}.md-holiday button:hover{color:#fff}
@media(max-width:600px){.md-holiday{left:10px;bottom:10px;font-size:12px}}`;
    document.head.appendChild(css);
    const pill = document.createElement('div');
    pill.className = 'md-holiday';
    pill.innerHTML = '<span>✦ <b></b></span><button type="button" aria-label="Close">×</button>';
    pill.querySelector('b').textContent = MSG[lang] || MSG.en;
    pill.querySelector('button').addEventListener('click', () => {
      pill.remove();
      try { sessionStorage.setItem('md-holiday-closed', '1'); } catch (e) {}
    });
    const add = () => document.body.appendChild(pill);
    document.body ? add() : document.addEventListener('DOMContentLoaded', add);
  }

  if (reduce) return;

  // ---- snow ----
  const start = () => {
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    let w, h, dpr, flakes = [];
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, Math.max(30, w * h / 16000)));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    };
    const mk = (anyY) => ({
      x: Math.random() * (w || innerWidth), y: anyY ? Math.random() * (h || innerHeight) : -6,
      r: 0.8 + Math.random() * 2.6, s: 0.25 + Math.random() * 0.7, d: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.5, rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 0.02
    });
    resize(); addEventListener('resize', resize);
    let last = performance.now(), running = true;
    const tick = (t) => {
      if (!running) return;
      const k = Math.min(3, (t - last) / 16.7); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.d += 0.01 * k; f.y += f.s * k; f.x += Math.sin(f.d) * 0.35 * k;
        if (f.y > h + 6) Object.assign(f, mk(false));
        if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
        f.rot += f.spin * k;
        if (f.r < 1.7) {
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.fill();
        } else {
          const L = f.r * 2.4, b = L * 0.45;
          ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
          ctx.strokeStyle = `rgba(255,255,255,${f.a})`; ctx.lineWidth = 0.9; ctx.lineCap = 'round';
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a);
            ctx.moveTo(0, 0); ctx.lineTo(ca * L, sa * L);
            const bx = ca * L * 0.55, by = sa * L * 0.55;
            ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + 0.7) * b, by + Math.sin(a + 0.7) * b);
            ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a - 0.7) * b, by + Math.sin(a - 0.7) * b);
          }
          ctx.stroke(); ctx.restore();
        }
      }
      requestAnimationFrame(tick);
    };
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(tick); }
    });
    requestAnimationFrame(tick);
  };
  document.body ? start() : document.addEventListener('DOMContentLoaded', start);
})();
