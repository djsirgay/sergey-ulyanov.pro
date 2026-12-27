#!/usr/bin/env python3
"""Rebuild the static Two Shores editions with Python 3 and reportlab 4.4.9.

Run from any directory. The reading editions print at full size. Print the
booklets at full size, landscape, duplex on the short edge. Nest the three
sheets in order, outside first, and fold along the two central ticks.

Refresh each website cover from first-light/year using:
pdftoppm -f 1 -l 1 -scale-to 1050 -jpeg -jpegopt quality=89,optimize=y -singlefile pdf/en-a4.pdf en
Replace en with the desired language code in both places.
"""

import json
from math import cos, pi, sin
from pathlib import Path
from random import Random

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4, landscape, letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas


HERE = Path(__file__).resolve().parent
YEAR = HERE.parent / "first-light" / "year"
FONTS = HERE / "two-shores-fonts"
URL = "sergey-ulyanov.pro/first-light/year/"
EDITION = "2026 / 2027"
BRAND = "A New Breath"
SERIF, SANS = "Libertine", "Rubik"

for family, filename in [(SERIF, "LinLibertine_R_G.ttf"), (SANS, "Rubik-Regular.ttf")]:
    pdfmetrics.registerFont(TTFont(family, str(FONTS / filename)))

INK, SLATE, MIST, RULE = map(HexColor, ("#102739", "#3B586C", "#88A7B5", "#ACBFC5"))
GOLD, HONEY, PALE, WHITE = map(HexColor, ("#96601E", "#DE9F3D", "#FFDE96", "#FFFFFF"))


def label(c, x, y, text, face, size, color=INK, align="left", tracking=0):
    """Keep the tracking out of the optical center calculation after the last letter."""
    missing = {ch for ch in text if not pdfmetrics.getFont(face).face.charToGlyph.get(ord(ch))}
    if missing:
        raise ValueError(f"Missing {face} glyphs: {missing}")
    width = pdfmetrics.stringWidth(text, face, size) + (len(text) - 1) * tracking
    x -= width * {"left": 0, "center": .5, "right": 1}[align]
    c.setFillColor(color)
    c.setFont(face, size)
    c.drawString(x, y, text, charSpace=tracking)


def lines(text, face, size, width):
    """Balance short passages, avoiding an isolated last word."""
    words = text.split()
    measure = lambda s: pdfmetrics.stringWidth(s, face, size)
    if measure(text) <= width:
        return [text]
    best = {len(words): (0, [])}
    for i in reversed(range(len(words))):
        candidates = []
        for j in range(i + 1, len(words) + 1):
            line = " ".join(words[i:j])
            gap = width - measure(line)
            if gap < 0:
                break
            cost, rest = best[j]
            penalty = size**2 * 10 if len(words[j - 1]) <= 2 and rest else 0
            candidates.append((cost + gap**2 + penalty, [line] + rest))
        if not candidates:
            raise ValueError(f"Line cannot fit: {text}")
        best[i] = min(candidates)
    return best[0][1]


def segment(c, x, y, xx, yy, color, weight=.6):
    c.setStrokeColor(color)
    c.setLineWidth(weight)
    c.line(x, y, xx, yy)


def disc(c, x, y, r, color, stroke=None, weight=.6):
    if stroke:
        c.setStrokeColor(stroke)
        c.setLineWidth(weight)
    if color:
        c.setFillColor(color)
    c.circle(x, y, r, fill=bool(color), stroke=bool(stroke))


def polygon(c, points, color):
    path = c.beginPath()
    path.moveTo(*points[0])
    for p in points[1:]:
        path.lineTo(*p)
    path.close()
    c.setFillColor(color)
    c.drawPath(path, stroke=0, fill=1)


def star(c, x, y, radius, color=HONEY):
    points = []
    for i in range(16):
        a = i * pi / 8
        r = radius * (.22 if i % 2 else .6 if i % 4 else 1)
        points.append((x + r * cos(a), y + r * sin(a)))
    polygon(c, points, color)


def pine(c, x, y, height, color, rng):
    """A gently irregular silhouette, including the fine needles of each bough."""
    segment(c, x, y, x, y + .87 * height, color, .026 * height)
    layers = max(4, int(height / 5.4))
    sides = []
    for direction in (-1, 1):
        points = []
        for n in range(1, layers + 1):
            level = n / layers
            tip = y + height * (1 - .9 * level + .1 * rng.random() / layers)
            reach = height * direction * (.013 + level * rng.uniform(.09, .18))
            points.extend([(x + .35 * reach, tip + .73 * height / layers),
                           (x + reach, tip), (x + .5 * reach, tip + .09 * height / layers)])
        sides.append(points)
    polygon(c, [(x, y + height)] + sides[0] + sides[1][::-1], color)


