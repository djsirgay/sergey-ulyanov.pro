"""The Work index and its in-page project presentations. Run build-personal-site.py --work-only."""
from html import escape as e
import json, re
from portfolio_links import mark_outbound

GROUPS = {
    'Discipline': {'campaigns':'Campaigns', 'products':'Digital', 'tools':'AI & tools', 'events':'Events',
                   'film':'Film & music', 'print':'Print & packaging', 'community':'Community', 'research':'Research'},
    'Format': {'websites':'Websites', 'apps':'Apps', 'spatial':'3D & 360°', 'video':'Video & motion',
               'identity':'Brand identity', 'posters':'Posters', 'covers':'Album art', 'outdoor':'Outdoor'},
    'Industry': {'music':'Music', 'screen':'Film & TV', 'education':'Education', 'technology':'Technology',
                 'health':'Health', 'food':'Food & drink', 'agriculture':'Agriculture', 'nonprofits':'Nonprofits'}
}
TABS = {'all':'All work', **{k:v for group in GROUPS.values() for k,v in group.items()}}
MEDIA = '/assets/work-stories/'
SITE = 'https://sergey-ulyanov.pro'
CHANNEL = 'https://www.youtube.com/channel/UCzqOHmurITZageMWh04_QiQ'
MAIN = '/downloads/Sergey_Ulyanov_Portfolio.pdf'
RESUME = '/downloads/Sergey_Ulyanov_Resume.pdf'
# Each entry belongs to every relevant category but appears just once.
# Route slug, headline, client or context, filters, portfolio plates.
INDEX = [
 ('mchappy-day','McHappy Day','McDonald’s','campaigns events community outdoor food nonprofits',[1]),
 ('long-beach','A Walk to Water','Long Beach','products tools community research spatial video',[30,31]),
 ('ai-compliance-platform','EHS Mentor','Cal Poly DxHub × AWS','tools products apps education technology',[9]),
 ('volkswagen','One Tiguan, Four Takes','Volkswagen','campaigns print spatial outdoor',[0]),
 ('scream-7-complex','SCREAM 7','Paramount Pictures × Complex','campaigns film print posters screen',[5]),
 ('carlo-collodi-200','VERIFY YOU ARE HUMAN','Museo MAGMA','campaigns print posters',[27]),
 ('spiketon-m1','A motor that walks','Spiketon M1','products tools film spatial video technology',[]),
 ('vanya-kilar','Three t.A.T.u. albums, one musician','Vanya Kilar','products film websites spatial music',[]),
 ('aleksei-volkov','After the conference','Aleksei Volkov, MD','products research websites health',[]),
 ('label-operations','From liner notes to checkout','Nostalgai Recordz','film tools products websites music',[65,66]),
 ('fanta','Taste This Winter','Fanta','campaigns film video outdoor food',[3]),
 ('a-new-breath','A New Breath','Guided practice','products tools apps', [62]),
 ('art-estel','Packaging at 5 mL','Art Estel','print campaigns tools identity',[16,17,60]),
 ('x-factor','Backstage with Walter Afanasieff','The X Factor / Main Stage','film events music screen',['walter-afanasieff']),
 ('together-apart','Together Apart','Cornetto · Cannes','campaigns film events posters screen food',[7,46]),
 ('20-minutes-to-doors','20 Minutes to Doors','Event rehearsal','events tools products apps technology',[]),
 ('music-without-makeup','Music Without Make-Up','Film premiere','events film print music screen',[38]),
 ('frandesa','From the Field to the Booth','Frandesa','events print products apps identity agriculture',[22,23,20]),
 ('joy-of-phonetics','Joy of Phonetics','Language learning','tools products research websites apps education',[]),
 ('guest-list-review','Guest List Review','Event operations','events tools products apps technology',[44]),
 ('release-to-commerce','Album cover design','RAY · Vera Brezhneva · VIA GRA','film print products covers music',[]),
 ('field-tour','A field you can revisit','Frandesa','products events spatial agriculture',[32,33]),
 ('mcdonalds-campaigns','On the menu','McDonald’s','campaigns print outdoor food',[2]),
 ('rentprimeroom','One email, three tasks','RentPrimeRoom','products campaigns',[82]),
 ('mageworx','One benefit per ad','MageWorx','products campaigns technology',[73]),
 ('motor-show','Catch a prize','BelRosBank · Motor Show','events products campaigns',[37]),
 ('societe-generale','A connected banking identity','Société Générale','print campaigns products identity',[10]),
 ('exodus-triada','Exodus Triada','Yuri Sherling','film events print music',['ex1','ex2','ex9']),
 ('battle-for-the-harvest','The Battle for the Harvest','BASF × Frandesa','film campaigns video agriculture',[11]),
 ('music-premieres','A backdrop for every shot','Music video premieres','film events print music',[39]),
 ('artist-releases','Artist releases','Sony Music projects','film campaigns covers music',[6]),
 ('frandesa-identity','Out in the world','Frandesa','campaigns print identity outdoor agriculture',[18,19,24,25,26]),
 ('web-design','Web design & e-commerce','Digital selection','products websites',[8]),
 ('video-editing','Editing & motion','Film selection','film video',[4]),
 ('palacio','A record label takes shape','Palacio','products film research identity music',[]),
 ('guchna','Where search broke down','GUCHNA','research tools film music technology',[63]),
 ('unmute-belarus','Can AI spot a missing fact?','Unmute Belarus','research tools community websites music',[64]),
 ('belarusian-language-systems','Belarusian culture as a living system','Language & culture','research community film covers music',[]),
 ('health-outreach','Community health','Vstrecha','community print events posters health nonprofits',[47]),
 ('youth-media','Youth & mentoring','Youth media','community education',[]),
 ('refugee-storytelling','Refugee Storytellers Collective','Migration','community nonprofits',[]),
 ('charity-concerts','School supplies for 57 children','Charity concert','community events music education nonprofits',[]),
 ('community-advocacy','Community work','Selected initiatives','community health nonprofits',[12])
]
# New editorial intros. Existing projects retain their full, attributed case records.
EXTRA = {
 'vanya-kilar':('vanya-kilar/cover','Vanya Kilar co-produced the title track of t.A.T.u.’s Dangerous and Moving as Xudoznik. His remix of “Ludi Invalidi” appeared on The Best under his own name. How do you find both credits?',
  'I built a bilingual site around his signature jump. Rotate the 3D scene to move from his guitar to his teaching and studio work. Search the catalog by name, song or recording code.',
  'Each recording has a direct link, a role and a source. The Interscope double LP opens with a 49-second intro. Open the full title track to find it at B5, or follow the remix to C5.',
  [('/ik/#home','Explore in 3D'),('/ik/credits/','Recording credits'),('https://interscope.com/products/dangerous-and-moving-deluxe-edition-caution-yellow-2lp','Interscope 2LP')]),
 'aleksei-volkov':('aleksei-volkov/cover','What can a colleague take away from a quick conversation at a conference? For cardiac anesthesiologist Aleksei Volkov, the answer starts with a paper he co-authored.',
  'I designed a five-language profile around one study. Each of the 283 dots represents one participant. Beside the chart, colleagues can see what Dr. Volkov contributed, open the journal and export the citation.',
  'The question form sits directly below the paper with the study already selected. On a phone, a colleague can move between the study, teaching and CV or save the contact card.',
  [('/demo/av/?lang=en','View profile'),('/demo/av/?lang=en#research','Explore the study')]),
 'spiketon-m1':('spike','How can a motor travel without spinning?',
  'I turned the five solids in Spike Dynamics’ open CAD model into a 3D assembly. I added the rails and ceramic stacks and exaggerated each step so you can follow the two grips.',
  'Rotate the motor, pause it or replay any of four stages. This is an independent explanation of the mechanism. Spike Dynamics designed the hardware.',
  [('/spike/','Explore the motor'),('/spike/credits.html','Model credits'),('/downloads/applied-ai.pdf#page=11','View the case (PDF)')]),
 '20-minutes-to-doors':('/guest-list/gala/doors.jpg','Two guests need seats together. A sponsor has just changed its logo.',
  'I built a rehearsal for the last 20 minutes before an event. A coordinator can move guests, check the proof and decide which artwork is cleared for print.',
  'Two changes leave 118 bookings in place. Check-in gets a private note. The printer gets one approved sign without guest names. The event and guest records are fictional.',
  [('/guest-list/gala/#overview','See the system'),('/guest-list/gala/','Start the rehearsal'),('/downloads/event-production.pdf#page=4','View the case (PDF)')]),
 'music-without-makeup':('cover38','Guests posing for a photograph could hide the film title.',
  'I repeated the title on both sides of the press wall at Pobeda Cinema. At breakfast, I moved the portraits and partner marks above the seated speakers.',
  'The broadcast frames show where the title lands beside a guest and above the panel.',[]),
 'joy-of-phonetics':('joy-student','How can a student pick up a lesson at home?',
  'With guidance from voice coach Louis Colaianni, I built two connected workspaces. The teacher turns one recording into an exercise. The student tries two readings of one line.',
  'Teachers can set up to three targets and reuse the exercise. Students keep their own notes and decide what to ask next. Audio stays in the browser.',
  [('/joyofphonetics/','Try the prototype')]),
 'guest-list-review':('guest-list','Why do six flagged guests need only four corrections?',
  'I built a browser tool to compare a check-in list against booking confirmations. For a shared seat or a duplicate ticket, the coordinator can inspect both rows before changing either.',
  'In the sample of 120 guests, 114 records match right away. Four approved changes clear all six flags. Staff can export the corrected list and an audit log.',
  [('/guest-list/','Review the sample'),('/guest-list/gala/#overview','See the event rehearsal')]),
 'field-tour':('cover32','A field visit shows the crop on just one day.',
  'I led a private 360° field tour from concept to launch. Drone and ground imagery let partners return to the same crop and open treatment instructions and videos.',
  'Live walks with agronomists and recordings extended the visit beyond field day. The client map is private. These pages document the experience.',[]),
 'rentprimeroom':('cover82','One message had to serve three different guest needs.',
  'I gave referrals, renters insurance and guest resources separate headings, images and actions. The layout lets a resident go straight to the relevant task.',
  'The anonymized sample shows the full sequence from subject to sign-off. It contains no recipient data.',[('/rentprimeroom/','Read the email')]),
 'motor-show':('cover37','Four loan products had to fit into one busy stand.',
  'I led concept and production of a camera game. Visitors moved a blue prop to catch prizes falling from four windows, one for each loan product.',
  'BelRosBank won Best Advertising Game at the Minsk Motor Show.',[('/recognition/motor/','See the diploma')]),
 'exodus-triada':('exodus','A concert premiere needed a life beyond opening night.',
  'I assisted composer Yuri Sherling, supported publicity for the oratorio at Tchaikovsky Concert Hall in Moscow and designed the English and Russian presentations.',
  'The composer hosts both editions. Each takes readers from the stage and performers to the press coverage.',[]),
 'music-premieres':('cover39','Two guests in a portrait. Four speakers at a table.',
  'I planned the sponsor columns for two Lolita premieres around a tight camera crop. For Voronoy, I stretched the artwork across the width of the press table.',
  'Three launches, two framing decisions. The photographs show what stayed visible in each shot.',[]),
 'label-operations':('cover65','One release needs two voices and one reliable price.',
  'I use confirmed release notes to draft collector copy and a short listener announcement. I check the wording, editions and offer. The store draws 11 editions from one price list.',
  'A three-record bundle bills two editions and counts all three for shipping. The same release facts feed both pieces of copy.',[]),
 'frandesa-identity':('/assets/work-2026/frandesa-card.webp','How does a field brand work on a billboard and in a pocket?',
  'I adapted the identity to roadside placements, product guides, a business card that doubles as a phone stand and a calendar built around the growing year.',
  'The following designs show what changes with viewing distance, paper size and production constraints.',[]),
 'palacio':('/palacio-study/palacio-wordmark.svg','A team had ideas for a record label and needed a shared visual direction.',
  'I compared five identity proposals and built artist-page concepts and an eight-section workspace for a New Earth training project.',
  'Feedback changed the scope. The public study keeps the wordmark and design decisions while protecting private recordings and artist material.',[('/palacio-study/','Read the design study')]),
 'guchna':('cover63','Which music searches fail before ranking even starts?',
  'I tested 28 searches across 307 Belarusian recordings. Fifteen requests stopped before reaching the ranking model. I checked the first six results for each of 22 answerable questions.',
  'Keyword search returned a relevant recording for 18 of 22 questions. Semantic search did so for six. My first priority would be fixing the requests that never reach the model.',
  [('/downloads/GUCHNA-Technical-Report-v1.0.pdf','Technical report (PDF)')]),
 'unmute-belarus':('cover64','Can an answer sound plausible while missing a cultural fact?',
  'I wrote 36 Belarusian prompts and an eight-part scoring guide. The exercise asks a reviewer to compare a claim with the original release and the archival record.',
  'The guide keeps a source beside the claim so a reviewer can trace each decision.',[('https://research.sergey-ulyanov.pro/system/?lang=en','Explore the research')])
}

