"""A dated About view of the public recognition records and event archive."""
from html import escape


def timeline_entries(records):
    # The registry links to one banking case. Each placement belongs to a different year.
    by_id = {r['id']: dict(r) for r in records}
    banking = by_id.pop('bank')
    for year, key, title, place, text in [
        ('2012', 'bank', 'TIBO', '3rd', 'The BelRosBank website took third place in the banking category at TIBO. I researched competing sites and helped choose the developer.'),
        ('2013', 'bank-best', 'Best Bank Website', '1st', 'After the transition from BelRosBank to Alfa-Bank, our website took first place in the Best Bank Website category in Belarus.'),
        ('2014', 'bank-tibo', 'TIBO', '2nd', 'The Alfa-Bank website took second place at TIBO. On the bank side, I coordinated implementation and feedback with the developer.'),
    ]:
        by_id[key] = dict(banking, id=key, year=year, title=title, kind='Website team award',
                          description=text, position=place, action='View the three placements')

    # Keep the approved covers. Where the presentation uses a photo, keep the
    # selected piece or team ceremony visible rather than an unrelated concept.
    for key, short, title, description in [
        ('complex', 'Complex LA', 'SCREAM 7', '“IN PROGRESS” was one of the winning posters in the SCREAM 7 × Complex Art Competition. Paramount Pictures and Complex exhibited it at Complex LA.'),
        ('collodi', 'Carlo Collodi 200', '200 per Carlo Collodi', 'Museo MAGMA selected my Pinocchio poster, “VERIFY YOU ARE HUMAN,” for the international exhibition and catalogue.'),
        ('aws', 'Cal Poly × AWS', 'AI Summer Camp', 'Cal Poly DxHub and AWS selected 100 people from nearly 1,300 applicants. I joined the cohort and built EHS Mentor, a safety training prototype.'),
        ('hr', 'HR Brand', 'Silver Screen Partner Prize', 'Our Frandesa team received the special prize for corporate video at HR Brand Belarus for The Battle for the Harvest.'),
        ('white-square', 'White Square', 'White Square', 'Our team received a White Square Award for the Alfa-Bank corporate calendar at the international advertising festival in Minsk.'),
        ('cci', 'CCI Quick Grant', 'CCI Quick Grant', 'The Center for Cultural Innovation funded a year of A2IM Artist Pro membership for my independent music work.'),
        ('authentic-voice', 'Routledge', 'Authentic Voice and Speech', 'Louis Colaianni and Peter Marciano included my name in the acknowledgments of their book on teaching voice and speech.'),
        ('tuzin', 'TuzinFM', 'Heroes of the Year', 'TuzinFM shortlisted my music in Belarusian for the Discovery category under my stage name, RAY.'),
        ('innovation', 'BelRosBank', 'Innovation Ideas Contest', 'My proposal for a banking product and its digital experience won the internal ideas contest at BelRosBank, then part of Société Générale.'),
        ('motor', 'Motor Show', 'Best Advertising Game', 'BelRosBank won this category at the Minsk International Motor Show for the game visitors played at our stand.'),
        ('ministry', 'Ministry of Culture', 'Professional creative status', 'An expert commission in Belarus recognized my professional status as a creative worker. The Ministry of Culture confirmed the decision in writing.'),
    ]:
        by_id[key].update(short=short, title=title, description=description)
    by_id['white-square'].update(image='/about/people/recognition.webp', alt='White Square trophy')
    for row in by_id.values():
        row['thumbnail'] = row.get('image')
    for key in ('complex', 'hr', 'aws'):
        row = by_id[key]
        row.update(image=row['proof_image'], alt=row['proof_alt'])
    by_id['motor']['action'] = 'See the diploma'
    by_id['ministry']['action'] = 'Read the decision'
    by_id['innovation']['kind'] = 'Internal award'
    by_id['motor']['kind'] = 'Exhibitor award'
    by_id['white-square']['kind'] = 'Advertising · Team award'

    # Original acknowledgments live in the public case archive. The timeline
    # uses English event labels and links out to the corresponding letters.
    for key, year, short, title, credit, text in [
        ('salihorsk', '2015', 'Salihorsk', 'Family Day in Salihorsk', 'RAY & team', 'The local organizers thanked my team and me for helping stage a community celebration of family, love and fidelity.'),
        ('regional-festival', '2015', 'Festival production', 'Colors of the Moscow Region', 'RAY × GARD', 'The festival organizers thanked the GARD dance troupe and me for our work preparing and staging the event.'),
        ('cultural-weekend', '2016', 'Cultural Weekend', 'Moscow Jam Festival', 'RAY', 'I performed in the Cultural Weekend concert program. The Integration cultural center sent a letter recognizing my performance.'),
        ('student-of-the-year', '2016', 'Student awards', 'Student of the Year', 'RAY × GARD', 'The Russian Union of Youth thanked the GARD dance troupe and me for helping organize the Moscow stage of the national student awards.'),
    ]:
        by_id[key] = dict(id=key, year=year, short=short, title=title, kind='Letter of appreciation',
                          description=text, credit=credit, action='View the original letter',
                          href=f'/assets/work-2026/case-art/{key}.webp')
    picture = '/assets/work-2026/recognition/frandesa-employee-recognition.webp'
    by_id['frandesa'] = dict(id='frandesa', year='2019', short='Frandesa', title='Frandesa',
        description='I received a trophy at Frandesa’s annual employee awards.',
        kind='Employee recognition', image=picture, href=picture, action='View the ceremony photo',
        alt='Sergéy Ulyanov receiving a trophy at Frandesa’s employee awards')
    by_id['music-union'] = dict(id='music-union', year='2020', short='Music union',
        title='Belarusian Union of Musical Figures', kind='Professional affiliation',
        description='The union admitted me as a member in 2020.', href='/evidence/#affiliations',
        action='View the affiliation', credit='Music', edition='Belarus')
    # Keep the editorial order within each year (the two poster selections lead).
    return sorted(by_id.values(), key=lambda row: int(row['year']), reverse=True)


