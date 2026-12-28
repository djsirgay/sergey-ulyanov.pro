#!/usr/bin/env python3
"""YearCompass 2026/27, redesigned for A New Breath · CC BY-NC-SA 4.0.

Run with reportlab 4.4.9 and PyMuPDF 1.26.4. Sources are the publisher's
unmodified printable editions supplied alongside this adaptation.

No arguments: rebuild the original 2026 / 2027 release at its legacy URLs.
--years 2027 2036: build the next ten A New Breath print seasons (inclusive).
"""
import argparse
from concurrent.futures import ProcessPoolExecutor
import re
import unicodedata
import fitz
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
SOURCE_YEAR = 2026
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
    label(c, x, h*.206, book["edition"], SANS, 16*scale, GOLD, "center", 2.4*scale)
    for side in (-1, 1):
        segment(c, x+side*86*scale, .213*h, x+side*133*scale, .213*h, HONEY)
    # Keep the two shores together, including on the narrow Half Letter cover.
    intro = book["intro"]
    size = min(18*scale, .82*w/pdfmetrics.stringWidth(intro, SERIF, 1))
    label(c, x, h*.128, intro, SERIF, size, SLATE, "center")



NEW_EDITIONS = {
    "pl": ("Dwa brzegi", "Dziennik na przełom roku", "Brzeg za mną", "Brzeg przede mną"),
    "lt": ("Du krantai", "Metų sandūros dienoraštis", "Krantas už manęs", "Krantas priešakyje"),
    "lv": ("Divi krasti", "Gadu mijas dienasgrāmata", "Krasts aiz muguras", "Krasts priekšā"),
    "et": ("Kaks kallast", "Aastavahetuse päevik", "Kallas mu selja taga", "Kallas mu ees"),
    "ro": ("Două maluri", "Jurnal la cumpăna dintre ani", "Malul din urmă", "Malul din față"),
}
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
ORIGIN = "https://yearcompass.com/"


def read_copy(lang):
    """Read printed lines in reading order, not the PDF's reverse object order.
    The publisher's Latvian A4 edition is already imposed on rotated spreads.
    Never translate or substitute another edition's prompts.
    """
    path, = (YEAR / "2026-27").glob(f"{lang}-*-A4-printable.pdf")
    pages = {}
    with fitz.open(path) as doc:
        assert len(doc) == (10 if lang == "lv" else 20)
        for n in range(2, 21):
            folded = len(doc) == 10
            page = doc[min(n-1, 20-n) if folded else n-1]
            k = A4[1] / page.rect.height
            parts = []
            for block in page.get_text("dict", flags=fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES)["blocks"]:
                for line in block.get("lines", []):
                    box = fitz.Rect(line["bbox"]) * page.rotation_matrix
                    x = box.x0
                    if folded:
                        right = page.rect.width / 2
                        if (box.x0 >= right) != bool(n % 2):
                            continue
                        x -= right * (n % 2)
                    x, y = x*k, box.y0*k
                    value = "".join(span["text"] for span in line["spans"])
                    value = unicodedata.normalize("NFKC", value).replace("\xad", "").strip()
                    if lang == "ro":
                        # Modern Romanian uses comma-below, not the legacy Turkish cedilla.
                        value = value.translate(str.maketrans("ţŢşŞ", "țȚșȘ"))
                    size = max(s["size"] for s in line["spans"]) * k
                    if not value or y < 40 or y > 800 or re.fullmatch(r"«\s*\d+\s*»", value):
                        continue
                    parts.append((round(y), round(x), round(size), value))
            pages[n] = sorted(parts)
            if not parts:
                raise ValueError((lang, n))
    return pages


def join_rows(rows):
    return " ".join(v for _, _, _, v in rows)


def sections(rows, threshold=21):
    result = []
    for row in rows:
        if row[2] >= threshold:
            result.append((row[3], []))
        else:
            result[-1][1].append(row)
    return result


def groups(rows, gap=30):
    out = []
    for row in rows:
        if not out or row[0] - out[-1][-1][0] > gap:
            out.append([])
        out[-1].append(row)
    return [join_rows(group) for group in out]


