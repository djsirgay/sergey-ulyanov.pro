"""Build the personal website from the reviewed content registry and approved artwork."""
from pathlib import Path
import json, html, re
from portfolio_links import mark_outbound
from award_pages import award_index_card, write_award_page
ROOT=Path(__file__).resolve().parents[1]
DATA=json.loads((ROOT/'scripts/site-content.json').read_text())
CASES={c['id']:c for c in DATA['case_plans']}
def e(v):return html.escape(str(v),quote=True)
def clean(v):
    v=re.sub(r'(?<=[a-z])(?=\d{2,})',' ',v)
    return v.replace('14-minute','14-minute').replace('TIBO2012third','TIBO 2012 third').replace('Website2013first','Website 2013 first').replace('TIBO2014second','TIBO 2014 second')
PORT='/downloads/Sergey_Ulyanov_Portfolio.pdf'
CV='/downloads/Sergey_Ulyanov_Resume.pdf'
HEADLINE='Creative Lead & Creative Technologist'
HOME_TITLE='Creative Lead | Art Direction, Digital Design & Applied AI'
updated_routes = {route:'2026-12-28' for route in ('/', '/about/', '/work/', '/evidence/', '/recognition/collodi/', '/case-studies/carlo-collodi-200/', '/case-studies/release-to-commerce/')}
updated_routes.update({c['route']:c['modified'] for c in CASES.values() if c.get('modified')})
updated_routes.update({'/about/':'2026-12-30', '/':'2026-12-30'})
def head(title,description,route='/',image='/assets/work-2026/sergey-green-portrait.webp'):
    profile_page = route in ('/', '/about/')
    modified = updated_routes.get(route, '2026-11-17')
    recognition_css = '<link rel="stylesheet" href="/styles-recognition-records.css?v=20261128-prints">' if route in ('/', '/evidence/') or route.startswith('/recognition/') else ''
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#080A08"><meta name="color-scheme" content="dark"><meta name="description" content="{e(description)}"><meta name="author" content="Sergéy Ulyanov"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="google-site-verification" content="koKB_BiwCWkfpYI-QJKp0bZKgwkoBjAumQz3xi5W_uU"><link rel="canonical" href="https://sergey-ulyanov.pro{route}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><title>{e(title)} — Sergéy Ulyanov</title><meta property="og:type" content="website"><meta property="og:url" content="https://sergey-ulyanov.pro{route}"><meta property="og:title" content="{e(title)} — Sergéy Ulyanov"><meta property="og:description" content="{e(description)}"><meta property="og:image" content="https://sergey-ulyanov.pro{image}"><meta property="og:image:alt" content="{e(title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)} — Sergéy Ulyanov"><meta name="twitter:description" content="{e(description)}"><meta name="twitter:image" content="https://sergey-ulyanov.pro{image}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles-personal.css?v=20261228-art"><link rel="stylesheet" href="/styles-portfolio-navigation.css?v=20261230-services">{recognition_css}<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@type':'WebPage','name':title,'url':'https://sergey-ulyanov.pro'+route,'dateModified':modified,'author':{'@type':'Person','name':'Sergéy Ulyanov','url':'https://sergey-ulyanov.pro/','jobTitle':'Creative Lead' if profile_page else HEADLINE,'sameAs':['https://www.linkedin.com/in/charaunic/']}},ensure_ascii=False)}</script></head><body><a class="skip-link" href="#main">Skip to content</a>'''
def nav(route='/'):
    items=[('/work/','Work'),('/press/','Speaking & Media'),('/about/','About'),('/#contact','Contact')]
    current='/work/' if route.startswith('/case-studies/') else route
    links=''.join(f'<a href="{url}"'+((' aria-current="page"' if route==current else ' aria-current="true"') if url==current else '')+f'>{e(label)}</a>' for url,label in items)
    return f'''<nav class="personal-nav" aria-label="Primary"><div class="wrap nav-inner"><a class="wordmark" href="/" aria-label="Sergéy Ulyanov home"><span>SERGÉY</span><img src="/assets/sergey-bolt-circle.svg" width="37" height="40" alt=""><span>ULYANOV</span></a><div class="nav-links">{links}<a class="nav-cta" href="{CV}">Résumé ↗</a></div></div></nav>'''
