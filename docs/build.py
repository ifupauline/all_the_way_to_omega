#!/usr/bin/env python3
"""Writes the HTML frame of every page of See it move, and the start page. The mathematics of a page is in pages/<name>.js."""
import html, pathlib
R = pathlib.Path(__file__).resolve().parent
R = R if (R/'assets').exists() else R/'visuals'
BOOKS = {'I':'Thinking Like a Mathematician','II':'Abstract Algebra','III':'Linear Algebra','IV':'Topology','V':'Categories','VI':'Logic','VII':'Toposes and Logic','VIII':'Sheaves, Geometry and Logic','C':'Companion'}
P = [[x.strip() for x in l.split('|')] for l in (R/'pages.txt').read_text().splitlines() if l.strip() and l[0] != '#']
own = {'image-and-inverse-image', 'quotient-group', 'omega'}
REPO = 'https://github.com/ifupauline/all_the_way_to_omega'
for i, (book, sec, name, title, q, more) in enumerate(P):
    nxt = P[i+1] if i+1 < len(P) else None
    where = f'Book {book}, {sec}' if book != 'C' else f'Companion, {sec}'
    links = '<a href="index.html">All the pages</a>' + (f' · Next page: <a href="{nxt[2]}.html">{nxt[3]}</a>' if nxt else '') + f' · <a href="{REPO}">The book</a>'
    if name in own:
        import re
        f = R/f'{name}.html'; s = f.read_text(); s, n = re.subn(r'<p><a href="index.html">All the pages</a>.*?</p>', lambda m: f'<p>{links}</p>', s); assert n == 1, name; f.write_text(s); continue
    assert (R/f'pages/{name}.js').exists(), name
    (R/f'{name}.html').write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{html.escape("An interactive mathematics page about: " + title + ". A few short steps, each with a guess, a picture that you move by hand, and a sentence to remember.")}">
<link rel="stylesheet" href="assets/style.css"></head><body>
<header class="top"><a href="index.html">See it move · All the Way to Ω</a>
<h1>{title}</h1>
<p><span>{q}</span></p>
<div class="tabs" id="tabs" role="tablist" aria-label="Steps"></div></header>
<main><section class="say" id="say"></section>
<section class="more" id="more" aria-live="polite"></section>
<section class="stage"><div class="row" id="tools"></div><svg id="pic" viewBox="0 0 440 300" role="group" aria-label="{title}"></svg>
<div class="live" id="live" aria-live="polite"></div></section></main>
<footer><p>In the book: <b>{where}</b>. {more}</p>
<p>{links}</p></footer>
<script src="assets/steps.js"></script><script src="assets/draw.js"></script><script src="pages/{name}.js"></script>
</body></html>
''')
out = ''
for b, t in BOOKS.items():
    L = [p for p in P if p[0] == b]
    if L: out += f'<section><h2>{"Companion" if b == "C" else "Book " + b + ". " + t}</h2><ul>' + ''.join(f'<li><a href="{n}.html"><b>{t2}</b><small>{s[0].upper() + s[1:]}</small><br>{q}</a></li>' for _, s, n, t2, q, _ in L) + '</ul></section>\n'
(R/'index.html').write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>See it move</title>
<meta name="claude:search" content="The start page of a collection of interactive mathematics pages that go with the free book All the Way to Ω, from inverse images and quotient groups to sheaves and truth values in a topos. Each page shows one idea that you move by hand.">
<link rel="stylesheet" href="assets/style.css"></head><body>
<header class="top" style="padding-bottom:28px"><a href="{REPO}">All the Way to Ω, the book</a>
<h1>See it move</h1>
<p><span>{len(P)} small pages for the ideas of the book that are easier to understand when you can move them. Each page takes about five minutes. Guess first, then try; if you are stuck, click “Show me”.</span></p>
<p><span>The book comes in two versions with the same numbers: <a style="display:inline;padding:0;font-size:inherit" href="{REPO}/blob/main/The_Short_Way_to_Omega.pdf">The Short Way to Ω</a> (719 pages, to read from the first page to the last) and <a style="display:inline;padding:0;font-size:inherit" href="{REPO}/blob/main/All_the_Way_to_Omega.pdf">All the Way to Ω</a> (1,947 pages, the full book).</span></p></header>
<nav class="books" aria-label="Pages">
{out}</nav>
<footer style="border:0"><p>Orange is always what you choose, blue is what the mathematics makes of it. The book is complete without these pages.</p><p>Made by ifupauline and Claude, licence CC BY-NC-SA 4.0.</p></footer>
</body></html>
''')
print(len(P), 'pages')
