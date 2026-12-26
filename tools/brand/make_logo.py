"""Mintcab Games logo: a mint toy taxi (top-down, Sticker Toy Town style) plus a Fredoka Bold wordmark.

Layer recipe copied from the Honkaroo wordmark (resources/logo_wordmark.svg): a hard colored shadow layer
offset 16 units down, an ink outline layer (stroke 26, round joins), then the cream fill.
Revision 2 (owner notes): no clipping (bounds measured, not guessed), an 'i'-wide gap before the M,
a 30% bigger roof sign, a wider windshield, side mirrors, and a simplified favicon.

Usage (Python 3.10+, with `pip install fonttools brotli uharfbuzz`):
    python3 tools/brand/make_logo.py <Fredoka-Bold .ttf or .woff2> <output folder>
The output folder gets the one-line logo, the stacked logo, the detailed icon and the favicon as SVG. Copy the
approved files to public/brand/ (and the favicon to src/app/icon.svg) by hand after checking them.
"""
import io
import math
import sys
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONT, OUT = Path(sys.argv[1]), Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

INK, CREAM, MINT = "#2B2D42", "#FFF8EC", "#16B47C"
MINT_ROOF, MINT_SHADE = "#4CC598", "#118C61"   # base lightened 18% / darkened 22% (STYLE_GUIDE 5.2)
SHADOW = "#0E7A54"                              # hard shadow: mint, darkened, so it reads apart from the mint body
WINDOW, HEADLIGHT, TAIL = "#2B3550", "#FFF3C4", "#E8394A"
SIZE = 170                                      # same type size as the Honkaroo wordmark (cap height ~119)
OUTLINE, SHADOW_DY, RIM = 26, 16, 7

font = TTFont(FONT)
buf = io.BytesIO(); font.flavor = None; font.save(buf)
hbfont = hb.Font(hb.Face(buf.getvalue()))
gs, order = font.getGlyphSet(), font.getGlyphOrder()
scale = SIZE / font["head"].unitsPerEm


def text_path(text, x0=0.0, tracking=0.0):
    """Shaped outline of text at the baseline y=0. Returns (path d, (xmin, ymin, xmax, ymax))."""
    b = hb.Buffer(); b.add_str(text); b.guess_segment_properties()
    hb.shape(hbfont, b, {"kern": True, "liga": True})
    x, parts, bp = x0, [], BoundsPen(gs)
    for info, pos in zip(b.glyph_infos, b.glyph_positions):
        t = (scale, 0, 0, -scale, x + pos.x_offset * scale, 0)
        pen = SVGPathPen(gs)
        glyph = gs[order[info.codepoint]]
        glyph.draw(TransformPen(pen, t)); glyph.draw(TransformPen(bp, t))
        parts.append(pen.getCommands())
        x += pos.x_advance * scale + tracking
    return " ".join(p for p in parts if p), bp.bounds


# --- taxi, drawn nose-up in a 100 x 190 box ---
BODY = "M42 6H58A36 36 0 0 1 94 42V168A16 16 0 0 1 78 184H22A16 16 0 0 1 6 168V42A36 36 0 0 1 42 6Z"
MIRRORS = '<rect x="-5" y="52" width="16" height="12" rx="5"/><rect x="89" y="52" width="16" height="12" rx="5"/>'


def silhouette_points():
    """Sample the body outline and the mirrors, for exact bounds after rotation."""
    pts = []
    for (cx, cy, r, a0, a1) in [(42, 42, 36, 180, 270), (58, 42, 36, 270, 360), (78, 168, 16, 0, 90), (22, 168, 16, 90, 180)]:
        for i in range(19):
            a = math.radians(a0 + (a1 - a0) * i / 18)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    pts += [(-5, 52), (-5, 64), (105, 52), (105, 64)]
    return pts


def checks(x, y, cols, rows, size):
    return "".join(
        f'<rect x="{x + c * size:.2f}" y="{y + r * size:.2f}" width="{size:.2f}" height="{size:.2f}" fill="{INK if (r + c) % 2 == 0 else CREAM}"/>'
        for r in range(rows) for c in range(cols))


def taxi_inner(uid):
    cs = 10.4  # 6 x 2 checks, 30% bigger than revision 1
    return f"""
  <rect x="20" y="52" width="60" height="104" rx="20" fill="{MINT_ROOF}"/>
  <path d="M15 46H85L76 80H24Z" fill="{WINDOW}"/>
  <rect x="30" y="144" width="40" height="8" rx="4" fill="{WINDOW}" opacity=".45"/>
  <rect x="14" y="88" width="72" height="31" rx="8" fill="{CREAM}" stroke="{INK}" stroke-width="4.5"/>
  <clipPath id="sign-{uid}"><rect x="18.8" y="93.1" width="{6 * cs}" height="{2 * cs}" rx="3"/></clipPath>
  <g clip-path="url(#sign-{uid})">{checks(18.8, 93.1, 6, 2, cs)}</g>
  <g fill="{HEADLIGHT}" stroke="{INK}" stroke-width="3.5"><circle cx="24" cy="24" r="9"/><circle cx="76" cy="24" r="9"/></g>
  <g fill="{TAIL}"><rect x="15" y="176" width="16" height="6" rx="2"/><rect x="69" y="176" width="16" height="6" rx="2"/></g>"""


def place_for(cx, cy, angle, k):
    return f"translate({cx:.2f} {cy:.2f}) rotate({angle}) scale({k:.4f}) translate(-50 -95)"


def taxi_bounds(cx, cy, angle, k, stroke):
    a = math.radians(angle)
    xs, ys = [], []
    for (px, py) in silhouette_points():
        x, y = (px - 50) * k, (py - 95) * k
        xs.append(cx + x * math.cos(a) - y * math.sin(a)); ys.append(cy + x * math.sin(a) + y * math.cos(a))
    s = stroke / 2
    return min(xs) - s, min(ys) - s, max(xs) + s, max(ys) + s + SHADOW_DY


