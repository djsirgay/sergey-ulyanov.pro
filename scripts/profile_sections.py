"""The public About page. Personal feedback is credited to the individual."""
from html import escape
from typing import NamedTuple

from chronology import recognition


class Voice(NamedTuple):
    slug: str
    name: str
    credit: str
    role: str
    excerpt: str
    source: str
    destination: str
    expanded: str = ""


LINKEDIN = 'https://www.linkedin.com/in/charaunic/details/recommendations/'
# Keep the quoted words separate from the project title and the author's role.
# These excerpts do not imply a brand endorsement or a client relationship.
FEATURED = (
    Voice('igor-kalitventsev', 'Igor Kalitventsev', 'YouTube · Google',
          'Head of Global Programming, YouTube Learning & Youth',
          'He understands brands, audiences, and content, and is especially strong at translating new technologies into useful workflows for creative and marketing teams.',
          'Recommendations on LinkedIn', LINKEDIN,
          'What stands out about Sergéy is his ability to connect creative vision with practical execution. He can take an ambiguous idea, clarify the business objective, organize the workflow, and turn it into a concrete system, project, or deliverable.\nHe brings a rare combination of creative judgment, strategic thinking, and operational discipline. He understands brands, audiences, and content, and is especially strong at translating new technologies into useful workflows for creative and marketing teams.'),
    Voice('kenya-hooker', 'Kenya Hooker', 'SCREAM 7 × Complex',
          'MRKT · Publicity for the Complex LA art show',
          'Your contribution and the artwork you brought to the experience — helped make the event truly special…',
          'See the selected poster', '/case-studies/scream-7-complex/',
          'Thank you so much for participating in the SCREAM 7 Complex Art Show. Your contribution and the artwork you brought to the experience — helped make the event truly special and we’re grateful to have had you be part of it.'),
    Voice('rudra-khakhar', 'Rudra Khakhar', 'Cal Poly', 'EHSRM AI/ML Student Assistant · EHS Mentor prototype',
          'The project itself is excellent and I appreciate how you used AI to recommend training and track completion which is something our department really needs.',
          'Explore EHS Mentor', '/case-studies/ai-compliance-platform/'),
    Voice('louis-colaianni', 'Louis Colaianni', 'USC', 'Professor and coauthor · Proposed cover for Authentic Voice and Speech',
          "I'm glad you're on the team as cover designer. You've fulfilled my vision and I'm grateful.",
          'See the book acknowledgment', '/recognition/authentic-voice/'),
)
OTHER_VOICES = (
    Voice('lisa-insana-bust', 'Lisa Insana', 'Codega Media',
          'Executive in Charge of Production',
          'I’ve known Sergéy for several years and have been impressed by his ability to bring structure, clarity, and momentum to complex creative projects.',
          'Recommendations on LinkedIn', LINKEDIN,
          'I’ve known Sergéy for several years and have been impressed by his ability to bring structure, clarity, and momentum to complex creative projects.\nHe understands that strong creative work depends not only on ideas, but also on effective production: defining objectives, aligning stakeholders, anticipating constraints, organizing workflows, and keeping projects moving toward a concrete deliverable.'),
    Voice('justin-pizzi', 'Justin Pizzi', 'Philadelphia International Airport',
          'VP of Strategy',
          'He excels at navigating ambiguous, multifaceted challenges, quickly identifying the underlying objective and translating broad ideas into structured plans and concrete deliverables.',
          'Recommendations on LinkedIn', LINKEDIN,
          "I've known Sergéy for several years and have always been impressed by his ability to think strategically while staying focused on execution. He excels at navigating ambiguous, multifaceted challenges, quickly identifying the underlying objective and translating broad ideas into structured plans and concrete deliverables."),
    Voice('charles-kramer', 'Charles Kramer, ACE', 'Chakravision', 'Editor & producer · The Voice (2018, 2021)',
          'I am blown away at how fast you put this together! Great job!',
          'Nominations at the Television Academy', 'https://www.televisionacademy.com/bios/charles-kramer'),
    Voice('anna-vysotskaya', 'Anna Vysotskaya', 'InCharge Energy', 'Lead Quality Assurance Engineer',
          'Sergéy combines creative thinking with attention to detail, asks the right questions, and considers both the user experience and the practical realities of implementation.',
          'Recommendations on LinkedIn', LINKEDIN),
    Voice('paul-rysiavets', 'Paul Rysiavets', 'CoVadem', 'Solutions Architect & Senior Cloud Engineer',
          "One of the things I've always appreciated about Sergéy is his curiosity and his ability to quickly connect ideas across different disciplines.",
          'Recommendations on LinkedIn', LINKEDIN),
    Voice('maria-supriyanovich', 'Maria Supriyanovich', 'Frandesa', 'HR Manager · Calendar design test · Translated from Russian',
          'Your work is impressive. We appreciated the care you put into this assignment. We’d like you to present your concepts in person to our CEO.',
          'See the Frandesa project', '/case-studies/frandesa/'),
    Voice('nadezhda-tsulaya', 'Nadezhda Tsulaya', 'Art Estel', 'CEO · Packaging design · Translated from Russian',
          'Here’s your work, Sergey… It turned out wonderfully. So beautiful, so stylish. Thank you.',
          'Watch the original video · 15 sec', 'https://www.youtube.com/watch?v=ZV9O1z8WEWI'),
    Voice('charles-kropke', 'Charles J. Kropke', 'The Windjammer Way', 'CEO, The Windjammer Way and Dragonfly Expeditions',
          'Sergey Ulyanov is a man of action and bravery. He fights for others as he continues to advance his talent-laden career.',
          'Recommendations on LinkedIn', LINKEDIN),
)


