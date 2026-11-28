"""Render the public award index entries and individual records from the same registry."""
from html import escape

from portfolio_links import mark_outbound


def record_art(record, featured=False):
    forms = {
        'complex': 'exhibition', 'collodi': 'spread', 'authentic-voice': 'spread',
        'cci': 'sleeve', 'tuzin': 'sleeve', 'motor': 'framed', 'ministry': 'framed',
    }
    form = forms.get(record['id'], 'print')
    image, alt = (escape(record[key], quote=True) for key in ('image', 'alt'))
    priority = 'fetchpriority="high"' if featured else 'loading="lazy"'
    inset = ''
    if form == 'exhibition':
        poster, poster_alt = (escape(record[key], quote=True) for key in ('inset', 'inset_alt'))
        inset = f'<img class="exhibit-poster" src="{poster}" alt="{poster_alt}" loading="lazy">'
    return f'<span class="record-stage stage-{form}"><img class="record-object" src="{image}" alt="{alt}" {priority}>{inset}</span>'


def award_index_card(record):
    route, title, kind, year, issuer, description = (
        escape(record[key], quote=True)
        for key in ('href', 'title', 'kind', 'year', 'issuer', 'description')
    )
    return f"""<article class="record-card" id="award-{escape(record['id'])}">
    <a class="record-proof-link" href="{route}" aria-label="View {title}">
    {record_art(record)}<span>Explore the record ↗</span></a>
    <span class="detail-label">{kind} · {year}</span><h3><a href="{route}">{title}</a></h3>
    <p><strong>{issuer}</strong></p><p>{description}</p></article>"""


def write_award_page(root, record, head, nav, footer, links):
    route = record['href']
    title, description, kind, date, issuer, image, alt, heading, story = (
        escape(record[key], quote=True) for key in
        ('title', 'description', 'kind', 'year', 'issuer', 'image', 'alt', 'story_heading', 'story')
    )
    layout = 'book-record' if record['id'] in ('authentic-voice', 'collodi') else ''
    body = f"""<main id="main" class="award-detail {layout}"><div class="wrap">
      <nav aria-label="Breadcrumb" class="case-trail"><a href="/">Home</a><span>/</span>
      <a href="/evidence/#awards">Recognition</a></nav>
      <section class="award-intro"><div class="award-intro-copy"><span class="eyebrow">{kind} · {date}</span>
      <h1>{title}</h1><p class="award-issuer">{issuer}</p><p class="award-deck">{description}</p></div>
      <figure>{record_art(record, featured=True)}</figure></section>
      <section class="award-story"><h2>{heading}</h2><p>{story}</p></section>"""
    sources = record.get('sources', [])
    proof = record.get('proof_image')
    if proof:
        proof_alt = escape(record.get('proof_alt', record['alt']))
        body += f"""<section class="award-source"><h2>From the archive</h2>
          <figure><a href="{escape(proof)}" target="_blank" rel="noopener"><img src="{escape(proof)}" alt="{proof_alt}" loading="lazy"></a>
          <figcaption>{proof_alt} <a href="{escape(proof)}" target="_blank" rel="noopener">View full image ↗</a></figcaption></figure></section>"""
    if sources:
        body += '<section class="award-references"><h2>Sources and related work</h2>' + links(sources) + '</section>'
    body += '<p class="award-back"><a class="btn" href="/evidence/#awards">← All recognition</a></p></div></main>'
    header = head(record['title'], record['description'], route, record['image'])
    out = root / route.strip('/') / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    # The common footer closes the main landmark.
    out.write_text(mark_outbound(header + nav(route) + body.removesuffix('</main>') + footer()))
