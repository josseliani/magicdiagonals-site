(() => {
  const T = {
    ru: ['Бесплатный Telegram-канал Indicator Labs.', 'Новые индикаторы и обновления, настройки, сигналы по опционным уровням CME и другое полезное для трейдера.', 'Подписаться →', 'https://t.me/indicatorlabJ'],
    en: ['Free Telegram channel.', 'New indicators and updates, settings tips, CME options-level signals and more useful for traders.', 'Join →', 'https://t.me/magicdiagonals'],
    de: ['Kostenloser Telegram-Kanal.', 'Neue Indikatoren und Updates, Einstellungstipps, Signale an CME-Optionsniveaus und mehr für Trader.', 'Beitreten →', 'https://t.me/magicdiagonals'],
    es: ['Canal de Telegram gratuito.', 'Nuevos indicadores y novedades, ajustes, señales en niveles de opciones CME y más para traders.', 'Unirse →', 'https://t.me/magicdiagonals'],
    ja: ['無料の Telegram チャンネル', '新しいインジケーターと更新情報、設定のヒント、CME オプションレベルのシグナルなど、トレーダーに役立つ情報。', '参加する →', 'https://t.me/magicdiagonals'],
    zh: ['免费 Telegram 频道', '新指标与更新、设置技巧、CME 期权价位信号以及更多交易者实用内容。', '加入 →', 'https://t.me/magicdiagonals']
  };
  const css = document.createElement('style');
  css.textContent = '.tg-card{display:flex;gap:14px;align-items:center;margin-top:14px;padding:14px 16px;border:1px solid rgba(127,168,203,.55);border-radius:14px;background:rgba(127,168,203,.08);text-decoration:none;color:inherit}.tg-card[hidden]{display:none}.tg-card .tg-i{font-size:24px;line-height:1}.tg-card b{display:block;font-size:14.5px;margin-bottom:2px}.tg-card small{display:block;font-size:13px;opacity:.82;line-height:1.4}.tg-card .tg-go{margin-left:auto;white-space:nowrap;font-weight:bold;font-size:14px;color:#9fc2e3}@media(max-width:480px){.tg-card{flex-wrap:wrap}.tg-card .tg-go{margin-left:38px}}';
  document.head.append(css);
  const a = document.createElement('a');
  a.className = 'tg-card'; a.hidden = true; a.target = '_blank'; a.rel = 'noopener';
  a.innerHTML = '<span class="tg-i">📊</span><span><b></b><small></small></span><span class="tg-go"></span>';
  const fill = () => {
    const l = (document.documentElement.lang || 'en').slice(0, 2);
    const t = T[l] || T.en;
    a.querySelector('b').textContent = t[0]; a.querySelector('small').textContent = t[1];
    a.querySelector('.tg-go').textContent = t[2]; a.href = t[3];
    a.dataset.channel = l === 'ru' ? 'ru' : 'en';
  };
  const anchor = document.getElementById('safe-card') || document.getElementById('result-card');
  if (!anchor) return;
  anchor.after(a); fill();
  new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  const reveal = () => {
    if (!a.hidden) return;
    a.hidden = false;
    try { window.mdTrack && window.mdTrack('calc_telegram_shown', { channel: a.dataset.channel }); } catch {}
  };
  const form = document.getElementById('form');
  if (form) { form.addEventListener('input', reveal); form.addEventListener('change', reveal); }
  document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', reveal));
  a.addEventListener('click', () => { try { window.mdTrack && window.mdTrack('calc_telegram_click', { channel: a.dataset.channel }); } catch {} });
})();
