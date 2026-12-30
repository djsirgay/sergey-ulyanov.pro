"""Public recommendation excerpts and the portfolio's recognition timeline."""
from html import escape

# Portraits are the original cutouts from the published Portfolio (16) and Graphic & Digital Design (14).
QUOTES = [
    ('Charles Kramer, ACE','Editor & Producer · Two-time Emmy nominee',
     'I am blown away at how fast you put this together! Great job!',
     'charles-kramer','IMDb','https://www.imdb.com/name/nm2147771/'),
    ('Lisa Insana','Executive in Charge of Production, Codega Media',
     'I’ve known Sergéy for several years and have been impressed by his ability to bring structure, clarity, and momentum to complex creative projects.',
     'lisa-insana','IMDb','https://www.imdb.com/name/nm2104101/'),
    ('Maria Supriyanovich','HR Manager, Frandesa',
     'Your work is impressive. We appreciated the care you put into this assignment. We’d like you to present your concepts in person to our CEO.',
     'maria-supriyanovich','Calendar concepts · Translated from Russian',''),
    ('Nadezhda Tsulaya','CEO, Art Estel',
     'Here’s your work, Sergey… It turned out wonderfully. So beautiful, so stylish. Thank you.',
     'nadezhda-tsulaya','Watch the original · 15 sec','https://www.youtube.com/watch?v=ZV9O1z8WEWI'),
]
# Exact excerpts from the recommendations displayed on the public professional profile.
NOTES = [
    ('Igor Kalitventsev','Head of Global Programming, YouTube Learning & Youth',
     'He understands brands, audiences, and content, and is especially strong at translating new technologies into useful workflows for creative and marketing teams.'),
    ('Paul Rysiavets','Solutions Architect & Senior Cloud Engineer, CoVadem',
     "One of the things I've always appreciated about Sergéy is his curiosity and his ability to quickly connect ideas across different disciplines."),
    ('Anna Vysotskaya','Lead Quality Assurance Engineer, InCharge Energy',
     'Sergéy combines creative thinking with attention to detail, asks the right questions, and considers both the user experience and the practical realities of implementation.'),
    ('Justin Pizzi','VP of Strategy, Philadelphia International Airport',
     "I've known Sergéy for several years and have always been impressed by his ability to think strategically while staying focused on execution."),
    ('Charles J. Kropke','CEO, The Windjammer Way and Dragonfly Expeditions',
     'Sergey Ulyanov is a man of action and bravery. He fights for others as he continues to advance his talent-laden career.'),
]
# The five milestones in slide 15. Do not turn a selection, credit or team prize into an individual win.
MILESTONES = [
    ('white-square','White Square','Advertising award','The Alfa-Bank corporate calendar received a White Square Award at the international advertising festival.','/about/people/recognition.webp','White Square trophy'),
    ('hr','HR Brand','Corporate film','The Frandesa film team received the Silver Screen partner prize for The Battle for the Harvest.','/assets/work-2026/recognition/hr-brand-ceremony.webp','HR Brand awards ceremony'),
    ('aws','Cal Poly × AWS','AI Summer Camp','Selected for one of 100 places from nearly 1,300 applicants. At the camp, I built EHS Mentor, a safety training prototype.','/assets/work-2026/recognition/calpoly-aws-camp.webp','Cal Poly DxHub × AWS AI Summer Camp'),
    ('complex','Complex LA','Poster exhibition','Complex selected IN PROGRESS, one of my five SCREAM 7 posters, for its Los Angeles exhibition.','/assets/work-2026/recognition/scream-exhibition.webp','IN PROGRESS at the Complex LA exhibition'),
    ('collodi','Carlo Collodi 200','International selection','Museo MAGMA selected my Pinocchio poster, VERIFY YOU ARE HUMAN, for the international exhibition and catalogue.','/assets/work-2026/recognition/edition/recognition-collodi.webp','VERIFY YOU ARE HUMAN in the exhibition catalogue'),
]

def recommendations(orbit):
    photos=[]
    for name,role,quote,slug,label,href in QUOTES:
        credit = f'<a href="{escape(href)}">{escape(label)} ↗</a>' if href else escape(label)
        if slug=='nadezhda-tsulaya':
            credit='Translated from Russian · '+credit
        photos.append(f'''<figure class="portrait-quote">
<div class="quote-face">{orbit()}<img src="/about/people/{slug}.webp" loading="lazy" decoding="async" alt=""></div>
<figcaption class="quote-copy"><blockquote>“{escape(quote,quote=False)}”</blockquote>
<strong>{escape(name)}</strong><span>{escape(role)}</span><small>{credit}</small></figcaption></figure>''')
    notes=''.join(f'''<details class="voice"><summary><span>{escape(name)}</span><span>{escape(role)}</span></summary>
<blockquote>“{escape(quote,quote=False)}”</blockquote></details>''' for name,role,quote in NOTES)
    return f'''<section class="profile-quotes" id="recommendations" aria-labelledby="voices-heading"><div class="wrap">
<div class="eyebrow">Recommendations</div><h2 id="voices-heading">What collaborators say<span>.</span></h2>
<div class="portrait-quotes">{''.join(photos)}</div>
<div class="voice-heading"><h3>More recommendations</h3><a class="text-link" href="https://www.linkedin.com/in/charaunic/details/recommendations/">Read on LinkedIn ↗</a></div>
{notes}</div></section>'''

def recognition(records,orbit):
    all_records={r['id']:r for r in records}
    steps,panels=[],[]
    for index,(key,title,kind,desc,img,alt) in enumerate(MILESTONES):
        r=all_records.pop(key)
        # Real destinations for browsers without scripts. With JS, these links switch the detail panel.
        steps.append(f'''<a class="milestone" href="{r["href"]}" id="year-{key}" data-year="{key}"><span>{r["year"]}</span><strong>{escape(title)}</strong></a>''')
        panels.append(f'''<article class="moment" id="moment-{key}"{' hidden' if index else ''}>
<div class="moment-copy"><div class="eyebrow">{r['year']} · {escape(kind)}</div><h3>{escape(title)}</h3>
<p>{escape(desc)}</p><a class="text-link" href="{r['href']}">View the record ↗</a></div>
<div class="moment-art">{orbit()}<img src="{img}" alt="{escape(alt)}" loading="lazy" decoding="async"></div></article>''')
    more=''.join(f'''<a href="{r['href']}"><span>{r['year']}</span><strong>{escape(r['title'])}</strong><span>{escape(r['issuer'])}</span><b aria-hidden="true">↗</b></a>'''
                 for r in sorted(all_records.values(), key=lambda r:r['year'], reverse=True))
    return f'''<section class="profile-awards" id="awards" aria-labelledby="awards-title"><div class="wrap">
<div class="award-title"><div><div class="eyebrow">Creative · Film · Technology</div>
<h2 id="awards-title">Awards &amp; recognition<span>.</span></h2></div>
<a class="text-link" href="/evidence/#awards">Full record ↗</a></div>
<div class="timeline" aria-label="Selected milestones">{''.join(steps)}</div>
<div class="moments">{''.join(panels)}</div>
<details class="other-records"><summary>More awards, grants &amp; credits <span>{len(all_records):02d}</span></summary>{more}</details>
</div></section>'''