def footer():return '''</main><footer class="footer"><div class="wrap footer-inner"><span>© 2026 SERGÉY ULYANOV · LOS ANGELES</span><span><a href="/press/">SPEAKING &amp; MEDIA</a> · <a href="/evidence/#awards">RECOGNITION</a> · <a href="/#contact">CONTACT</a> · <a href="/privacy/">PRIVACY</a></span></div></footer><div class="consent" id="analytics-consent" hidden><p>Optional analytics help improve this portfolio. No advertising profiles.</p><div><button type="button" data-consent="decline">No thanks</button><button type="button" data-consent="accept">Allow analytics</button></div><a href="/privacy/">Privacy</a></div><script src="/site.js?v=20261230-nav" defer></script></body></html>'''
def orbit():return '''<svg class="orbit-field" viewBox="0 0 600 600" aria-hidden="true"><ellipse class="track" cx="300" cy="300" rx="275" ry="235" transform="rotate(-25 300 300)"/><circle class="track dashed" cx="300" cy="300" r="235"/><circle class="track fine" cx="300" cy="300" r="185"/><ellipse class="track fine" cx="300" cy="300" rx="285" ry="170" transform="rotate(55 300 300)"/><g class="orbit-motion"><circle class="planet" cx="300" cy="65" r="6"/><circle class="planet-outline" cx="65" cy="300" r="12"/><circle class="planet" cx="300" cy="535" r="4"/></g><g class="orbit-motion reverse"><circle class="planet-outline" cx="485" cy="300" r="8"/><circle class="planet" cx="115" cy="300" r="4"/><circle class="planet-outline" cx="300" cy="115" r="5"/></g></svg>'''
SHORT={'calpoly_aws_ehs':'EHS Mentor','mcdonalds_mchappy_day':'McHappy Day','cornetto_together_apart':'Together Apart','nostalgai_music_releases':'Vinyl sleeve design','mageworx_commerce':'Make the product benefit visible','volkswagen_tiguan':'One Tiguan, Four Takes','fanta_winter':'Taste This Winter','sony_entertainment':'Artist releases & entertainment','scream7_complex':'SCREAM 7','societe_generale':'A connected banking identity','basf_frandesa':'The Battle for the Harvest','community_campaigns':'Community work'}
OUT={'calpoly_aws_ehs':'Presented workflow prototype · Cal Poly DxHub × AWS','mcdonalds_mchappy_day':'200K registrations · $230K+ donations','cornetto_together_apart':'Campaign → film presented in Cannes → series','nostalgai_music_releases':'10 sleeves · VIA GRA and RAY','mageworx_commerce':'Feature-led ads · reusable Figma layouts','volkswagen_tiguan':'TV · digital · outdoor · social','fanta_winter':'Concepts · scripts · storyboards · animation','sony_entertainment':'Release concepts · cover art · PR','scream7_complex':'Key art · Complex LA exhibition','societe_generale':'4× YoY conversions across broader digital work','basf_frandesa':'14-minute film · HR Brand team partner prize','community_campaigns':'Health outreach · youth initiatives · immigrant stories'}
SHORT.update({cid:CASES[cid]['title'] for cid in ('web_design','video_editing','x_factor','collodi_poster','mcdonalds_campaigns')})
OUT.update({
    'web_design':'Four projects · commerce, services and portfolios',
    'video_editing':'Watch four edits · ads, motion and performance',
    'x_factor':'Rehearsals · graphics · backstage video',
    'collodi_poster':'One of 200 posters selected for the exhibition and catalogue',
    'mcdonalds_campaigns':'Localized campaigns · packaging · restaurants',
})
SHORT.update({cid:c['short'] for cid,c in CASES.items() if 'short' in c})
OUT.update({cid:c['outcome'] for cid,c in CASES.items() if 'outcome' in c})
def cover_image(src, caption):
    return f'<img class="community-image" src="{e(src)}" alt="{e(caption)}" loading="lazy" decoding="async">'

def cover_card(kind, key, url, title, description, visual, context, action, logo=None):
    mark = (f'<img class="community-mark" src="{e(logo)}" alt="{e(context)}" width="140" height="42">'
            if logo else f'<span class="community-wordmark">{e(context)}</span>')
    badge = f'<div class="community-context">{mark}</div>' if logo or context else ''
    return (f'<a class="community-item community-{e(key)}" data-cover-kind="{e(kind)}" href="{e(url)}">'
            f'{visual}{badge}'
            f'<div class="community-copy"><h3>{e(title)}</h3><p>{e(description)}</p>'
            f'<span class="community-cta">{e(action)} ↗</span></div></a>')

def article_mosaic():
    return ('<div class="article-mosaic" aria-hidden="true">'
            '<div class="excerpt excerpt-a"><small>Human Rights First</small><strong>Never Lose Yourself</strong><em>How Music Helped Sergey Reclaim His Future</em></div>'
            '<div class="excerpt excerpt-b"><small>Where Are You Really From?</small><strong>Eleven Attempts</strong><em>Episode 21</em></div>'
            '<div class="excerpt excerpt-c"><img src="/assets/press/coming-out-stories.webp" alt="" loading="lazy"></div></div>')

recognitions=DATA['recognition']
recognition_by_id = {record['id']: record for record in recognitions}

def project_cover(cid):
    c = CASES[cid]
    if cid == 'collodi_poster':
        # The portrait already has a title at the top. Keep it clear of extra logos.
        record = recognition_by_id['collodi']
        poster = cover_image(record['proof_image'], record['proof_alt'])
        copy = 'Pinocchio checks “I’m human” with his nose. Museo MAGMA selected my poster for its exhibition and catalogue.'
        return cover_card('project', cid, c['route'], SHORT[cid], copy, poster, '', 'Explore the case')
    image = cover_image(c['preview'], c.get('preview_caption', c['hero_caption']))
    return cover_card('project', cid, c['route'], SHORT[cid], c['card_summary'], image, c['brand'], 'Explore the case', c['logo'])

def card(cid,feature=False):
    c=CASES[cid]
    return f'''<article class="case-card{' feature-case' if feature else ''}"><a href="{c['route']}"><div class="card-art"><img src="{c['preview']}" width="800" height="570" alt="{e(c.get('preview_caption',c['hero_caption']))}" loading="lazy" decoding="async"></div><div class="card-brand"><img src="{c['logo']}" class="brand-logo" alt="" width="110" height="34"><span class="card-context">{e(c['brand'])}</span></div><h3>{e(SHORT[cid])}</h3><p>{e(c['card_summary'])}</p><span class="card-outcome">{e(OUT[cid])}</span><span class="open-case">Explore the case ↗</span></a></article>'''
def section_head(kicker,title,detail='',link=''):
    return f'<div class="section-head"><div><div class="eyebrow">{e(kicker)}</div><h2>{e(title)}</h2></div>'+ (f'<p>{e(detail)}</p>' if detail else '')+(f'<a class="text-link" href="/work/">{e(link)} ↗</a>' if link else '')+'</div>'
def rail_controls(name,label):
    return f'<div class="rail-controls" hidden><button type="button" data-prev="{name}" aria-label="Previous {label}" aria-controls="rail-{name}"><span aria-hidden="true">←</span></button><button type="button" data-next="{name}" aria-label="Next {label}" aria-controls="rail-{name}"><span aria-hidden="true">→</span></button></div>'
def rail_start(name,label,classes=''):
    return f'<div class="card-rail {classes}" id="rail-{name}" data-rail="{name}" role="region" aria-label="{label}" tabindex="0">'