def book_page(c, book, w, h, n, rows, lang):
    c.saveState()
    k = h / A4[1]
    c.scale(k, k)
    w, h = w / k, A4[1]
    margin = w*.088
    width = w - 2*margin
    def line(text, y, size, face=SERIF, color=INK, align="left", x=margin, span=width, tracking=0):
        size = min(size, (span - max(0, len(text)-1)*tracking)/max(.01, pdfmetrics.stringWidth(text,face,1)))
        if size < 9:
            raise ValueError(("Small type",lang,n,size,text))
        label(c, x, h-y, text, face, size, color, align, tracking)
    def para(text, y, size=16, face=SERIF, color=INK, center=False, x=margin, span=width):
        if text:
            for v in lines(text, face, size, span):
                line(v, y, size, face, color, "center" if center else "left", x+span/2 if center else x, span)
                y += size*1.25
        return y
    def space(top, end, x=margin, span=width, blank=False):
        if end-top < 0:
            raise ValueError(("Not enough writing space",lang,n,top,end))
        count = int((end-top)/27) if not blank else 0
        for index in range(count+1):
            baseline = h-end + (end-top)*index/max(count,1)
            segment(c, x, baseline, x+span, baseline, RULE, .58)

    phase = book["phases"][0 if n<=12 else -1]
    if lang == "tr":
        phase = phase.replace("i", "İ")
    line(phase.upper(), 47, 11, SANS, GOLD, tracking=1.4, span=width-80)
    line(str(book["year"] + (n>12)), 47, 12, SANS, SLATE, "right", w-margin, tracking=1.3)
    segment(c, margin, h-60, w-margin, h-60, RULE)
    line(book["title"], 804, 14, SERIF, SLATE, span=width*.25)
    for j in range(2,21):
        x = w/2+(j-11)*10
        if j==n:
            star(c,x,42,6.5)
        else:
            disc(c,x,42,1.12,MIST)
    line(f"{n:02} / 20",804,11,SANS,SLATE,"right",w-margin,tracking=1)
    masthead = join_rows([r for r in rows if r[0]<90])
    rows = [r for r in rows if r[0]>=90]

    if n==2:
        line(masthead,112,39)
        y = 123
        for title, body in sections(rows):
            line(title,y+23,21)
            y += 45
            for p in groups(body):
                y = para(p,y,13.5,SANS,SLATE)+6
        if y>802:
            raise ValueError((lang,n,"Introduction",y))
    elif n==3:
        star(c,w/2,h-191,15)
        disc(c,w/2,h-191,25,None,HONEY)
        line(masthead,293,42,align="center",x=w/2)
        y=356
        for p in groups(rows):
            y=para(p,y,21,center=True,span=width*.86,x=margin+width*.07)+25
        boat(c,w/2,h-671,1.7)
    elif n==13:
        line(masthead,178,39,align="center",x=w/2)
        line(join_rows(rows),291,91,align="center",x=w/2)
        lake(c,w/2,376,.8*w)
    elif n in (4,8,10,11,14):
        title,body=sections(rows)[0]
        line(title,120,36)
        bottom=[r for r in body if r[0]>720]
        y=para(join_rows([r for r in body if r not in bottom]),160,16,SANS,SLATE)
        if bottom:
            para(join_rows(bottom),744,11.5,SANS,SLATE)
        space(y+31,713 if bottom else 755,blank=n in (8,11,14))
    elif n in (5,15):
        title,body=sections(rows)[0]
        line(title,117,33)
        columns=[r for r in body if r[1]>270 and r[0]<745]
        base=columns[0][0]
        y=para(join_rows([r for r in body if r[0]<base-7]),149,14,SANS,SLATE)+13
        cells=[r for r in body if base-7<=r[0]<745]
        bottom=[r for r in body if r[0]>=745]
        for col in (0,1):
            items=groups([r for r in cells if (r[1]>270)==col])
            if len(items) not in (4,5):
                raise ValueError(("Fields",lang,n,items))
            step=(733-y)/len(items)
            for i,name in enumerate(items):
                x=margin+col*(width+24)/2
                span=(width-24)/2
                top=para(name,y+i*step,15.5,x=x,span=span)
                space(top+9,y+(i+1)*step-25,x,span)
        if bottom:
            para(join_rows(bottom),743,10.5,SANS,SLATE)
    elif n in (6,7,9,16,17,18):
        parts=sections(rows)
        for part,(title,body) in enumerate(parts):
            top=101+part*346
            line(title,top,31)
            prompts=groups(body)
            if len(prompts)!=(3 if n==9 else 6):
                raise ValueError(("Prompts",lang,n,prompts))
            # Leave a separate writing line for each answer in every triplet.
            # Budget for wrapped translations before spacing the rules.
            counts=[3 if n in (16,17) or (n==7 and i in (1,2)) or (n==9 and i==0)
                    else 2 for i in range(len(prompts))]
            y=top+35
            bottom=top+(316 if n==9 else 662)
            gap=23
            for size in (17,16,15.5):
                text_height=sum(len(lines(v,SERIF,size,width))*size*1.25 for v in prompts)
                available=bottom-y-text_height-7*len(prompts)-gap*(len(prompts)-1)
                pitch=available/(sum(counts)-len(prompts))
                if pitch>=23:
                    break
            else:
                raise ValueError(("Tight writing lines",lang,n,pitch))
            for value,count in zip(prompts,counts):
                y=para(value,y,size)+7
                for j in range(count):
                    segment(c,margin,h-y,margin+width,h-y,RULE,.58)
                    if j+1<count:
                        y+=pitch
                y+=gap
    elif n in (12,19):
        split=568 if n==12 else 648
        parts=sections([r for r in rows if r[0]<split])
        if len(parts)!=(3 if n==12 else 2):
            raise ValueError(("Sections",lang,n,parts))
        starts=[107,235,363] if n==12 else [107,309]
        for i,((title,body),y) in enumerate(zip(parts,starts)):
            line(title,y,27)
            end=para(join_rows(body),y+26,14)
            bottom=(starts[i+1]-34 if i+1<len(starts) else split-29)
            space(min(end+12,bottom),bottom)
        star(c,w/2,h-split,9)
        y=split+32
        for _,_,size,s in [r for r in rows if r[0]>=split]:
            heading=size>=20
            line(s,y,20 if heading else 14,SERIF,INK if heading else SLATE,"center",w/2)
            y+=22 if heading else 17
        if y>810:
            raise ValueError((lang,n,"Closing",y))
    elif n==20:
        line(join_rows([r for r in rows if r[0]<163]),131,29,align="center",x=w/2)
        fields=[r for r in rows if 163<=r[0]<395]
        for i,(_,_,_,v) in enumerate(fields):
            x=margin+i*width*.56
            line(v,242,15,SANS,SLATE,x=x,span=width*.44)
            segment(c,x,h-221,x+.44*width,h-221,RULE)
        boat(c,w/2,h-338,1.9)
        star(c,w/2,h-283,11)
        for i,delta in enumerate((0,8,16)):
            segment(c,w/2-64+delta,h-352-i*10,w/2+64-delta,h-352-i*10,MIST)
        tail=[r for r in rows if r[0]>=395]
        step=min(19,220/max(1,len(tail)))
        for i,(_,_,_,v) in enumerate(tail):
            line(v,419+i*step,14,align="center",x=w/2)
        segment(c,margin,h-660,w-margin,h-660,RULE)
        # Always identify the actual source, not a hypothetical later publisher edition.
        source="YearCompass 2026 / 2027  ·  Invisible University International"
        original=book["year"]==SOURCE_YEAR
        change="adapted layout" if original else "layout and dates adapted"
        for i,(v,link) in enumerate([
            (source if original else "Based on "+source,ORIGIN),
            (f"A New Breath  ·  {change} by Sergey Ulyanov  ·  CC BY-NC-SA 4.0",LICENSE),
            ("yearcompass.com   /   creativecommons.org/licenses/by-nc-sa/4.0/",LICENSE),
            (URL,"https://"+URL),
        ]):
            y=689+i*21
            line(v,y,11,SANS,GOLD if i==0 else SLATE,"center",w/2)
            if i==2:
                left=(w-pdfmetrics.stringWidth(v,SANS,11))/2
                split=left+pdfmetrics.stringWidth("yearcompass.com   /",SANS,11)
                c.linkURL(ORIGIN,(left,h-y-4,split,h-y+14),relative=1)
                c.linkURL(LICENSE,(split,h-y-4,w-left,h-y+14),relative=1)
            else:
                c.linkURL(link,(margin,h-y-4,w-margin,h-y+14),relative=1)
    c.restoreState()