def dome(c, x, y, r):
    """A lit, triangulated half-dome with an open door and a low deck."""
    c.saveState()
    c.translate(x, y)
    c.scale(r, r)
    rim = [(cos(i * pi / 8), sin(i * pi / 8)) for i in range(9)]
    mid = [(.9, 0), (.55, .44), (0, .6), (-.55, .44), (-.9, 0)]
    polygon(c, rim, PALE)
    for i in range(4):
        polygon(c, [rim[2*i], rim[2*i+1], mid[i+1]], WHITE)
        polygon(c, [mid[i], mid[i+1], rim[2*i]], (HONEY, PALE, WHITE, HONEY)[i])
        for j in (0, 1, 2):
            segment(c, *mid[i+1], *rim[2*i+j], INK, .024)
        segment(c, *mid[i], *mid[i+1], INK, .024)
    for a, b in zip(rim, rim[1:]):
        segment(c, *a, *b, INK, .042)
    for dx in (.55, -.55):
        segment(c, dx, .44, 0, 0, INK, .024)
    for dx in (.9, -.9):
        segment(c, dx, 0, dx * .61, .44, INK, .024)
    polygon(c, [(-.16, 0), (-.16, .34), (0, .44), (.16, .34), (.16, 0)], INK)
    segment(c, -1.12, 0, 1.12, 0, INK, .08)
    c.restoreState()


def boat(c, x, y, size=1):
    c.saveState()
    c.translate(x, y)
    c.scale(size, size)
    polygon(c, [(-20, 6), (-8, 4), (8, 4), (19, 6), (12, 0), (-12, 0)], INK)
    segment(c, -11, 3, 11, 3, PALE, .7)
    segment(c, -5, 8, 9, -3, INK, 1)
    segment(c, 8, -2, 11, -4, INK, 1.6)
    for u, v, w in [(-23, -2, 16), (-15, -6, 25), (14, -3, 13), (-3, -9, 19)]:
        segment(c, u, v, u + w, v, SLATE)
    c.restoreState()