COVERS = dict(zip(('health-outreach','refugee-storytelling','youth-media','charity-concerts'),
               ['/assets/work-2026/'+s+'.webp' for s in ('community-0','community-1','community-2','charity-school-supplies')]))
COVERS['belarusian-language-systems'] = '/assets/portfolio/unmute-belarus-buduchynia.webp'
COVERS['carlo-collodi-200'] = '/assets/work-2026/recognition-collodi.webp'
PROFILES = {
 'vanya-kilar':('The jump doubles as navigation on desktop and mobile','Different names on the records, one searchable catalog','The seven-string guitar and the classroom'),
 'aleksei-volkov':('A professional introduction in five languages','From a 283-patient study to its citation','A question for the author, with the study already selected')
}
VIDEOS = {
 'vanya-kilar':[('An interactive portrait of Vanya Kilar','/assets/work-stories/vanya-kilar/film','vanya-kilar/cover','en')],
 'aleksei-volkov':[('A physician’s profile on desktop and mobile','/assets/work-stories/aleksei-volkov/film','aleksei-volkov/cover','en')],
 'a-new-breath':[('A New Breath · 44-second walkthrough','/assets/work-stories/lake/a-new-breath','/assets/work-stories/lake/poster.jpg','en')],
 'spiketon-m1':[('How the M1 moves','/spike/assets/M1','spike','en')],
 'guest-list-review':[('Four corrections','/guest-list/walkthrough','guest-list','en')],
 '20-minutes-to-doors':[('The full rehearsal','/guest-list/gala/doors','/guest-list/gala/doors.jpg','en')],
 'joy-of-phonetics':[('For students','/joyofphonetics/media/student-v2','joy-student','en'),
                     ('For teachers','/joyofphonetics/media/teacher-v2','joy-teacher','en')],
 'long-beach':[('Linden Avenue · English','/long-beach/walk/film','long-beach-en','en'),
               ('Linden Avenue · Español','/long-beach/walk/es-film','long-beach-es','es')]
}
CAPTIONS = {
 0:'Four views of a single car',1:'From character builder to donation',2:'Restaurant, outdoor and mobile',3:'From storyboard to animation',
 4:'Four editing projects',5:'Key art and exhibition',6:'Digital release campaign',7:'A story across three formats',8:'Four digital experiences',
 9:'From policy to training',10:'A bank identity across channels',11:'Storyboards and production',12:'Three areas of advocacy',
 16:'Seven products in one family',17:'A second product line',18:'Social content and print',19:'Roadside placements',
 20:'Two levels on one footprint',22:'A field reference for agronomists',23:'A catalog organized by crop',24:'A card that becomes a phone stand',
 25:'A growing season on paper',26:'Team identity',27:'Poster and catalogue selection',30:'Linden Avenue at eye level',31:'A bilingual workshop guide',
 32:'A private 360° tour',33:'Field days and guided walks',37:'How to play',38:'Press wall and broadcast frames',39:'Portrait and panel layouts',
 44:'Review and correction log','walter-afanasieff':'Live rounds & afterparty · The X Factor / Main Stage',46:'Film publicity in Cannes',47:'Health outreach materials',
 60:'Small type on a small label',62:'Building a guided practice',63:'Search results across 307 recordings',64:'Cultural fact checking',
 65:'One set of notes, two drafts',66:'Bundle pricing and shipping',73:'Product marketing for e-commerce',82:'The three guest actions',
 'ex1':'The oratorio','ex2':'Premiere at Tchaikovsky Concert Hall','ex9':'Press coverage'
}
def art(key):
    return key if key.startswith('/') else MEDIA + key + '.webp'

