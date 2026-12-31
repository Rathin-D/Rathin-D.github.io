#!/usr/bin/env python3
"""Builds one plain HTML page per paper (paper-<id>.html) and the sitemap.

Run from the site folder after editing data/papers.js or data/thoughts.js:
    python3 tools/build_pages.py
It needs Node.js to read the data files.
"""
import html, json, re, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://rathin-d.github.io/"
data = json.loads(subprocess.run(
    ["node", "-e", "global.window={};require('./data/profile.js');require('./data/papers.js');require('./data/thoughts.js');"
     "console.log(JSON.stringify({P:window.PROFILE,T:window.THEMES,E:window.EARLY_THEME,papers:window.PAPERS,thoughts:window.THOUGHTS}))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
P, papers = data["P"], data["papers"]
themes = {t["id"]: t for t in data["T"] + [data["E"]]}

template = (ROOT / "papers.html").read_text()
head = template[: template.index("<body")]
version = re.search(r"\?v=([0-9a-z]+)", template).group(1)

def esc(s): return html.escape(s, quote=True)
def strip(s): return re.sub(r"<[^>]+>", "", s)
def authors(lst): return ", ".join(f"<b>{esc(a)}</b>" if re.search(r"R\. ?N\. Das", a) else esc(a) for a in lst)

def og_image(h, name):
    # each page gets its own link-preview card from assets/img/og (made by tools/make_og.py)
    f = f"assets/img/og/{name}.jpg"
    if not (ROOT / f).exists(): return h
    img = SITE + f
    h = re.sub(r'<meta property="og:image" content="[^"]*">(\n<meta property="og:image:(width|height)" content="\d+">)*',
               f'<meta property="og:image" content="{img}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">', h, count=1)
    h = re.sub(r'<meta name="twitter:image" content="[^"]*">', f'<meta name="twitter:image" content="{img}">', h, count=1)
    return h

def page_head(title, desc, url, extra="", og=None):
    h = re.sub(r"<title>.*?</title>", f"<title>{esc(title)}</title>", head)
    if og: h = og_image(h, og)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(desc)}">', h)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(title)}">', h)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(desc)}">', h)
    h = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', h)
    h = h.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">')
    h = h.replace('<link rel="icon"', f'<link rel="canonical" href="{url}">\n{extra}<link rel="icon"', 1)
    return h

for i, p in enumerate(papers):
    url = f"{SITE}paper-{p['id']}.html"
    title = f"{p['title']} · Rathindra Nath Das"
    desc = strip(p["summary"])
    ld = {
        "@context": "https://schema.org", "@type": "ScholarlyArticle",
        "headline": p["title"], "description": desc, "datePublished": str(p["year"]), "url": url,
        "author": [{"@type": "Person", "name": "Rathindra Nath Das", "url": SITE} if re.search(r"R\. ?N\. Das", a)
                   else {"@type": "Person", "name": a} for a in p["authors"] if a != "et al."],
        "isPartOf": p["venue"],
    }
    if p.get("arxiv"): ld["sameAs"] = f"https://arxiv.org/abs/{p['arxiv']}"
    if p.get("doi"): ld["identifier"] = f"https://doi.org/{p['doi']}"
    extra = f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
    links = []
    if p.get("arxiv"): links.append(f'<a href="https://arxiv.org/abs/{p["arxiv"]}" target="_blank" rel="noopener">arXiv:{p["arxiv"]}</a>')
    if p.get("doi"): links.append(f'<a href="https://doi.org/{p["doi"]}" target="_blank" rel="noopener">journal</a>')
    if p.get("pdf"): links.append(f'<a href="{esc(p["pdf"])}" target="_blank" rel="noopener">PDF</a>')
    if p.get("code"): links.append(f'<a href="{esc(p["code"])}" target="_blank" rel="noopener">code</a>')
    links += [f'<a href="papers.html?theme={t}">{esc(themes[t]["title"])}</a>' for t in p["themes"] if t in themes]
    prev_p = papers[i - 1] if i > 0 else None
    next_p = papers[i + 1] if i + 1 < len(papers) else None
    body = f'''<body data-page="papers">
<div class="wrap"><div class="page-head detail">
  <div class="label"><a href="papers.html">← all papers</a></div>
  <h1 style="font-size:clamp(1.9rem,4vw,2.8rem);margin-top:.4em">{esc(p["title"])}</h1>
  <div class="meta">{authors(p["authors"])}</div>
  <div class="meta italic muted">{esc(p["venue"])} · {p["year"]}</div>
  <div class="paper" style="border:none;padding:10px 0;display:block"><div class="links">{"".join(links)}</div></div>
  {f'<p class="label" style="color:var(--blue)">{esc(p["award"])}</p>' if p.get("award") else ""}
  <div class="box"><h3>in one line</h3><p class="lead" style="margin:0">{p["summary"]}</p></div>
  {'<div class="prose">' + "".join(f"<p>{x}</p>" for x in p["discussion"]) + "</div>" if p["discussion"] else ""}
  <div style="display:flex;justify-content:space-between;gap:20px;margin-top:50px;font-family:var(--mono);font-size:.85rem">
    <span>{f'<a href="paper-{prev_p["id"]}.html">← newer</a>' if prev_p else ""}</span><span>{f'<a href="paper-{next_p["id"]}.html">older →</a>' if next_p else ""}</span>
  </div>
</div></div>
<script src="data/profile.js?v={version}"></script>
<script src="data/papers.js?v={version}"></script>
<script src="assets/js/site.js?v={version}"></script>
<script>SITE.math(document.querySelector('.detail'));</script>
</body>
</html>
'''
    (ROOT / f"paper-{p['id']}.html").write_text(page_head(title, desc, url, extra, og=f"paper-{p['id']}") + body)


# one static page per thought (thought-<id>.html), so link previews show the essay itself
post = (ROOT / "post.html").read_text()
for t in data["thoughts"]:
    url = f"{SITE}thought-{t['id']}.html"
    title = f"{t['title']} · Rathindra Nath Das"
    h = post
    h = re.sub(r"<title>.*?</title>", f"<title>{esc(title)}</title>", h, count=1)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(t["teaser"])}">', h, count=1)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(t["title"])}">', h, count=1)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(t["teaser"])}">', h, count=1)
    h = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', h, count=1)
    h = og_image(h, f"thought-{t['id']}")
    h = h.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">', 1)
    h = h.replace('<link rel="icon"', f'<link rel="canonical" href="{url}">\n<link rel="icon"', 1)
    h = h.replace('<script src="data/profile.js', f'<script>window.POST_ID = {json.dumps(t["id"])};</script>\n<script src="data/profile.js', 1)
    (ROOT / f"thought-{t['id']}.html").write_text(h)

# the main pages get their own preview cards too
for name in ["research", "papers", "thoughts", "cv", "travel"]:
    f = ROOT / f"{name}.html"; t = f.read_text(); n = og_image(t, name)
    if n != t: f.write_text(n)

# sitemap
urls = ["", "research.html", "papers.html", "thoughts.html", "cv.html", "travel.html"]
urls += [f"paper-{p['id']}.html" for p in papers]
urls += [f"thought-{t['id']}.html" for t in data["thoughts"]]
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{esc(SITE + u)}</loc></url>\n" for u in urls) + "</urlset>\n")
print(f"built {len(papers)} paper pages and sitemap.xml with {len(urls)} addresses")