def lake(c, center, horizon, width):
    """A 500-unit woodcut. Leave both sky and water largely unprinted."""
    rng = Random(2726)
    c.saveState()
    c.translate(center, horizon)
    c.scale(width / 500, width / 500)
    c.setLineCap(1)
    c.setLineJoin(1)
    disc(c, 0, 75, 87, None, PALE, .95)
    disc(c, 0, 75, 56, None, HONEY, .7)
    for i in range(80):
        a = i * pi / 40
        length = 52 if i % 10 == 0 else 48 if i % 5 == 0 else 44
        segment(c, 40*cos(a), 75 + 40*sin(a), length*cos(a), 75 + length*sin(a), HONEY)
    disc(c, 0, 75, 35, PALE)
    disc(c, -3, 81, 28, HexColor("#FFE9B8"))
    for angle in (.18, .7, 2.19, 2.84, 3.35):
        disc(c, 87*cos(angle), 75 + 87*sin(angle), 2.1, HONEY)
    for _ in range(73):
        x, y = rng.uniform(-199, 199), rng.uniform(42, 167)
        if (x / 220)**2 + (y / 177)**2 < 1 and x*x + (y - 75)**2 > 3600:
            disc(c, x, y, rng.uniform(.32, 1), rng.choice((MIST, HONEY)))
    for x, y, r in ((0, 162, 13), (-106, 87, 5), (132, 102, 6), (-55, 116, 4),
                    (-156, 100, 3.5), (68, 58, 4)):
        star(c, x, y, r)

    # Successive ridgelines reach the water at different depths.
    for ridge, col in [
        ([(-199, 0), (-190, 48), (-155, 37), (-117, 54), (-89, 38), (-74, 41),
          (-8, 18), (56, 37), (76, 33), (115, 55), (156, 45), (199, 0)], "#DFEBEC"),
        ([(-212, 0), (-197, 46), (-167, 62), (-113, 29), (-94, 32), (-38, 11),
          (27, 8), (77, 24), (111, 22), (164, 61), (212, 0)], "#ACC5CB"),
        ([(-212, 0), (-199, 35), (-163, 27), (-126, 36), (-68, 14), (-3, 3),
          (81, 9), (125, 27), (174, 21), (207, 40), (212, 0)], "#7497A6"),
    ]:
        edge = []
        for (x1, y1), (x2, y2) in zip(ridge, ridge[1:]):
            for x in range(x1, x2, 3):
                edge.append((x, y1 + (x-x1)/(x2-x1)*(y2-y1) + rng.uniform(-1.8, 1.8)))
        polygon(c, edge + [ridge[-1]], HexColor(col))
    segment(c, -210, 0, 210, 0, SLATE)

    # Broken, tapering horizontal lines leave paper white between the ripples.
    for i in range(190):
        y = rng.uniform(-93, -3)
        x = rng.uniform(-208, 208)
        if abs(x) < 248 + 1.35*y:
            length = rng.uniform(2, 33)
            segment(c, x, y, x + length, y, rng.choice((MIST, RULE)), rng.uniform(.36, .82))
    for i in range(30):
        y = -2.85 * i - 1
        radius = rng.uniform(15, 43) * (1 - i / 44)
        x = rng.uniform(-7, 7)
        segment(c, x-radius, y, x+radius, y, WHITE, 2.8)
        segment(c, x-radius, y, x+radius, y, HONEY if i % 3 else PALE, rng.uniform(.84, 1.94))
    for side in (-1, 1):
        for x in range(77, 226, 5):
            pine(c, side*x, -5, rng.uniform(.08, .33)*(x - 47), SLATE, rng)
        polygon(c, [(side*x, y) for x, y in [(69, -6), (143, 10), (197, 24), (225, 7),
                                             (233, -6)]], SLATE)
        for i in range(46):
            x = rng.uniform(90, 207)
            y = rng.uniform(-45, -13)
            end = x + rng.uniform(7, 40)
            segment(c, side*x, y, side*end, y, SLATE, rng.uniform(.4, 1.4))
        for x, height in [(238, 58), (226, 90), (216, 67), (206, 123), (192, 84),
                          (180, 52), (171, 69), (161, 41), (151, 50), (140, 62),
                          (132, 29), (120, 40), (109, 23), (100, 25), (91, 14)]:
            if side == -1 and x < 158:
                continue
            pine(c, side*x, -10, height * rng.uniform(.76, 1.1), INK, rng)
        shore = [(71,-14), (89,-8), (149, -1), (180, 3), (218, -5), (233,-11), (248,-14)]
        polygon(c, [(side*x, y) for x, y in shore], INK)
        segment(c, side*69, -14, side*249, -14, INK, 1.4)
        segment(c, side*94, -18, side*217, -18, INK, 1.3)
    dome(c, -124, -3, 29)
    for i in range(7):
        radius = rng.uniform(4, 15)
        segment(c, -123-radius, -17-i*3, -123+radius, -17-i*3, HONEY, 1.6)
    boat(c, 70, -63, 1.15)
    c.restoreState()


def front(c, book, w, h):
    x = w / 2
    scale = h / 800
    label(c, x, h*.906, BRAND.upper(), SANS, 12*scale, GOLD, "center", 3*scale)
    label(c, x, h*.776, book["title"], SERIF, 82*scale, INK, "center")
    label(c, x, h*.72, book["subtitle"], SANS, 16*scale, SLATE, "center")
    lake(c, x, h*.407, min(.835*w, .62*h))
    label(c, x, h*.206, EDITION, SANS, 16*scale, GOLD, "center", 2.4*scale)
    for side in (-1, 1):
        segment(c, x+side*86*scale, .213*h, x+side*133*scale, .213*h, HONEY)
    intro = lines(book["intro"], SERIF, 18*scale, .62*w)
    for i, line in enumerate(intro):
        label(c, x, h*.128-i*22*scale, line, SERIF, 18*scale, SLATE, "center")


def back(c, book, w, h):
    x = w / 2
    scale = h / 800
    star(c, x, .72*h, 11*scale)
    disc(c, x, .72*h, 17*scale, None, HONEY)
    for i in range(3):
        disc(c, x, (.675-.024*i)*h, (1.8-.4*i)*scale, HONEY)
    boat(c, x, .568*h, 1.9*scale)
    for dx, dy, length in [(-72, 2, 21), (46, 2, 18), (-91, -8, 26), (58, -8, 31),
                           (-51, -24, 43), (9, -25, 21), (-18, -33, 21)]:
        segment(c, x+dx*scale, .568*h+dy*scale, x+(dx+length)*scale, .568*h+dy*scale, MIST)
    for i, line in enumerate(lines(book["close"], SERIF, 30*scale, .67*w)):
        label(c, x, h*(.423-.046*i), line, SERIF, 30*scale, INK, "center")
    label(c, x, .144*h, BRAND.upper(), SANS, 11*scale, GOLD, "center", 2.4*scale)
    label(c, x, .105*h, URL, SANS, 12*scale, SLATE, "center")
    c.linkURL("https://" + URL, (.24*w, .096*h, .76*w, .123*h))