FOLIOS = [(20-i,1+i) if i%2==0 else (1+i,20-i) for i in range(10)]
FORMATS = {"a4": A4, "letter": letter, "a5": landscape(A4), "half": landscape(letter)}

def build(book, pages, lang, size, directory):
    paper = FORMATS[size]
    folded = size in ("a5", "half")
    w, h = paper[0] / (2 if folded else 1), paper[1]
    destination = directory / f"{lang}-{size}.pdf"
    c = Canvas(str(destination), pagesize=paper, lang=lang, invariant=1,
               initialFontName=SERIF, pageCompression=1)
    if book["year"]==SOURCE_YEAR:
        c.setTitle(f'{book["title"]} | YearCompass {book["edition"]}')
        c.setAuthor("YearCompass · Invisible University International")
        c.setSubject("Adapted layout by Sergey Ulyanov · CC BY-NC-SA 4.0 · " + LICENSE)
    else:
        c.setTitle(f'{book["title"]} {book["edition"]} | {BRAND}')
        c.setAuthor("Sergey Ulyanov · YearCompass · Invisible University International")
        c.setSubject("Layout and dates adapted from YearCompass 2026 / 2027 · CC BY-NC-SA 4.0 · " + LICENSE)
    c.setCreator(BRAND)
    for spread in FOLIOS if folded else [(p,) for p in range(1, 21)]:
        for side, leaf in enumerate(spread):
            c.saveState()
            c.translate(side * w, 0)
            if leaf == 1:
                front(c, book, w, h)
            else:
                book_page(c, book, w, h, leaf, pages[leaf], lang)
            c.restoreState()
        if folded:
            segment(c, w, 15, w, 23, MIST)
            segment(c, w, h-15, w, h-23, MIST)
        c.showPage()
    c.save()