def cover(row):
    if 'credit' in row:
        # Event title art, not a facsimile of a certificate or membership card.
        return f'''<span class="archive-cover" aria-hidden="true">
<small>{escape(row.get('edition', 'Live performance'))} · {row['year']}</small>
<strong>{escape(row['title'])}</strong><em>{escape(row['credit'])}</em></span>'''
    if 'position' in row and row['id'] != 'bank':
        place = row['position']
        return f'''<span class="archive-rank" aria-hidden="true">{place[0]}<sup>{place[1:]}</sup></span>'''
    return f'''<img src="{escape(row['image'])}" alt="{escape(row['alt'])}" loading="lazy" decoding="async">'''


def recognition(records, orbit):
    rows = timeline_entries(records)
    steps, panels, years = [], [], {}
    for row in rows:
        key, year, title, route = (escape(row[k]) for k in ('id', 'year', 'title', 'href'))
        label = escape(row.get('short', row['title']))
        action = escape(row.get('action', 'View the record'))
        kind = escape(row['kind'])
        years.setdefault(year, []).append(f'<option value="{key}">{label}</option>')
        # The current year's selections lead with their presentation covers.
        # A regular link to each original remains available without JavaScript.
        art = note = ''
        if year == rows[0]['year'] and row.get('thumbnail'):
            art = f'''<span class="moment-thumb"><img src="{escape(row['thumbnail'])}" alt="" loading="lazy" decoding="async"></span>'''
            if key == 'complex':
                label = 'SCREAM 7 × Complex'
            note = f'<small>{kind}</small>'
        steps.append(f'''<a class="milestone" href="{route}" id="year-{key}" data-year="{key}">{art}<span class="moment-year">{year}</span><strong>{label}</strong>{note}</a>''')
        panels.append(f'''<article class="moment" id="moment-{key}" hidden>
<div class="moment-copy"><div class="eyebrow">{year} · {kind}</div><h3 id="title-{key}">{title}</h3>
<p>{escape(row['description'])}</p><a class="text-link" href="{route}">{action} ↗</a></div>
<a class="moment-art" href="{route}" aria-label="{action} · {title}, {year}" tabindex="-1">{orbit()}{cover(row)}</a></article>''')
    options = ''.join(f'<optgroup label="{year}">{"".join(items)}</optgroup>' for year, items in years.items())
    return f'''<section class="profile-awards" id="awards" aria-labelledby="awards-title"><div class="wrap">
<div class="award-title"><div><div class="eyebrow">Creative · Film · Technology</div>
<h2 id="awards-title">Awards &amp; recognition<span>.</span></h2>
<a class="text-link" href="/evidence/#awards">Recognition archive ↗︎</a></div>
<div class="award-emblem" aria-hidden="true"><img src="/about/people/recognition.webp" width="1086" height="1448" alt="" loading="lazy" decoding="async"></div></div>
<div class="timeline" id="award-timeline" role="group" aria-label="Awards and recognition, newest first">{''.join(steps)}</div>
<dialog class="award-viewer" aria-label="Awards and recognition">
<div class="award-toolbar">
<label class="chronology-jump">Browse by year <span aria-hidden="true">↓</span>
<select aria-label="Browse by year" aria-controls="award-pages">{options}</select></label>
<button type="button" class="award-close" aria-label="Close award details" autofocus>×</button></div>
<div class="moments" id="award-pages">{''.join(panels)}</div>
<div class="award-toolbar">
<button type="button" aria-controls="award-pages" aria-label="Newer recognition" data-delta="-1">← <span>Newer</span></button>
<span class="chronology-count"><b></b> / {len(rows):02d}</span>
<button type="button" aria-controls="award-pages" aria-label="Older recognition" data-delta="1"><span>Older</span> →</button></div>
<span class="chronology-status" role="status" aria-atomic="true"></span></dialog>
</div></section>'''