def taxi_svg(cx, cy, angle, k, uid):
    """Full sticker taxi centred at (cx, cy). Outline and rim widths match the wordmark in final units."""
    place = place_for(cx, cy, angle, k)
    sw = (OUTLINE + 2 * RIM) / k
    sil = f'<path d="{BODY}"/>{MIRRORS}'
    svg = f"""
 <g transform="translate(0 {SHADOW_DY})"><g transform="{place}" fill="{SHADOW}" stroke="{SHADOW}" stroke-width="{sw:.2f}" stroke-linejoin="round">{sil}</g></g>
 <g transform="{place}">
  <g fill="{INK}" stroke="{INK}" stroke-width="{sw:.2f}" stroke-linejoin="round">{sil}</g>
  <g fill="{MINT_SHADE}" stroke="{CREAM}" stroke-width="{2 * RIM / k:.2f}" paint-order="stroke">{MIRRORS}</g>
  <path d="{BODY}" fill="{MINT}" stroke="{CREAM}" stroke-width="{2 * RIM / k:.2f}" paint-order="stroke"/>{taxi_inner(uid)}
 </g>"""
    return svg, taxi_bounds(cx, cy, angle, k, OUTLINE + 2 * RIM)


def word_layers(d, uid="w"):
    import re
    d = re.sub(r"-?\d+\.\d+", lambda m: f"{float(m.group()):.1f}".rstrip("0").rstrip("."), d)
    return f"""
 <defs><path id="{uid}" d="{d}"/></defs>
 <use href="#{uid}" transform="translate(0 {SHADOW_DY})" fill="{SHADOW}" stroke="{SHADOW}" stroke-width="{OUTLINE}"/>
 <use href="#{uid}" fill="{INK}" stroke="{INK}" stroke-width="{OUTLINE}"/>
 <use href="#{uid}" fill="{CREAM}"/>"""


def word_bounds(b):
    s = OUTLINE / 2
    return b[0] - s, b[1] - s, b[2] + s, b[3] + s + SHADOW_DY


def union(*bs):
    return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)


def svg_doc(body, b, title, margin=4):
    x0, y0, x1, y1 = b[0] - margin, b[1] - margin, b[2] + margin, b[3] + margin
    w, h = x1 - x0, y1 - y0
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" viewBox="{x0:.2f} {y0:.2f} {w:.2f} {h:.2f}" '
            f'stroke-linejoin="round" stroke-linecap="round">\n <title>{title}</title>{body}\n</svg>\n')


cap = 700 * scale
i_adv = font["hmtx"]["i"][0] * scale
K45 = cap * 1.62 / 205.06   # taxi scale in the one-line logo (same size as revision 1)

# 1) one-line logo: taxi, an 'i'-wide gap, then "Mintcab Games"
t_svg, tb = taxi_svg(0, -cap / 2 - 6, 45, K45, "a")
_, raw = text_path("Mintcab Games", tracking=2)
shift = tb[2] + i_adv - (raw[0] - OUTLINE / 2)
d, wb = text_path("Mintcab Games", x0=shift, tracking=2)
(OUT / "mintcab_logo.svg").write_text(svg_doc(t_svg + word_layers(d), union(tb, word_bounds(wb)), "Mintcab Games"))

# 2) stacked logo: taxi above, wordmark below (studio home)
d2, wb2 = text_path("Mintcab Games", tracking=2)
k2 = cap * 2.1 / 205.06
t2, tb2 = taxi_svg((wb2[0] + wb2[2]) / 2, 0, 45, k2, "b")
lift = (wb2[1] - OUTLINE / 2 - 34) - tb2[3]          # keep 34 units of air under the taxi's shadow
t2, tb2 = taxi_svg((wb2[0] + wb2[2]) / 2, lift, 45, k2, "b")
(OUT / "mintcab_logo_stacked.svg").write_text(svg_doc(t2 + word_layers(d2, "ws"), union(tb2, word_bounds(wb2)), "Mintcab Games"))

# 3) detailed square icon (press kit, large uses)
k3 = 1.12
t3, _ = taxi_svg(150, 141, 45, k3, "c")
(OUT / "mintcab_icon.svg").write_text(svg_doc(f'\n <rect x="0" y="0" width="300" height="300" rx="72" fill="{CREAM}"/>' + t3, (4, 4, 296, 296), "Mintcab Games"))

# 4) simplified favicon: mint body, ink outline, windshield, big 3 x 2 roof sign; fills the square
kf, swf = 1.36, 30
pf = place_for(150, 150, 45, kf)
fav = f"""
 <rect x="0" y="0" width="300" height="300" rx="66" fill="{CREAM}"/>
 <g transform="{pf}">
  <path d="{BODY}" fill="{INK}" stroke="{INK}" stroke-width="{swf / kf:.2f}" stroke-linejoin="round"/>
  <path d="{BODY}" fill="{MINT}"/>
  <path d="M12 42H88L78 80H22Z" fill="{WINDOW}"/>
  <rect x="17" y="94" width="66" height="48" rx="9" fill="{CREAM}" stroke="{INK}" stroke-width="7"/>
  <clipPath id="fav-sign"><rect x="23" y="100" width="54" height="36" rx="4"/></clipPath>
  <g clip-path="url(#fav-sign)">{checks(23, 100, 3, 2, 18)}</g>
 </g>"""
(OUT / "mintcab_favicon.svg").write_text(svg_doc(fav, (4, 4, 296, 296), "Mintcab Games"))
print("wrote", *sorted(p.name for p in OUT.glob("mintcab_*.svg")))