def rail_footer(name,total,link='',label=''):
    return f'<div class="rail-footer"><span class="rail-status" data-rail-status="{name}"><span data-current="{name}">01</span> / {total:02d} <span>· Swipe or use arrows</span></span>'+ (f'<a class="text-link" href="{link}">{label} ↗</a>' if link else '')+'</div>'
def rail_heading(kicker,title,name,label,detail=''):
    return '<div class="section-head rail-heading"><div><div class="eyebrow">'+e(kicker)+'</div><h2>'+e(title)+'</h2>'+('<p>'+e(detail)+'</p>' if detail else '')+'</div>'+rail_controls(name,label)+'</div>'
def research_block():return '''<section class="section" id="research"><div class="wrap"><div class="research-box"><div class="research-copy"><div class="eyebrow">Independent research / In development</div><h2>Who gets to teach AI what a culture means?</h2><p>Unmute Belarus is an independent project about how AI uses sources on Belarusian culture and language. Joy of Phonetics is a pronunciation practice prototype.</p><p>In a GUCHNA diagnostic, 13 of 28 test requests reached the ranking stage. The technical report explains what the earlier failures revealed about the system.</p><div class="case-links"><a class="text-link" href="/research/">Explore the research ↗</a><a class="text-link" href="/downloads/GUCHNA-Technical-Report-v1.0.pdf">Read the GUCHNA report (PDF) ↗</a></div></div><div class="research-map" aria-label="Research process: sources, interpretation, review"><div><small>01 / SOURCES</small><strong>Archives, language, lived culture</strong></div><div><small>02 / INTERPRETATION</small><strong>Make the reasoning visible</strong></div><div><small>03 / REVIEW</small><strong>Trace, question, test</strong></div></div></div></div></section>'''
def case_mark(c):
    if c['id']=='community_campaigns':
        return '<div class="community-context-marks" aria-label="Separate health, immigrant storytelling and youth contexts"><img class="brand-logo mark-global" src="/assets/work-2026/global-fund.svg" width="150" height="45" alt="The Global Fund"><span class="community-wordmark">Refugee Storytellers Collective</span><img class="brand-logo mark-unicef" src="'+c['logo']+'" width="150" height="45" alt="UNICEF"></div>'
    return '<img class="case-brand-logo brand-logo" src="'+c['logo']+'" alt="'+e(c['brand'])+'" width="150" height="60">'
