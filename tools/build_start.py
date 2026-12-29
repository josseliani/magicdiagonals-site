#!/usr/bin/env python3
"""Builds the hidden subscriber start page: /start/ (EN) and /start/ru/ (RU).
Not linked from the site, noindex, not in the sitemap. Link goes into the Space welcome email
and the after-payment text on Whop / lava.top."""
import html, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build_reviews as br

ROOT = br.ROOT
G = '/files/g-71ff8582ec/'
YT = 'https://www.youtube.com/watch?v='
ALERTS = 'https://t.me/+rrQdsg4OipViYzky'
ASK = 'https://t.me/josseliani'

T = {
 'en': dict(
  title='Trading Lab — start here', h1='Welcome to Trading Lab.<br><em>Everything in one place.</em>',
  lead='Guides, videos and alerts for all 5 indicators of your Magic Diagonals — Trading Lab subscription.',
  s1='Step 1 · Add the indicators',
  s1t='On TradingView open <b>Indicators</b> (top bar) → <b>Purchased</b> and add: RCC Pro, RCC Screener, RSI Retest Scalper Pro, RSI Retest Screener and Daily Options Market Map.',
  s2='Step 2 · Learn each indicator',
  rcc=('RCC Pro + RCC Screener', 'Presets for gold, indices, crypto and currencies. The screener shows all working presets and their trades on one screen.'),
  rsi=('RSI Retest Scalper Pro + RSI Retest Screener', '9 presets, Fast and Smart entries, statistics 1R–5R. The screener tracks every working stream.'),
  cme=('Daily Options Market Map', 'CME option levels, updated every trading day. Alerts near key levels come to the Telegram channel.'),
  video='▶ Video tutorial', pdf='📄 PDF guide', alerts='🔔 Alerts channel', soon='Video tutorial — coming soon',
  other='На русском:', other_v='видео', other_p='PDF',
  s3='Useful tools', tools=[('Risk calculator', '/risk-calculator/?lang=en'), ('Education articles', '/learn/'), ('Weekly NASDAQ reviews', '/reviews/')],
  s4='Questions?', s4t='Write to us on Telegram — we answer every subscriber.', ask='Message @josseliani ↗',
  switch=('Русская версия →', '/start/ru/')),
 'ru': dict(
  title='Trading Lab — с чего начать', h1='Добро пожаловать в Trading Lab.<br><em>Всё в одном месте.</em>',
  lead='Инструкции, видео и алерты для всех 5 индикаторов подписки Magic Diagonals — Trading Lab.',
  s1='Шаг 1 · Добавьте индикаторы',
  s1t='В TradingView откройте <b>Индикаторы</b> (верхняя панель) → <b>Купленные</b> и добавьте: RCC Pro, RCC Screener, RSI Retest Scalper Pro, RSI Retest Screener и Daily Options Market Map.',
  s2='Шаг 2 · Разберитесь с каждым индикатором',
  rcc=('RCC Pro + RCC Screener', 'Пресеты для золота, индексов, криптовалют и валют. Скринер показывает все рабочие пресеты и их сделки на одном экране.'),
  rsi=('RSI Retest Scalper Pro + RSI Retest Screener', '9 пресетов, входы Fast и Smart, статистика 1R–5R. Скринер следит за всеми рабочими потоками.'),
  cme=('Daily Options Market Map', 'Опционные уровни CME, обновляются каждый торговый день. Алерты у ключевых уровней приходят в Telegram-канал.'),
  video='▶ Видеоинструкция', pdf='📄 PDF-инструкция', alerts='🔔 Канал с алертами', soon='Видеоинструкция — скоро',
  other='In English:', other_v='video', other_p='PDF',
  s3='Полезное', tools=[('Калькулятор риска', '/risk-calculator/?lang=ru'), ('Статьи об обучении', '/learn/ru/'), ('Обзоры NASDAQ', '/reviews/ru/')],
  s4='Есть вопросы?', s4t='Пишите в Telegram — отвечаем каждому подписчику.', ask='Написать @josseliani ↗',
  switch=('English version →', '/start/')),
}
VID = {'en': {'rcc': 'psPBjUcx6bk', 'rsi': 'z2ugBlQB6uw'}, 'ru': {'rcc': 'CrR2-vtq7Xo', 'rsi': '13NBN0E3_uE'}}
PDF = {'en': {'rcc': 'RCC_Pro_Guide_EN.pdf', 'rsi': 'RSI_Retest_Pro_Guide_EN.pdf'}, 'ru': {'rcc': 'RCC_Pro_Guide_RU.pdf', 'rsi': 'RSI_Retest_Pro_Guide_RU.pdf'}}