def chapter(c, book, w, h, index, lang):
    title, guide, *questions = book["chapters"][index]
    phase = 0 if index < 4 else 1 if index < 6 else 2
    heading = book["phases"][phase]
    if lang == "tr":
        heading = heading.replace("i", "İ")
    scale = h / 800
    margin = w * .094
    width = w - 2*margin
    y = h * .921

    # A small chart of the passage, with one star for today's chapter.
    label(c, margin, y, heading.upper(), SANS, 11*scale, GOLD, tracking=1.45*scale)
    label(c, w-margin, y, ("2026", EDITION, "2027")[phase], SANS, 11*scale, SLATE,
          "right", tracking=1.15*scale)
    segment(c, margin, .902*h, w-margin, .902*h, RULE)
    size = min(41*scale, width / pdfmetrics.stringWidth(title, SERIF, 1))
    label(c, margin, .837*h, title, SERIF, size)
    guide_lines = lines(guide, SANS, 14*scale, width)
    for i, row in enumerate(guide_lines):
        label(c, margin, h*(.796-.024*i), row, SANS, 14*scale, SLATE)
    top = min(.726, .776 - len(guide_lines)*.024) * h
    block = (top - h*.059) / 2
    for j, question in enumerate(questions):
        start = top - block*j
        prompt = lines(question, SERIF, 21*scale, width)
        for i, row in enumerate(prompt):
            label(c, margin, start-i*25*scale, row, SERIF, 21*scale, INK)
        # A folded booklet needs the same real pen clearance as a full sheet.
        first = start - (len(prompt)-1)*25*scale - max(26, scale*34)
        last = start - block + 40*scale
        intervals = int((first-last) / 22)
        if intervals < 3:
            raise ValueError(f"Insufficient writing space: {lang} {title}")
        for i in range(intervals + 1):
            y = first + (last-first) * i / intervals
            segment(c, margin, y, w-margin, y, RULE, .48)

    y = h*.056
    label(c, margin, y, book["title"], SERIF, 14*scale, SLATE)
    for j in range(10):
        x = w/2 + (j-4.5) * 13*scale
        if j == index:
            star(c, x, y+4*scale, 7*scale)
        else:
            disc(c, x, y+4*scale, 1.38*scale, MIST)
    label(c, w-margin, y, f"{index + 1:02} / 10", SANS, 11*scale, SLATE, "right", scale)


# Physical page numbers as seen from the printer. Leaf 1 is the front cover.
FOLIOS = [(12, 1), (2, 11), (10, 3), (4, 9), (8, 5), (6, 7)]
FORMATS = {"a4": A4, "letter": letter, "a5": landscape(A4), "half": landscape(letter)}


def build(book, lang, size):
    paper = FORMATS[size]
    imposes = size in ("a5", "half")
    w, h = paper[0] / (2 if imposes else 1), paper[1]
    destination = YEAR / "pdf" / f"{lang}-{size}.pdf"
    destination.parent.mkdir(exist_ok=True)
    c = Canvas(str(destination), pagesize=paper, lang=lang, invariant=1,
               initialFontName=SERIF, pageCompression=1)
    c.setTitle(f'{book["title"]} | {EDITION}')
    c.setAuthor(BRAND)
    c.setSubject(book["subtitle"])
    c.setCreator(BRAND)
    for spread in FOLIOS if imposes else [(p,) for p in range(1, 13)]:
        for side, leaf in enumerate(spread):
            c.saveState()
            c.translate(side * w, 0)
            if leaf == 1:
                front(c, book, w, h)
            elif leaf == 12:
                back(c, book, w, h)
            else:
                chapter(c, book, w, h, leaf - 2, lang)
            c.restoreState()
        if imposes:
            segment(c, w, 15, w, 23, MIST)
            segment(c, w, h-15, w, h-23, MIST)
        c.showPage()
    c.save()


if __name__ == "__main__":
    source = (YEAR / "content.js").read_text(encoding="utf-8")
    books = json.loads(source[source.index("{"):source.rindex("}") + 1])
    for lang, book in books.items():
        if len(book["chapters"]) != 10 or any(len(row) != 4 for row in book["chapters"]):
            raise ValueError(f"Expected 10 chapters with two prompts each in {lang}")
        for size in FORMATS:
            build(book, lang, size)
        print(f"Built {lang}: {', '.join(FORMATS)}")
