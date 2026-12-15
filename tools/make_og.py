#!/usr/bin/env python3
"""Makes one link-preview image per page (assets/img/og/<page>.jpg), so WhatsApp,
LinkedIn and Facebook show a card about that page instead of the home page.

Run from the site folder after adding a paper, a thought or a page:
    python3 tools/make_og.py
then  python3 tools/build_pages.py
It needs Node.js and Playwright (pip install playwright; playwright install chromium).
Existing images are kept; pass --all to remake every image.
"""
import html, json, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/img/og"
OUT.mkdir(parents=True, exist_ok=True)
import base64
b64 = lambda f: base64.b64encode((ROOT / f).read_bytes()).decode()
FONT = {k: "data:font/woff2;base64," + b64(f"tools/fonts/{v}") for k, v in {"t": "fraunces-latin-500-normal.woff2", "i": "fraunces-latin-400-italic.woff2", "m": "ibm-plex-mono-latin-400-normal.woff2"}.items()}
BUTTERFLY = "data:image/webp;base64," + b64("assets/img/butterfly.webp")
data = json.loads(subprocess.run(
    ["node", "-e", "global.window={};require('./data/papers.js');require('./data/thoughts.js');require('./data/places.js');"
     "console.log(JSON.stringify({papers:window.PAPERS,thoughts:window.THOUGHTS,places:window.PLACES}))"],
    cwd=ROOT, capture_output=True, text=True, check=True).stdout)
esc = lambda s: html.escape(s, quote=True)
strip = lambda s: __import__("re").sub(r"<[^>]+>|\$", "", s)

short = lambda s, n=105: s if len(s) <= n else s[:s.rfind(" ", 0, n)] + "…"
nplaces = sum(len(c["places"]) for c in data["places"])
cards = {
    "research": ("Research", "Quantum dynamics, information and geometry, in five threads with interactive pictures", "page"),
    "papers": ("Papers", "Every paper, each with a short discussion in simple words", "page"),
    "thoughts": ("Thoughts", "Essays and open questions on quantum physics, time and learning", "page"),
    "cv": ("CV", "Positions, fellowships, and talks around the world", "page"),
    "travel": ("Travel diary", f"{len(data['places'])} countries · {nplaces} places · a memoir of someone who loves to travel", "globe"),
}
for p in data["papers"]:
    cards[f"paper-{p['id']}"] = (strip(p["title"]), f"{strip(p['venue'])} · {p['year']}", "paper")
for t in data["thoughts"]:
    cards[f"thought-{t['id']}"] = (t["title"], short(strip(t["teaser"])), "essay" if t.get("kind") == "essay" else "thought")

LABEL = {"page": "", "paper": "PAPER · ", "essay": "ESSAY · ", "thought": "THOUGHT · ", "globe": "TRAVEL · "}

def card_html(title, sub, kind):
    long = len(title) > 60
    size = 46 if len(title) > 90 else 56 if long else 78
    art = '<canvas id="g" width="460" height="460"></canvas>' if kind == "globe" else f'<img src="{BUTTERFLY}">'
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: F; src: url({FONT['t']}); font-weight: 500; }}
@font-face {{ font-family: F; src: url({FONT['i']}); font-style: italic; }}
@font-face {{ font-family: M; src: url({FONT['m']}); }}
body {{ margin: 0; width: 1200px; height: 630px; background: #FBFAF7; position: relative; overflow: hidden; font-family: F, Georgia, serif; }}
.bar {{ position: absolute; left: 70px; top: 64px; width: 70px; height: 4px; background: #2F5FB3; }}
.l {{ position: absolute; left: 70px; top: 88px; font-family: M, monospace; font-size: 21px; color: #6b6b6b; letter-spacing: .05em; }}
h1 {{ position: absolute; left: 66px; top: 128px; margin: 0; width: {640 if kind == 'globe' else 700}px; font-weight: 500; font-size: {size}px; line-height: 1.08; color: #16181d; }}
p {{ position: absolute; left: 70px; bottom: 120px; margin: 0; width: {560 if kind == 'globe' else 660}px; font-style: italic; font-size: 28px; line-height: 1.35; color: #3d3f45; }}
.a {{ position: absolute; left: 70px; bottom: 58px; font-family: M, monospace; font-size: 21px; color: #16181d; }}
img {{ position: absolute; right: 60px; top: 120px; width: 360px; }}
canvas {{ position: absolute; right: 40px; top: 85px; }}
</style></head><body><div class="bar"></div><div class="l">{LABEL[kind]}RATHIN-D.GITHUB.IO</div>
<h1>{esc(title)}</h1><p>{esc(sub)}</p><div class="a">Rathindra Nath Das</div>{art}</body></html>"""

GLOBE_JS = """async () => {
  const w = await (await fetch(ATLAS)).json(), ind = await (await fetch(INDIA)).json();
  const visited = new Set(PLACES.map(c => c.map || c.country));
  const fix = poly => d3.geoArea({type:'Polygon',coordinates:poly}) > 2*Math.PI ? poly.map(r => r.slice().reverse()) : poly;
  let feats = topojson.feature(w, w.objects.countries).features.map(f => { const g=f.geometry; if (g) g.coordinates = g.type==='Polygon'?fix(g.coordinates):g.coordinates.map(fix); return f; });
  const IN = feats.find(f => f.properties.name === 'India'); IN.geometry = ind; feats = feats.filter(f => f !== IN).concat(IN);
  const c = document.getElementById('g').getContext('2d'), proj = d3.geoOrthographic().scale(225).translate([230,230]).rotate([-40,-32]), path = d3.geoPath(proj, c);
  c.beginPath(); path({type:'Sphere'}); c.fillStyle = '#EEF2F7'; c.fill();
  feats.forEach(f => { c.beginPath(); path(f); c.fillStyle = visited.has(f.properties.name) ? 'rgba(47,95,179,.75)' : '#E2DED4'; c.fill(); c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = .5; c.stroke(); });
  PLACES.forEach(co => co.places.forEach(([n, la, lo]) => { const q = proj([lo, la]); if (!q || d3.geoDistance([lo,la], proj.invert([230,230])) > 1.5) return; c.beginPath(); c.arc(q[0], q[1], 3, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#1F4A99'; c.stroke(); }));
  c.beginPath(); path({type:'Sphere'}); c.strokeStyle = 'rgba(31,74,153,.4)'; c.lineWidth = 1.2; c.stroke();
}"""

redo = "--all" in sys.argv
with sync_playwright() as pw:
    b = pw.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for name, (title, sub, kind) in cards.items():
        out = OUT / f"{name}.jpg"
        if out.exists() and not redo: continue
        pg.set_content(card_html(title, sub, kind))
        if kind == "globe":
            for lib in ["assets/vendor/d3.min.js", "assets/vendor/topojson-client.min.js"]: pg.add_script_tag(path=str(ROOT / lib))
            pg.add_script_tag(content="window.PLACES=" + json.dumps(data["places"]) + ";")
            pg.route("**/atlas.json", lambda r: r.fulfill(path=str(ROOT / "assets/vendor/countries-50m.json"), content_type="application/json"))
            pg.route("**/india.json", lambda r: r.fulfill(path=str(ROOT / "data/india-official.json"), content_type="application/json"))
            pg.evaluate(GLOBE_JS.replace("ATLAS", "'https://og.local/atlas.json'").replace("INDIA", "'https://og.local/india.json'"))
        pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(150)
        pg.screenshot(path=str(out), type="jpeg", quality=86)
        print("made", out.name)
    b.close()