CSS = """
.st-card{border:1px solid #2c3430;border-radius:14px;padding:20px 22px;margin:14px 0;background:rgba(255,255,255,.02)}
.st-card h3{margin:0 0 6px;font-size:21px}.st-card p{margin:0 0 14px;color:var(--muted)}
.st-btns{display:flex;flex-wrap:wrap;gap:10px}
.st-btns a{display:inline-flex;align-items:center;padding:10px 16px;border:1px solid var(--accent);border-radius:8px;color:#f3f1ea;text-decoration:none;font-size:15px}
.st-btns a.main{background:var(--accent);color:#0c1110;font-weight:600}
.st-btns span{padding:10px 0;color:var(--muted);font-size:15px}
.st-alt{margin-top:10px;font-size:13px;color:var(--muted)}.st-alt a{color:var(--accent)}
.st-step{margin-top:34px}.st-step h2{font-size:24px;margin:0 0 10px}
"""

def card(t, key, lang, alt):
    name, desc = t[key]
    if key == 'cme':
        btns = f'<a class="main" href="{ALERTS}" target="_blank" rel="noopener">{t["alerts"]}</a><span>{t["soon"]}</span>'
        altline = ''
    else:
        btns = (f'<a class="main" href="{YT}{VID[lang][key]}" target="_blank" rel="noopener">{t["video"]}</a>'
                f'<a href="{G}{PDF[lang][key]}" target="_blank" rel="noopener">{t["pdf"]}</a>')
        altline = (f'<p class="st-alt">{t["other"]} <a href="{YT}{VID[alt][key]}" target="_blank" rel="noopener">{t["other_v"]}</a> · '
                   f'<a href="{G}{PDF[alt][key]}" target="_blank" rel="noopener">{t["other_p"]}</a></p>')
    return f'<div class="st-card"><h3>{name}</h3><p>{desc}</p><div class="st-btns">{btns}</div>{altline}</div>'

def build():
    for lang in ('en', 'ru'):
        t, alt = T[lang], ('ru' if lang == 'en' else 'en')
        url = 'https://magicdiagonals.com/start/' + ('ru/' if lang == 'ru' else '')
        h = br.head(lang, t['title'], t['lead'], url, 'https://magicdiagonals.com/assets/rcc-tab-stats.jpg')
        h = h.replace(f'<link rel="canonical" href="{url}">', '<meta name="robots" content="noindex,nofollow">')
        h = h.replace('</style>', CSS + '</style>', 1)
        tools = ''.join(f'<a href="{u}">{n}</a>' for n, u in t['tools'])
        body = f"""
<main><p class="eyebrow">MAGIC DIAGONALS — TRADING LAB</p><h1>{t['h1']}</h1><p>{t['lead']}</p>
<div class="st-step"><h2>{t['s1']}</h2><div class="st-card"><p style="margin:0">{t['s1t']}</p></div></div>
<div class="st-step"><h2>{t['s2']}</h2>{card(t, 'rcc', lang, alt)}{card(t, 'rsi', lang, alt)}{card(t, 'cme', lang, alt)}</div>
<div class="st-step"><h2>{t['s3']}</h2><div class="st-card"><div class="st-btns">{tools}</div></div></div>
<div class="st-step"><h2>{t['s4']}</h2><div class="st-card"><p>{t['s4t']}</p><div class="st-btns"><a class="main" href="{ASK}" target="_blank" rel="noopener">{t['ask']}</a></div></div></div>
<p class="note" style="margin-top:28px"><a href="{t['switch'][1]}" style="color:var(--accent)">{t['switch'][0]}</a></p>
</main>"""
        out = ROOT / 'start' / ('ru' if lang == 'ru' else '')
        out.mkdir(parents=True, exist_ok=True)
        (out / 'index.html').write_text(h + body + br.foot(lang), encoding='utf-8')
    print('start built')

if __name__ == '__main__':
    build()