def clip(slug,title,file,poster,lang):
    movie=file+'.mp4'
    track=file+'.en.vtt'
    if slug=='joy-of-phonetics':
        movie=file.replace('media/','media/joy-of-phonetics-')+'-male.mp4'
        track=file+'.vtt'
    if slug=='long-beach': track='/long-beach/walk/'+lang+'.vtt'
    language='English' if lang=='en' else 'Español'
    return f'<figure class="folio-movie"><video aria-label="{e(title)}" controls playsinline preload="none" poster="{art(poster)}" width="1920" height="1080" src="{movie}"><track kind="captions" src="{track}" srclang="{lang}" label="{language}"></video><figcaption>{e(title)}</figcaption></figure>'

def work_directory():
    def link(key):
        n=sum(key=='all' or key in row[3].split() for row in INDEX)
        name=e(TABS[key])
        return f'<a href="#{key}" data-filter="{key}" id="{key}" aria-label="{name} · {n} projects" aria-controls="collection">{name}<sup>{n}</sup></a>'

    groups=[]
    for label,keys in GROUPS.items():
        key='by-'+label.lower()
        links=''.join(link(k) for k in keys)
        groups.append(f'<section class="folio-group" id="{key}" aria-label="{label}"><h2>{label}</h2><div>{links}</div></section>')
    return f'''<div class="folio-selection">
{link('all')}
<span id="results" role="status"></span>
<button type="button" hidden aria-controls="categories" aria-expanded="true">Categories</button>
</div>
<nav class="folio-tabs" id="categories" aria-label="Browse projects">
{chr(10).join(groups)}
</nav>'''


