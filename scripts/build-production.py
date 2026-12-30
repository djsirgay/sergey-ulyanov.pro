from __future__ import annotations

from pathlib import Path

from portfolio_links import mark_outbound, professional_pages

ROOT = Path(__file__).resolve().parents[1]
FRAGMENTS = ROOT / "site-fragments"
OUTPUT = ROOT / "index.html"

parts = sorted(FRAGMENTS.glob("*.html"))
if not parts:
    raise SystemExit("No production HTML fragments found")

html = mark_outbound("".join(part.read_text(encoding="utf-8") for part in parts))

checks = {
    "doctype": html.startswith("<!doctype html>"),
    "closed document": html.rstrip().endswith("</html>"),
    "no iframe": "<iframe" not in html.lower(),
    "no dynamic code execution": "new Function" not in html,
    "six professional areas": html.count('class="area"') == 6 and all('href="/work/#'+key+'"' in html for key in ('campaigns','products','tools','events','film','print')),
    "no duplicate collections": all(tag not in html for tag in ('data-rail=', 'data-cover-kind=', 'home-archive', '/downloads/')),
    "all work follows areas": html.count('Explore all work ↗') == 1 and html.rfind('class="area"') < html.index('Explore all work ↗') < html.index('id="contact"'),
    "project inquiry": 'href="/work-with-me/">Work with me' in html and 'id="inquiry"' in (ROOT/'work-with-me/index.html').read_text(),
    "no homepage press dump": "Do Gay Men and Straight Men Think Same?" not in html,
    "canonical URL": '<link rel="canonical" href="https://sergey-ulyanov.pro/">' in html,
    "structured data": 'type="application/ld+json"' in html,
    "analytics hooks": "data-track=" in html,
}

failed = [name for name, passed in checks.items() if not passed]
if failed:
    raise SystemExit("Production validation failed: " + ", ".join(failed))

OUTPUT.write_text(html, encoding="utf-8")
for page in professional_pages(ROOT):
    if page == OUTPUT:
        continue
    source = page.read_text(encoding="utf-8")
    updated = mark_outbound(source)
    if updated != source:
        page.write_text(updated, encoding="utf-8")
print(f"Built {OUTPUT.name} from {len(parts)} fragments ({len(html):,} characters)")