def check_edition(path, pages, year=SOURCE_YEAR):
    """Check every printed prompt on its own leaf after final PDF encoding."""
    with fitz.open(path) as doc:
        folded=path.stem.endswith(("-a5","-half"))
        assert len(doc)==(10 if folded else 20)
        assert f"{year} / {year+1}" in doc.metadata["title"]
        for page in doc:
            leaves=FOLIOS[page.number] if folded else (page.number+1,)
            width=page.rect.width/len(leaves)
            if 20 in leaves:
                links=page.get_links()
                assert len(links)==5 and all(l["from"].x1<=width for l in links)
                for token,target in (("yearcompass.com",ORIGIN),("creativecommons.org",LICENSE),
                                     (URL,"https://"+URL)):
                    assert any(l.get("uri")==target and l["from"].intersects(box)
                               for box in page.search_for(token) for l in links), (path,token)
            for side,n in enumerate(leaves):
                area=fitz.Rect(side*width,0,(side+1)*width,page.rect.height)
                printed="".join(page.get_text(clip=area).split())
                if n==1:
                    assert f"{year}/{year+1}" in printed, (path,"Cover")
                    continue
                header=fitz.Rect(area.x0+width*.75,0,area.x1,area.height*.08)
                assert "".join(page.get_text(clip=header).split())==str(year+(n>12)), (path,n,"Year")
                if n==20:
                    assert "YearCompass2026/2027" in printed, (path,"Source credit")
                for y,_,_,text in pages[n]:
                    if y<90 and n not in (2,3,13):
                        continue  # replaced the running header with the shore title
                    if "".join(text.split()) not in printed:
                        raise ValueError((path,n,"Missing source text",text))
            for block in page.get_text("dict")["blocks"]:
                for row in block.get("lines",[]):
                    x,y,right,bottom=row["bbox"]
                    if not page.rect.contains(fitz.Rect(row["bbox"])) or (folded and x<width<right):
                        raise ValueError((path,page.number+1,"Outside page or across fold"))


def build_language(lang, book, first, last):
    source=read_copy(lang)
    shores=book["phases"][0]+"  /  "+book["phases"][-1]
    for year in range(first,last+1):
        legacy=year==SOURCE_YEAR
        output=YEAR if legacy else YEAR / "editions" / str(year)
        directory=output / "pdf"
        directory.mkdir(parents=True,exist_ok=True)
        book.update(year=year,edition=f"{year} / {year+1}",
                    intro=("YearCompass  ·  " if legacy else "")+shores)
        # The only date within the source prompts is the page 13 year.
        # Replace both dates in one pass so 2026→2027 is not incremented twice.
        pages={n:[(y,x,size,re.sub(r"(?<!\d)202[67](?!\d)",
                  lambda m:str(year+int(m[0])-SOURCE_YEAR),text))
                  for y,x,size,text in rows] for n,rows in source.items()}
        for size in FORMATS:
            build(book, pages, lang, size, directory)
            check_edition(directory / f"{lang}-{size}.pdf",pages,year)
        with fitz.open(directory / (lang+"-a4.pdf")) as doc:
            doc[0].get_pixmap(matrix=fitz.Matrix(1.25,1.25)).save(str(output / (lang+".jpg")), jpg_quality=91)
    print(f"Built {lang} ({first}–{last}): {', '.join(FORMATS)}",flush=True)


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--years",type=int,nargs=2,metavar=("FIRST","LAST"),
                        default=(SOURCE_YEAR,SOURCE_YEAR))
    first,last=parser.parse_args().years
    if not SOURCE_YEAR<=first<=last<9999:
        parser.error("Expected an inclusive range of starting years from 2026 onwards")
    source = (YEAR / "content.js").read_text(encoding="utf-8")
    books = json.loads(source[source.index("{"):source.rindex("}") + 1])
    for lang,(title,subtitle,behind,ahead) in NEW_EDITIONS.items():
        books[lang] = dict(title=title,subtitle=subtitle,phases=[behind,ahead])
    with ProcessPoolExecutor(max_workers=3) as pool:
        jobs=[pool.submit(build_language,lang,book,first,last) for lang,book in books.items()]
        for job in jobs:
            job.result()