def build_work(root,data,head,nav,footer,out):
    cases={c['route'].split('/')[2]:c for c in data['case_plans']}
    refs=json.loads((root/'scripts/work-media.json').read_text())
    def add_meta(body):
        body=re.sub(r'<!--folio:.*?<!--/folio-->','',body,flags=re.S)
        body=body.replace('</head>','<!--folio:head--><link rel="stylesheet" href="/work/gallery.css?v=8"><script src="/work/gallery.js?v=6" defer></script><!--/folio--></head>')
        return re.sub(r'("dateModified":\s*")[0-9-]+',r'\g<1>2026-12-30',body)
    def figure(src,caption,source='',first=False):
        src=art(src)
        url=e(source)
        more=f'<a href="{url}">Open PDF ↗</a>' if url else ''
        mode='fetchpriority="high"' if first else 'loading="lazy"'
        return f'<figure class="folio-plate"><a href="{src}" data-enlarge aria-label="Enlarge {e(caption)}"><img src="{src}" alt="{e(caption)}" {mode} decoding="async"><span aria-hidden="true">＋</span></a><figcaption><span>{e(caption)}</span>{more}</figcaption></figure>'
    routes=[]
    cards=[]
    for i,(slug,title,client,cats,plates) in enumerate(INDEX):
        route='/case-studies/'+slug+'/'
        routes.append(route)
        path=root/route.strip('/')/'index.html'
        path.parent.mkdir(exist_ok=True)
        c=cases.get(slug,{})
        cover=art(COVERS.get(slug, c.get('preview') or EXTRA.get(slug,[''])[0]))
        intro=c.get('card_summary') or (EXTRA[slug][1] if slug in EXTRA else client)
        result=out.get(c.get('id'),client)
        if slug=='carlo-collodi-200': intro='Pinocchio checks “I’m human” with his nose. Museo MAGMA selected my poster for its exhibition and catalogue.'
        assert (root/cover[1:]).is_file(),cover
        loading='fetchpriority="high"' if i<2 else 'loading="lazy"'
        cards.append(f'''<article class="folio-item" data-categories="{cats}" data-slug="{slug}"><a href="{route}">
<div class="folio-art"><img alt="" src="{cover}" {loading} decoding="async"><span aria-hidden="true">↗</span></div>
<div class="folio-caption"><div><small>{e(client)}</small><h3>{e(title)}</h3><p>{e(intro)}</p><span class="card-outcome">{e(result)}</span></div><span aria-hidden="true">↗</span></div></a></article>''')
        media=''.join(clip(slug,*v) for v in VIDEOS.get(slug,[]))
        for n,caption in enumerate(PROFILES.get(slug,()),1):
            media+=figure(f'{slug}/plate{n}',caption)
        for plate in plates:
            source=refs.get(str(plate)) or refs['sherling']['EN']+'#page='+plate[2:]
            media+=figure(str(plate),CAPTIONS[plate],source,not media)
        if not media: media=figure(cover,title,first=True)
        gallery=f'<section class="folio-story" aria-label="{e(title)} presentation">{media}</section>'
        if slug in EXTRA or c.get('inline_presentation'):
            if c.get('inline_presentation'):
                problem,solution,impact=c['card_summary'],c['role'],c['result']
                actions=[(a['href'],a['label']) for a in c['actions']]
                archive=''.join(figure(g['full'],g['caption']) for g in c['images'])
                gallery+=f'<section class="folio-story folio-archive" aria-label="Event posters">{archive}</section>'
            else:
                _,problem,solution,impact,actions=EXTRA[slug]
            if slug=='exodus-triada':
                actions=[(u,('English' if k=='EN' else 'Russian')+' edition (PDF)') for k,u in refs['sherling'].items()]
            primary=cats.split()[0]
            buttons=''.join(f'<a class="btn{" primary" if j==0 else ""}" href="{e(url)}">{e(label)} ↗</a>' for j,(url,label) in enumerate(actions))
            next_slug,next_name,*_=INDEX[(i+1)%len(INDEX)]
            page=head(title,problem,route,c.get('hero',cover))+nav(route)+f'''<main id="main"><div class="folio-intro"><div><div class="eyebrow">{e(client)}</div><h1>{e(title)}</h1></div><div><p>{e(problem)}</p><div class="folio-actions">{buttons}</div></div></div>
{gallery}
<div class="folio-copy"><section><h2>What I did</h2><p>{e(solution)}</p></section><section><h2>What changed</h2><p>{e(impact)}</p></section></div>
<div class="folio-next"><a href="/work/#{primary}" data-back>← {e(TABS[primary])}</a><a href="/case-studies/{next_slug}/">{e(next_name)} →</a></div>'''+footer()
            page=add_meta(page)
        else:
            page=add_meta(path.read_text())
            # Preserve the original detail, galleries, evidence links and attribution.
            end=page.index('</section>',page.index('<main'))+len('</section>')
            page=page[:end]+'<!--folio:media-->'+gallery+'<!--/folio-->'+page[end:]
        if slug in VIDEOS:
            player='<link rel="stylesheet" href="/work/player.css"><script src="/work/player.js" defer></script>'
            page=page.replace('<!--folio:head-->', '<!--folio:head-->'+player)
        bar='<div class="folio-bar"><a href="/work/" data-back>← All work</a><span>'+e(client)+'</span></div>'
        page=re.sub('(<main[^>]*>)',lambda m:m[0]+'<!--folio:bar-->'+bar+'<!--/folio-->',page,count=1)
        page=page.replace('<body>','<body class="folio-detail">')
        if slug in PROFILES:
            page=page.replace('2026-12-30','2027-01-01')
        path.write_text(mark_outbound(page))
    page=head('Work','Campaigns, films, identities, print, interactive products and research. Explore projects by Sergéy Ulyanov.','/work/',cases['mchappy-day']['hero'])+nav('/work/')+f'''
<main id="main" class="folio-index">
<div class="folio-head"><h1>Selected <em>work</em><b>.</b></h1><div><a href="{MAIN}">Portfolio PDF ↗</a><a href="{RESUME}">Résumé PDF ↗</a><a href="{CHANNEL}">Films on YouTube ↗</a></div></div>
{work_directory()}
<div id="collection">{''.join(cards)}</div>
<div class="folio-tail"><a href="/first-light/">Visit the lake ↗</a><a href="/press/#interviews">Interviews ↗</a><a href="/research/">Research archive ↗</a><a href="#main">Back to top ↑</a></div>
<details class="folio-notes"><summary>Additional contributions</summary>
<p><b>LinkedIn</b> Creative and multilingual AI evaluation, scoring and written feedback.</p>
<p><b>Google via Cara Casting</b> Eastern European-accented English speech data for AI training.</p>
<p><b>AURORA</b> Retail strategy and campaign creative adapted to stock availability during wartime.</p>
<p><b>Ericsson-related language study</b> Belarusian language expertise for speech research.</p></details>'''+footer()
    (root/'work/index.html').write_text(mark_outbound(add_meta(page).replace('2026-12-30','2027-01-01').replace('<body>','<body class="folio-page">')))
    sitemap=root/'sitemap.xml'
    xml=sitemap.read_text()
    for route in ['/work/']+routes:
        loc=f'<loc>{SITE}{route}</loc>'
        if loc not in xml:
            xml=xml.replace('</urlset>',f'  <url>{loc}<lastmod>2026-12-30</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>')
        else: xml=re.sub(re.escape(loc)+r'<lastmod>[^<]+',loc+'<lastmod>2026-12-30',xml)
        if route=='/work/' or route.split('/')[2] in PROFILES:
            xml=xml.replace(loc+'<lastmod>2026-12-30',loc+'<lastmod>2027-01-01')
    sitemap.write_text(xml)
