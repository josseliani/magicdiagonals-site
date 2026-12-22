#!/usr/bin/env python3
"""Builds the Education articles (/learn/ and /learn/ru/) from tools/learn/{en,ru}/*.txt.

Same text format as the weekly reviews (see build_reviews.py), meta keys:
  title, slug, order (1 = first in the list), tag, summary, date
Links: [text](url). Images: @img /learn/img/file.jpg
Run build_reviews.py afterwards to refresh sitemap.xml.
"""
import html, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build_reviews as br

ROOT = br.ROOT
SRC = ROOT / 'tools' / 'learn'
T = {
 'en': dict(crumb='Education', idx_title='Trading education: risk, statistics, position size | Magic Diagonals',
   idx_desc='Short practical articles: win rate and Profit Factor, MT5 symbol specifications, position size and risk calculator.',
   h1='Trading education: <em>the basics we use every day</em>',
   p='Short practical articles on risk, statistics and position size — the same rules we use in our indicators and weekly reviews.',
   read='Read →', all='All articles', other=('Русская версия', '/learn/ru/'), calc='Open the free risk calculator ↗', reviews='Weekly NASDAQ reviews →'),
 'ru': dict(crumb='Обучение', idx_title='Обучение трейдингу: риск, статистика, размер позиции | Magic Diagonals',
   idx_desc='Короткие практические статьи: win rate и профит-фактор, спецификация инструмента в MT5, размер позиции и калькулятор риска.',
   h1='Обучение: <em>основы, которыми мы пользуемся каждый день</em>',
   p='Короткие практические статьи о риске, статистике и размере позиции — те же правила, что в наших индикаторах и еженедельных обзорах.',
   read='Читать →', all='Все статьи', other=('English version', '/learn/'), calc='Открыть бесплатный калькулятор риска ↗', reviews='Еженедельные обзоры NASDAQ →'),
}

def build():
    for lang in ('en', 'ru'):
        t, l = T[lang], br.L[lang]
        out = ROOT / 'learn' / ('ru' if lang == 'ru' else '')
        out.mkdir(parents=True, exist_ok=True)
        base = 'https://magicdiagonals.com/learn/' + ('ru/' if lang == 'ru' else '')
        arts = sorted((br.parse(p) for p in (SRC / lang).glob('*.txt')), key=lambda a: int(a[0]['order']))
        for m, body in arts:
            url = base + m['slug'] + '.html'
            others = ''.join(f'<a href="{o["slug"]}.html">{html.escape(o["title"])}</a>' for o, _ in arts if o['slug'] != m['slug'])
            page = br.head(lang, m['title'] + ' | Magic Diagonals', m['summary'], url, 'https://magicdiagonals.com/learn/img/spec-xauusd.jpg') + f"""
<main><p class="eyebrow"><a href="./">{t['crumb']}</a> · {html.escape(m['tag'])}</p>
<h1>{html.escape(m['title'])}</h1>
<p class="meta"><span>josseliani · Magic Diagonals</span></p>
{br.render_body(body)}
<div class="cta"><div class="cta-row"><a class="button" href="/risk-calculator/?lang={lang}">{t['calc']}</a><a class="outline" href="{'/reviews/ru/' if lang == 'ru' else '/reviews/'}">{t['reviews']}</a><a class="outline" href="{l['tg']}">Telegram ↗</a></div></div>
<div class="more"><p class="eyebrow">{t['all']}</p>{others}</div>
<p class="note"><a href="{t['other'][1]}{m['slug']}.html" style="color:var(--accent)">{t['other'][0]} →</a></p>
</main>""" + br.foot(lang)
            (out / (m['slug'] + '.html')).write_text(page, encoding='utf-8')
        cards = ''.join(f'<a class="card" href="{m["slug"]}.html"><img loading="lazy" src="{m["thumb"]}" alt=""><div><h3>{html.escape(m["title"])}</h3><p>{html.escape(m["summary"])}</p></div></a>' for m, _ in arts)
        idx = br.head(lang, t['idx_title'], t['idx_desc'], base, 'https://magicdiagonals.com/learn/img/spec-xauusd.jpg') + f"""
<main><p class="eyebrow">{t['crumb']}</p><h1>{t['h1']}</h1><p>{t['p']}</p>{cards}
<p class="note" style="margin-top:28px"><a href="{t['other'][1]}" style="color:var(--accent)">{t['other'][0]} →</a></p></main>""" + br.foot(lang)
        (out / 'index.html').write_text(idx, encoding='utf-8')
    print('learn built')

if __name__ == '__main__':
    build()
