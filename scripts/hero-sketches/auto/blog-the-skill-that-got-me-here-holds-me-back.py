import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from draw import sheet, box, tick, W, H, NAVY, LINE, DIM, TEAL
KEY = 'blog-the-skill-that-got-me-here-holds-me-back'
# The idea: a business where every part routes through one head stalls at that
# head; the shift is to a system where the parts hand work to each other in a
# loop that keeps moving with the centre left empty.
R = 160
ANG = [-90 + i*60 for i in range(6)]
def pt(cx, cy, a, r=R):
    return cx + r*math.cos(math.radians(a)), cy + r*math.sin(math.radians(a))
body = ''
# before: every part wired into one central node (the operator)
cx, cy = 330, 315
for a in ANG:
    x, y = pt(cx, cy, a)
    body += box(x-28, y-22, 56, 44, f'stroke="{LINE}"', 8)
    x1, y1 = pt(cx, cy, a, R-34)
    x2, y2 = pt(cx, cy, a, 58)
    body += f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="{DIM}" stroke-width="3.5" marker-end="url(#ad)"/>'
body += f'<circle cx="{cx}" cy="{cy}" r="40" stroke="{LINE}" stroke-width="5"/>'
body += f'<circle cx="{cx}" cy="{cy}" r="16" fill="{LINE}" stroke="none"/>'
# the shift
body += f'<path d="M530 315 H660" stroke="{DIM}" stroke-width="3.5" marker-end="url(#ad)"/>'
# after: the same parts hand work round a loop; the centre is empty
cx, cy = 870, 315
for i, a in enumerate(ANG):
    x, y = pt(cx, cy, a)
    body += box(x-28, y-22, 56, 44, f'stroke="{LINE}"', 8)
    s, e = a + 15, a + 60 - 16
    xs, ys = pt(cx, cy, s); xe, ye = pt(cx, cy, e)
    body += f'<path d="M{xs:.1f} {ys:.1f} A{R} {R} 0 0 1 {xe:.1f} {ye:.1f}" stroke="{TEAL}" stroke-width="5.5"/>'
    # small hand-drawn arrow head along the loop direction
    t = math.radians(e + 90)
    ux, uy = math.cos(t), math.sin(t)
    nx, ny = -uy, ux
    tx, ty = xe + ux*10, ye + uy*10
    bx, by = xe - ux*8, ye - uy*8
    body += f'<path d="M{tx:.1f} {ty:.1f} L{bx + nx*9:.1f} {by + ny*9:.1f} L{bx - nx*9:.1f} {by - ny*9:.1f} Z" fill="{TEAL}" stroke="{TEAL}" stroke-width="2"/>'
body += f'<circle cx="{cx}" cy="{cy}" r="40" stroke="{DIM}" stroke-width="3" stroke-dasharray="8 9"/>'
svg = sheet(body)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'svg', KEY + '.svg'), 'w').write(svg)