# These identify the speaker’s employer or the project context, never the source of a personal endorsement.
MARKS = {
    'igor-kalitventsev': ('youtube.svg', 'google.png'),
    'kenya-hooker': ('complex.svg',),
    'rudra-khakhar': ('calpoly.svg',),
    'louis-colaianni': ('usc.svg',),
    'justin-pizzi': ('phl.png',),
    'anna-vysotskaya': ('incharge.svg',),
    'paul-rysiavets': ('covadem.svg',),
    'maria-supriyanovich': ('frandesa.png',),
}


def voice_card(v, index):
    path = '/about/people/'
    marks = ''.join(f'<img src="/about/marks/{mark}" alt="" loading="lazy" decoding="async">' for mark in MARKS.get(v.slug, ()))
    # Retain the complete written affiliation for assistive technology.
    contexts = {
        'igor-kalitventsev':'YouTube',
        'justin-pizzi':'Philadelphia International Airport',
        'kenya-hooker':'SCREAM 7 ×',
        'rudra-khakhar':'EHS Mentor',
        'louis-colaianni':'Authentic Voice and Speech',
    }
    name, role, credit = map(escape, (v.name, v.role, v.credit))
    signature = credit
    if v.slug == 'charles-kramer':
        signature = f'{credit}<span class="emmy-credit"><img src="/chakravision/assets/emmy.webp" alt="" title="Emmy Statuette © ATAS/NATAS" width="18" height="30" loading="lazy">2× Emmy nominee</span>'
    elif marks:
        context = contexts.get(v.slug, '')
        signature = f'<span class="credit-sr">{credit}</span><span class="reader-marks" aria-hidden="true">{context}{marks}</span>'
    featured = index < len(FEATURED)
    style = 'portrait-quote' if featured else 'voice'
    excerpt = f'<span class="voice-sample">“{escape(v.excerpt, quote=False)}”</span>' if featured else ''
    lines = ''.join(f'<p>{escape(s, quote=False)}</p>' for s in (v.expanded or v.excerpt).splitlines())
    return f'''<details class="{style}" data-person="{v.slug}">
<summary><span class="reader-face"><img src="{path}{v.slug}.webp" width="100" height="100" loading="lazy" decoding="async" alt=""></span>
<span class="voice-by"><strong>{name}</strong><span class="reader-credit">{signature}</span></span>
<span class="voice-expand" aria-hidden="true">↗</span>{excerpt}</summary>
<div class="reader-body"><span class="reader-role">{role}</span>
<blockquote>{lines}</blockquote><a class="text-link" href="{escape(v.destination)}">{escape(v.source)} ↗</a></div></details>'''


def recommendations(orbit):
    total = len(FEATURED) + len(OTHER_VOICES)
    main = ''.join(voice_card(v, i) for i, v in enumerate(FEATURED))
    more = ''.join(voice_card(v, i) for i, v in enumerate(OTHER_VOICES, len(FEATURED)))
    return f'''<section class="profile-quotes" id="recommendations" aria-labelledby="voices-heading"><div class="wrap">
<div class="eyebrow">Recommendations &amp; project feedback</div>
<div class="voice-head"><h2 id="voices-heading">In their words<span>.</span></h2>
<button class="reader-open" type="button" aria-haspopup="dialog" hidden>Read all {total} <span aria-hidden="true">↗</span></button></div>
<div class="voice-leads">{main}</div>
<div class="voice-more"><h3>More voices</h3><a class="text-link" href="{LINKEDIN}">Read on LinkedIn ↗</a></div>
<div class="voice-list">{more}</div></div>
<dialog class="voice-dialog" aria-labelledby="reader-title">
<div class="reader-top"><span class="eyebrow">Recommendations <span class="reader-count"></span> / {total:02d}</span>
<button type="button" aria-label="Close recommendation" autofocus>×</button></div>
<div class="reader-content" aria-live="polite" aria-atomic="true"></div>
<div class="reader-controls"><button type="button" data-by="-1" aria-label="Previous recommendation">← <span>Previous</span></button>
<button type="button" data-by="1" aria-label="Next recommendation"><span>Next</span> →</button></div>
</dialog></section>'''