def downloads():return f'''<div class="downloads"><a class="download-card" href="{PORT}"><span><strong>Selected portfolio</strong><small>SELECTED WORK · PDF</small></span><b>↓</b></a><a class="download-card" href="{CV}"><span><strong>Résumé</strong><small>CREATIVE LEADERSHIP · PRODUCTION · APPLIED AI</small></span><b>↓</b></a></div>'''
def write_profile():
    about_projects = DATA['home_case_priority']
    intro=f'''<main id="main" class="profile-main">
<section class="profile-intro"><div class="wrap profile-grid">
<div class="profile-copy"><div class="eyebrow">About · Los Angeles</div>
<h1>Sergéy<br><span>Ulyanov</span><b>.</b></h1>
<p>I’m a creative lead and designer. I write campaign scripts, direct shoots and build interactive tools.</p>
<p>I’m also a musician from Belarus. I founded <a href="/case-studies/release-to-commerce/">Nostalgai Recordz</a> to help artists in exile release their music.</p>
<div class="profile-links"><a class="btn primary" href="{PORT}">Portfolio PDF ↗</a><a class="text-link" href="/press/">Speaking &amp; Media ↗</a></div>
</div>
<div class="profile-image"><img src="/assets/work-2026/sergey-green-portrait.webp" alt="Sergéy Ulyanov" width="960" height="1200" fetchpriority="high" decoding="async"></div>
</div></section>'''
    projects='<section class="section profile-projects"><div class="wrap">'+rail_heading('Experience','Selected projects','about','projects','I wrote scripts and designed banners for McDonald’s McHappy Day, a campaign that raised over $230,000. At the Cal Poly DxHub × AWS AI Summer Camp, I designed and built EHS Mentor, a prototype that turns safety policies into training assignments.')+rail_start('about','Selected projects','project-rail')+''.join(card(k,True) for k in about_projects)+'</div>'+rail_footer('about',len(about_projects),'/work/','All work')+'</div></section>'
    media='''<section class="section profile-media" id="speaking"><div class="wrap profile-feature">
<div><div class="eyebrow">Speaking &amp; Media</div><h2>From Belarus to Los Angeles.</h2>
<p>On <i>Coming Out Stories</i>, I talk about leaving Belarus, rebuilding my creative life in Los Angeles and reclaiming my name as a DJ.</p>
<div class="profile-links"><a class="text-link" href="/press/">Interviews, talks &amp; bio ↗</a><a class="text-link" href="/press/#contact">Invite me to speak ↗</a></div></div>
<a class="profile-episode" href="https://www.buzzsprout.com/2046283/episodes/20115398-sergey-from-hidden-pop-star-to-out-queer-dj">
<img src="/assets/press/coming-out-stories.webp" width="840" height="840" alt="Coming Out Stories" loading="lazy" decoding="async">
<span><span aria-hidden="true">▶</span> Listen · 32 min ↗</span></a>
</div></section>'''
    recommendations='<section class="section collaborator-section" id="recommendations"><div class="wrap">'+section_head('Recommendations','What collaborators say.')+'''<div class="collaborator-grid"><figure><blockquote>“I’ve known Sergéy for several years and have been impressed by his ability to bring structure, clarity, and momentum to complex creative projects.”</blockquote><figcaption><strong>Lisa Insana</strong><span>Executive in Charge of Production, Codega Media</span></figcaption></figure><figure><blockquote>“One of the things I've always appreciated about Sergéy is his curiosity and his ability to quickly connect ideas across different disciplines.”</blockquote><figcaption><strong>Paul Rysiavets</strong><span>Solutions Architect and Senior Cloud Engineer, CoVadem</span></figcaption></figure></div><a class="text-link" href="https://www.linkedin.com/in/charaunic/details/recommendations/">Read recommendations on LinkedIn ↗</a></div></section>'''
    contact='<section class="contact-section" id="contact"><div class="wrap contact-grid"><div><h2>Work with me</h2><p>I’m open to roles across California and remote work on Pacific time.</p><a class="btn primary" href="mailto:ulyanoow@gmail.com">Email me ↗</a></div>'+downloads()+'</div></section>'
    header=head('About','Meet Sergéy Ulyanov, a Los Angeles creative lead, designer and musician working across brand campaigns, digital products and applied AI.','/about/')
    header=header.replace('</head>', '<link rel="stylesheet" href="/about/profile.css?v=20261230"></head>')
    (ROOT/'about').mkdir(exist_ok=True)
    (ROOT/'about/index.html').write_text(mark_outbound(header+nav('/about/')+intro+projects+recommendations+media+contact+footer()))
    # Keep incoming URLs from past applications and shared recommendation links working.
    (ROOT/'hire/index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>About — Sergéy Ulyanov</title>
<meta name="robots" content="noindex,follow"><link rel="canonical" href="https://sergey-ulyanov.pro/about/">
<script>location.replace('/about/'+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0;url=/about/"></head><body><a href="/about/">About Sergéy Ulyanov</a></body></html>''')
    sitemap=ROOT/'sitemap.xml'
    contents=sitemap.read_text().replace('<loc>https://sergey-ulyanov.pro/hire/</loc>', '<loc>https://sergey-ulyanov.pro/about/</loc>')
    for route in ('/', '/about/'):
        loc='<loc>https://sergey-ulyanov.pro'+route+'</loc>'
        contents=re.sub(re.escape(loc)+r'<lastmod>[^<]+',loc+'<lastmod>'+updated_routes[route],contents)
    sitemap.write_text(contents)

def refresh_navigation():
    # Update hand-authored as well as generated pages without replacing editorial work.
    files=[ROOT/'site-fragments/00-head.html']
    for folder in ('case-studies','recognition','privacy','press','work','evidence','about'):
        files.extend((ROOT/folder).rglob('index.html'))
    for path in files:
        route='/' if path.name=='00-head.html' else '/'+path.parent.relative_to(ROOT).as_posix()+'/'
        source=path.read_text()
        header=nav(route)
        if route=='/press/':
            header=header.replace('class="personal-nav"','class="personal-nav detail-nav"').replace('class="nav-links"','class="nav-links detail-nav-links"')
        body,n=re.subn(r'<nav class="(?:personal-nav(?: detail-nav)?|detail-nav)"[^>]*>.*?</nav>',lambda _:header,source,count=1,flags=re.S)
        if n!=1: raise ValueError('Missing navigation on '+route)
        css='<link rel="stylesheet" href="/styles-portfolio-navigation.css?v=20261230-services">'
        if '/styles-portfolio-navigation.css' in body:
            body=re.sub(r'<link [^>]*href="/styles-portfolio-navigation.css[^>]*>',css,body,count=1)
        else:
            body=body.replace('</head>',css+'</head>')
        body=body.replace('/site.js?v=20261113-rails','/site.js?v=20261230-nav')
        if route=='/':
            body=re.sub(r'("dateModified": *")[0-9-]+',r'\g<1>2026-12-30',body)
        if body!=source: path.write_text(mark_outbound(body))

from work_library import build_work
import sys
if '--profile-only' in sys.argv:
    write_profile()
    refresh_navigation()
    sys.exit(0)
if '--work-only' in sys.argv:
    build_work(ROOT,DATA,head,nav,footer,OUT)
    sys.exit(0)
# Main homepage source remains readable in canonical ordered fragments.
frag=ROOT/'site-fragments'
portrait='/assets/work-2026/sergey-digital-portrait.webp'
description='Los Angeles creative lead with 20+ years in campaigns, digital products and live events. Explore work for McDonald’s, a 3D walk through Long Beach and EHS Mentor.'
home_head=head(HOME_TITLE,description,'/',portrait).replace('</head>','<link rel="stylesheet" href="/styles-home.css?v=20261230-services"></head>')
(frag/'00-head.html').write_text(home_head+nav()+'<main id="main">')
(frag/'01-hero.html').write_text(f'''<section class="hero" id="top"><div class="wrap hero-grid">
<div class="hero-text"><div class="eyebrow">Sergéy Ulyanov · Creative lead · Los Angeles</div>
<h1>Creative ideas.<br><span>Working systems.</span></h1>
<p class="hero-copy">20+ years creating campaigns, digital products and live events for global brands. When the war in Ukraine brought me to the U.S., I continued that work from Los Angeles.</p>
<div class="roles"><a href="https://www.nostalgairecordz.com/">Founder, Nostalgai Music <span>↗</span></a><span aria-hidden="true">·</span><a href="/press/">Human Rights Public Speaker <span>↗</span></a></div>
<div class="status">Available for full-time and project work · Authorized to work in the U.S.</div>
<div class="hero-actions"><a class="btn primary" href="#directions">Services ↓</a><a class="btn" href="{PORT}">Portfolio PDF ↓</a><a class="btn" href="/work/">All projects ↗</a></div></div>
<div class="portrait-universe"><img src="{portrait}" alt="Sergéy Ulyanov with a digital wireframe tracing half of his face" width="1122" height="1402" fetchpriority="high" decoding="async">{orbit()}</div>
</div></section>''')
(frag/'01b-routes.html').write_text('')
brandids=['mcdonalds_mchappy_day','volkswagen_tiguan','fanta_winter','scream7_complex','sony_entertainment','calpoly_aws_ehs','basf_frandesa','community_campaigns']
(frag/'02-metrics-brands.html').write_text('<section class="brand-section"><div class="wrap"><div class="brand-grid" aria-label="Selected project contexts">'+''.join(f'<a href="{CASES[k]["route"]}"><img class="brand-logo" src="{CASES[k]["logo"]}" alt="{e(CASES[k]["brand"])}" width="140" height="55"></a>' for k in brandids)+'</div><p class="brand-note">Agency campaigns, in-house projects and design concepts. Select a logo to see my role.</p></div></section>')
# Direction links use the same covers and filters as the Work index.
from work_library import art, COVERS, INDEX
disciplines=[
    ('campaigns','Campaigns','Campaign concepts, scripts and art direction across TV, outdoor and digital.','mchappy-day'),
    ('products','Web & digital','Online stores, websites and interactive 3D experiences that let visitors explore a place or try a product.','long-beach'),
    ('tools','AI & tools','Tools that flag errors, organize information and leave the final decisions to people.','ai-compliance-platform'),
    ('events','Live events','Artist coordination, guest lists, stage visuals and press materials, from rehearsal to showtime.','x-factor'),
    ('film','Film & music','Shoot direction, editing, music videos and cover artwork for new releases.','artist-releases'),
    ('print','Print & packaging','Labels, packaging and catalogs, from the first layout to press-ready files.','art-estel'),
]
def direction_card(key,title,copy,slug):
    case=next(c for c in CASES.values() if c['route']=='/case-studies/'+slug+'/')
    assert any(item[0]==slug and key in item[3].split() for item in INDEX), (key,slug)
    image=art(COVERS.get(slug,case['preview']))
    return f'''<a class="area" href="/work/#{key}"><div class="visual"><img src="{image}" loading="lazy" decoding="async" alt=""></div>
<div class="area-body"><div class="subhead"><h3>{e(title)}</h3><span aria-hidden="true">↗</span></div><p>{e(copy)}</p></div></a>'''
services='''<section class="wrap focus" id="directions"><div class="bar"><div><div class="eyebrow">Creative services</div>
<h2>Areas of work<span>.</span></h2></div><a class="text-link" href="/work/">Explore all work ↗</a></div><div class="areas">'''
services+=''.join(direction_card(*row) for row in disciplines)+'</div></section>'
impact='''<section class="wrap impact">
<div><div class="eyebrow">Community &amp; culture</div><h2>Why I speak<span>.</span></h2>
<p>As a speaker from Belarus, I talk about LGBTQ+ rights and rebuilding a life in exile. Through <a href="/case-studies/release-to-commerce/">Nostalgai Recordz</a>, artists in exile can bring their work to listeners around the world.</p>
<a class="text-link" href="/about/">More about me ↗</a></div>
<div class="choices">
<a href="/work/#community"><h3>Community</h3><p>LGBTQ+ health, refugee stories and youth mentoring</p></a>
<a href="/work/#research"><h3>Research</h3><p>Belarusian language, cultural archives and AI</p></a>
<a href="/press/"><h3>Speaking &amp; Media</h3><p>Watch interviews, read my bio or invite me to speak</p></a></div></section>'''
(frag/'02b-directions.html').write_text(services+impact)
# Keep detailed collections and bookmarked sections reachable without crowding the overview.
archive='<details class="home-archive"><summary class="wrap">Selected projects, process &amp; awards</summary>'
(frag/'03-work.html').write_text(archive+'<section class="section" id="work"><div class="wrap">'+rail_heading('Selected work','A clear idea. A real thing made.','work','projects')+rail_start('work','Selected projects','community-rail')+''.join(project_cover(k) for k in DATA['home_case_priority'])+'</div>'+rail_footer('work',len(DATA['home_case_priority']),'/work/','View every case')+'</div></section>')
(frag/'04-capabilities-manifesto.html').write_text('''<section class="section" id="approach"><div class="wrap">'''+rail_heading('How I work','From the first question to the final file.','approach','work stages')+'''<div class="capability-grid card-rail mobile-rail" id="rail-approach" data-rail="approach" role="region" aria-label="Work stages" tabindex="0"><article><span>01 / DEFINE</span><h3>Find the idea.</h3><p>Audience insight, creative strategy, concepts, messaging and scripts grounded in the task.</p></article><article><span>02 / MAKE</span><h3>Get hands-on.</h3><p>Shoots, talent direction, editing, motion and digital layouts. Creative judgment through production.</p></article><article><span>03 / CONNECT</span><h3>Build the system.</h3><p>Campaign toolkits, product storytelling, reusable templates and AI-assisted workflow prototypes.</p></article><article><span>04 / DELIVER</span><h3>Keep it moving.</h3><p>Partner coordination, reviews and approvals, channel adaptations and a useful next iteration.</p></article></div>'''+rail_footer('approach',4)+'''</div></section>''')
# Community before research, then recognition. File names retain deterministic sorting.
community=CASES['community_campaigns']
community_cards=[
    ('health','Community health','Booklets, posters, websites and outreach for Vstrecha, a Global Fund partner in Belarus.','/case-studies/health-outreach/',{'src':'/assets/work-2026/community-0.webp','caption':'Community health outreach cover'},'/assets/work-2026/global-fund.svg','The Global Fund','See the outreach work'),
    ('migration','Refugee Storytellers Collective','My speaker profile and interviews on music, migration and rebuilding a creative practice.','/case-studies/refugee-storytelling/',{'src':'/assets/work-2026/community-1.webp','caption':'A traveler with a suitcase on an open road'},None,'Refugee Storytellers Collective','Meet the storyteller'),
    ('youth','Youth & mentoring','Media, mentoring and volunteer work in BELAU and UNICEF contexts.','/case-studies/youth-media/',{'src':'/assets/work-2026/community-2.webp','caption':'Youth and mentoring program cover'},community['logo'],'UNICEF','See the youth work'),
    ('culture','Language & culture','Unmute Belarus: an independent project exploring archives, language and AI.','https://research.sergey-ulyanov.pro/system/?lang=en',{'src':'/assets/portfolio/belarus-zubr-emblem.webp','caption':'Zubr illustration for Unmute Belarus'},None,'Unmute Belarus','Explore the research'),
    ('speaking','Public speaking & interviews','Conversations about migration, civic life and rebuilding a creative career.','/press/#interviews',{'src':'/assets/press/coming-out-stories.webp','caption':'Coming Out Stories show cover'},None,'Speaking & Media','Watch and listen'),
    ('charity','Charity','School supplies for 57 children in Minsk and a benefit concert.','/case-studies/charity-concerts/',{'src':'/assets/work-2026/charity-school-supplies.webp','caption':'Children holding blue school-supply bags in Minsk'},'/assets/work-2026/societe_generale-logo.svg','Société Générale','See the project')
]
def community_section():
    section='<section class="community-band" id="community"><div class="wrap">'+rail_heading('Community and advocacy','Creativity with purpose.','community','community projects','Stories, tools and practical work that help people stay informed, connected and heard.')+rail_start('community','Community projects','community-rail')
    for key,title,description,url,visual,logo,context,cta in community_cards:
        art = article_mosaic() if key == 'speaking' else cover_image(visual['src'],visual['caption'])
        section += cover_card('community', key, url, title, description, art, context, cta, logo)
    return section+'</div>'+rail_footer('community',len(community_cards),'/case-studies/community-advocacy/','Read about the community work')+'</div></section>'
comm=community_section()
(frag/'05-recognition.html').write_text(comm)
(frag/'05b-public-work.html').write_text(research_block())
featured_recognition = [recognition_by_id[key] for key in DATA['home_recognition_priority']]
def recognition_card(record):
    image=record.get('image')
    visual = cover_image(image, record['alt']) if image else f'<span class="award-date-art" aria-hidden="true">{e(record["year"])}</span>'
    if record.get('inset'):
        visual += f'<img class="poster-inset" src="{e(record["inset"])}" alt="{e(record["inset_alt"])}" loading="lazy">'
    return cover_card('award', record['id'],record.get('href','/evidence/#award-'+record['id']),
                      record['title'], record['description'], visual, record['issuer']+' · '+record['year'], 'View recognition')
recognition='<section class="section" id="recognition"><div class="wrap">'+rail_heading('Recognition','Selected recognition.','recognition','recognition')+rail_start('recognition','Awards and recognition','community-rail')
recognition+=''.join(recognition_card(record) for record in featured_recognition)
recognition+='</div>'+rail_footer('recognition',len(featured_recognition),'/evidence/#awards','Full recognition record')+'</div></section>'
# Preserve the existing working inquiry form; no new contact service or data collection.
old=(frag/'06-contact-tail.html').read_text();form=re.search(r'<details class="inquiry-disclosure">.*?</details>',old,re.S)
contact=f'''<section class="contact-section" id="contact"><div class="wrap"><div class="contact-grid"><div><div class="eyebrow">Contact · Los Angeles</div><h2>Let’s work together<span>.</span></h2><p>Send me a job description or a few lines about your project.</p><div class="contact-actions"><a class="btn primary" href="mailto:ulyanoow@gmail.com">Email me ↗</a><a class="btn" href="https://www.linkedin.com/in/charaunic/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div>{downloads()}</div>{form.group(0) if form else ''}</div></section>'''
(frag/'06-contact-tail.html').write_text(recognition+'</details>'+contact+footer())
if '--home-only' in sys.argv:
    refresh_navigation()
    sys.exit(0)
# Case groups set both the navigation order and the route back from each case.
groups=[
    ('campaigns','Campaigns & brand design',['mcdonalds_mchappy_day','volkswagen_tiguan','scream7_complex','collodi_poster','fanta_winter','mcdonalds_campaigns','cornetto_together_apart','societe_generale','basf_frandesa']),
    ('film','Film, editing & entertainment',['scream7_complex','video_editing','cornetto_together_apart','x_factor','sony_entertainment','nostalgai_music_releases','basf_frandesa']),
    ('print','Print, posters & exhibitions',['scream7_complex','collodi_poster','art_estel','volkswagen_tiguan','frandesa','societe_generale','nostalgai_music_releases']),
    ('products','Digital products, commerce and AI',['long_beach','web_design','new_breath','calpoly_aws_ehs','frandesa','mageworx_commerce','nostalgai_music_releases']),
]
trails={cid:(anchor,title,ids[(n+1) % len(ids)]) for anchor,title,ids in reversed(groups) for n,cid in enumerate(ids)}
def links(items):
    if not items:
        return ''
    return '<ul class="case-links">'+''.join(f'<li><a class="text-link" href="{e(item["href"])}">{e(item["label"])} ↗</a></li>' for item in items)+'</ul>'

def case_actions(c):
    items=c.get('actions')
    if not items:
        return ''
    buttons=[]
    for index,item in enumerate(items):
        style='btn primary' if index==0 else 'btn'
        buttons.append(f'<a class="{style}" href="{e(item["href"])}">{e(item["label"])} <span aria-hidden="true">↗</span></a>')
    return '<div class="case-links">'+''.join(buttons)+'</div>'

def sleeve_gallery(series):
    rows=[]
    for record in series:
        tiles=[]
        for piece in record['items']:
            src=e(piece['src'])
            size=int(piece['size'])
            label=e(piece['label'])
            image=f'<img src="{src}" alt="{e(piece["alt"])}" width="{size}" height="{size}" loading="lazy" decoding="async">'
            zoom=f'<a href="{src}" target="_blank" rel="noopener" aria-label="Open {e(record["title"])} · {label} at full size">{image}</a>'
            credit=f'<a href="{e(piece["credit"])}">Design credit ↗</a>' if piece['credit'] else f'<a href="{src}" target="_blank" rel="noopener">Full size ↗</a>'
            tiles.append(f'<figure>{zoom}<figcaption><strong>{label}</strong>{credit}</figcaption></figure>')
        items=''.join(tiles)
        rows.append(f'<section id="{e(record["anchor"])}" class="wrap sleeve-set" aria-labelledby="title-{e(record["anchor"])}"><header><div><div class="eyebrow">{e(record["meta"])}</div><h2 id="title-{e(record["anchor"])}">{e(record["title"])}</h2></div><p>{e(record["description"])}</p></header><div class="sleeve-row count-{len(tiles)}">{items}</div></section>')
    return ''.join(rows)

# Standalone case pages, with clear roles and sources.
for cid,c in CASES.items():
    path=ROOT/c['route'].strip('/')/'index.html';path.parent.mkdir(parents=True,exist_ok=True)
    anchor,group,next_id=trails.get(cid,('community','Community',None))
    next_link=f'<a class="btn primary" href="{CASES[next_id]["route"]}">Next: {e(SHORT[next_id])} →</a>' if next_id else ''
    hero=c['hero']
    hw,hh=c.get('hero_dimensions',(1600,1000))
    hero_attrs=f'width="{hw}" height="{hh}" fetchpriority="high"'
    if c.get('hero_srcset'):
        hero_attrs+=f' srcset="{e(c["hero_srcset"])}" sizes="(max-width: 900px) 94vw, 1180px"'
    hero_img=f'<img src="{hero}" alt="{e(c["hero_caption"])}" {hero_attrs}>'
    if c.get('hero_full'):
        hero_img=f'<a class="case-image-link" href="{e(c["hero_full"])}" target="_blank" rel="noopener" aria-label="View full image: {e(c["hero_caption"])}">{hero_img}<span aria-hidden="true">View full image ↗</span></a>'
    elif c.get('actions'):
        action=c['actions'][0]
        hero_img=f'<a class="case-image-link" href="{e(action["href"])}" aria-label="{e(action["label"])}">{hero_img}<span aria-hidden="true">{e(action["label"])} ↗</span></a>'
    body=f"""<main id="main"><nav class="wrap case-trail" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/work/#{anchor}">{e(group)}</a><span aria-hidden="true">/</span><span aria-current="page">{e(SHORT[cid])}</span></nav><section class="case-hero"><div class="wrap"><div class="case-heading">{case_mark(c)}<div class="eyebrow">{e(c['brand'])}</div><h1>{e(SHORT[cid])}</h1><p class="deck">{e(c['card_summary'])}</p>{case_actions(c)}</div><div class="case-meta"><div><div class="detail-label">The task</div><p>{e(clean(c['task']))}</p></div><div><div class="detail-label">My role</div><p>{e(clean(c['role']))}</p></div></div></div></section>"""
    if c.get('sleeve_series'):
        body+=sleeve_gallery(c['sleeve_series'])
    else:
        body+=f'<div class="wrap"><figure class="case-feature">{hero_img}<figcaption>{e(c["hero_caption"])}</figcaption></figure></div>'
    if cid=='community_campaigns':
        body+='<nav class="wrap library-tabs case-jumps" aria-label="Community topics"><a href="#health">Health outreach</a><a href="#youth">Youth media</a><a href="#migration">Refugee storytelling</a><a href="#charity">Charity</a></nav>'
    if c['images']:
        body+='<section class="section case-gallery"><div class="wrap">'+section_head('Project gallery','Watch the edits' if cid=='video_editing' else ('Explore the sites' if cid=='web_design' else 'Selected work'))+f'<div class="gallery-grid{" portraits" if cid=="scream7_complex" else ""}{" interface-gallery" if cid=="calpoly_aws_ehs" else ""}">'
        for g in c['images']:
            title=g.get('title',g['caption'])
            action=g.get('action','Open full image' if g.get('full') else 'Open project')
            target=g.get('full',g.get('href'))
            framing={'poster':' class="gallery-poster"','native':' class="native-art"'}.get(g.get('framing'),'')
            gw,gh=g.get('dimensions',(1000,750))
            img_attrs=f'width="{gw}" height="{gh}" loading="lazy" decoding="async"'
            if g.get('srcset'):
                img_attrs+=f' srcset="{e(g["srcset"])}" sizes="(max-width: 720px) 94vw, (max-width: 1100px) 46vw, 560px"'
            image=f'<img src="{g["src"]}" alt="{e(title)}" {img_attrs}>'
            if target:
                ext=' target="_blank" rel="noopener"' if g.get('full') else ''
                image=f'<a class="case-image-link" href="{e(target)}"{ext} aria-label="{e(action if title in action else action+": "+title)}">{image}<span aria-hidden="true">{e(action)} ↗</span></a>'
            caption=f'<strong>{e(title)}</strong><span>{e(g["caption"])}</span>' if g.get('title') else e(g['caption'])
            body+=f'<figure{framing}>{image}<figcaption>{caption}</figcaption></figure>'
        body+='</div></div></section>'
    body+='<section class="section"><div class="wrap case-process"><div><div class="eyebrow">The work</div><h2>What I did.</h2></div><div class="process-list">'
    for n,step in enumerate(c['stages'],1):
        step_anchor=f' id="{e(step["anchor"])}"' if step.get('anchor') else ''
        visual=step.get('visual')
        art=''
        if visual:
            vw,vh=visual['dimensions']
            art=f'<figure class="step-art"><a class="case-image-link" href="{e(visual["src"])}" target="_blank" rel="noopener" aria-label="View full image: {e(visual["caption"])}"><img src="{e(visual["src"])}" alt="{e(visual["caption"])}" width="{vw}" height="{vh}" loading="lazy" decoding="async"><span aria-hidden="true">View full image ↗</span></a><figcaption>{e(visual["caption"])}</figcaption></figure>'
        if cid=='community_campaigns' and step.get('anchor'):
            topic=next((row for row in community_cards if row[0]==step['anchor']),None)
            if topic:
                route=topic[3]
                detail=ROOT/route.strip('/')/'index.html'
                detail.parent.mkdir(parents=True,exist_ok=True)
                visual=step.get('visual',topic[4])
                picture=visual['src']
                topic_body=f'<main id="main"><div class="wrap breadcrumbs"><a href="/work/">Work</a> / <a href="/case-studies/community-advocacy/">Community</a></div><section class="library-hero"><div class="wrap"><div class="eyebrow">{e(topic[5] and topic[6] or "Community work")}</div><h1>{e(topic[1])}</h1><p>{e(step["text"])}</p>{links(step.get("links"))}</div></section><div class="wrap"><figure class="case-feature"><a href="{e(picture)}" target="_blank" rel="noopener"><img src="{e(picture)}" alt="{e(visual["caption"])}"></a><figcaption>{e(visual["caption"])}</figcaption></figure><a class="text-link" href="/case-studies/community-advocacy/">All community projects ↗</a></div>'
                detail.write_text(mark_outbound(head(topic[1],topic[2],route,picture)+nav('/case-studies/community-advocacy/')+topic_body+footer()))
                body+=f'<article class="process-step"{step_anchor}><span>{n:02d}</span><div><h3><a href="{route}">{e(topic[1])} ↗</a></h3><p>{e(topic[2])}</p>{links(step.get("links"))}</div></article>'
                continue
        body+=f'<article class="process-step"{step_anchor}><span>{n:02d}</span><div><h3>{e(step["title"])}</h3><p>{e(clean(step["text"]))}</p>{links(step.get("links"))}{art}</div></article>'
    sources=c.get('sources') or ([c['source']] if c.get('source') else [])
    body+=f'<section class="result-panel"><div class="eyebrow">Result / Project status</div><h2>{e(clean(c["result"]))}</h2><p class="scope">{e(clean(c["scope_note"]))}</p>{links(sources)}</section></div></div></section>'
    body+=f'<section class="cta-strip"><div class="wrap cta-box case-end"><a class="btn" href="/work/#{anchor}">← Back to {e(group.lower().replace("and ai","and AI"))}</a>{next_link}<a class="btn" href="{PORT}">Portfolio PDF ↗</a></div></section>'
    path.write_text(mark_outbound(head(c['title'],c['card_summary'],c['route'],c['hero'])+nav(c['route'])+body+footer()))
write_profile()
# Sitemap: preserve legitimate published destinations and include the expanded case library.
import xml.etree.ElementTree as ET
sp=ROOT/'sitemap.xml';tree=ET.parse(sp);ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
known={el.text for el in tree.findall('.//s:loc',ns)}
updated_routes.update({'/work/':'2026-12-29','/guest-list/':'2026-12-29'})
if 'https://sergey-ulyanov.pro/guest-list/' not in known:
    node=ET.SubElement(tree.getroot(),'{'+ns['s']+'}url')
    ET.SubElement(node,'{'+ns['s']+'}loc').text='https://sergey-ulyanov.pro/guest-list/'
    ET.SubElement(node,'{'+ns['s']+'}lastmod').text=updated_routes['/guest-list/']
for c in CASES.values():
    url='https://sergey-ulyanov.pro'+c['route']
    if url not in known:
        node=ET.SubElement(tree.getroot(),'{'+ns['s']+'}url');ET.SubElement(node,'{'+ns['s']+'}loc').text=url;ET.SubElement(node,'{'+ns['s']+'}lastmod').text=c.get('modified','2026-11-17')
for key,title,_,route,*_ in community_cards:
    if route.startswith('/case-studies/') and '#' not in route and 'https://sergey-ulyanov.pro'+route not in known:
        node=ET.SubElement(tree.getroot(),'{'+ns['s']+'}url')
        ET.SubElement(node,'{'+ns['s']+'}loc').text='https://sergey-ulyanov.pro'+route
        ET.SubElement(node,'{'+ns['s']+'}lastmod').text='2026-11-28'
for record in recognitions:
    url = 'https://sergey-ulyanov.pro' + record['href']
    if url not in known:
        node = ET.SubElement(tree.getroot(), '{'+ns['s']+'}url')
        ET.SubElement(node, '{'+ns['s']+'}loc').text = url
        ET.SubElement(node, '{'+ns['s']+'}lastmod').text = '2026-11-28'
for node in tree.getroot().findall('s:url',ns):
    url=node.find('s:loc',ns).text
    date=node.find('s:lastmod',ns)
    route=url.removeprefix('https://sergey-ulyanov.pro')
    if route in updated_routes and date is not None:date.text=updated_routes[route]
ET.register_namespace('',ns['s']);tree.write(sp,encoding='utf-8',xml_declaration=True)
print(f'Built homepage fragments, work library, about page and {len(CASES)} detailed case studies.')
# Compact current source guide. No obsolete targets are retained as performance claims.
body='<main id="main"><section class="library-hero"><div class="wrap"><div class="eyebrow">Project records</div><h1>Recognition &amp; credits</h1><p>A record of awards, selections, funding and project credits.</p><nav class="library-tabs" aria-label="Record categories"><a href="#awards">Recognition</a><a href="#credits">Project credits</a><a href="#affiliations">Affiliations</a></nav></div></section>'
body+='<section class="section" id="awards"><div class="wrap">'+section_head('Recognition','Awards, exhibitions and selections')+'<div class="compact-experience recognition-records">'
for record in recognitions:
    write_award_page(ROOT, record, head, nav, footer, links)
    body += award_index_card(record)
body+='</div></div></section><section class="section" id="credits"><div class="wrap">'+section_head('Project credits','Roles and attribution')+'<div class="compact-experience">'
for cid,c in CASES.items():
    body+=f'<article><div class="detail-label">{e(c["brand"])}</div><h3>{e(SHORT[cid])}</h3><p>{e(clean(c["scope_note"]))}</p><p style="margin-top:18px"><a class="text-link" href="{c["route"]}">Open the full case ↗</a></p></article>'
body+='</div></div></section><section class="section" id="affiliations"><div class="wrap">'+section_head('Other professional credits','Affiliations and project history')+'<div class="compact-experience">'+(ROOT/'scripts/retained-recognition.html').read_text()+'</div></div></section>'
(ROOT/'evidence/index.html').write_text(head('Project context','Role and attribution notes for the current case library.','/evidence/')+nav('/evidence/')+body+footer())

build_work(ROOT,DATA,head,nav,footer,OUT)
refresh_navigation()
