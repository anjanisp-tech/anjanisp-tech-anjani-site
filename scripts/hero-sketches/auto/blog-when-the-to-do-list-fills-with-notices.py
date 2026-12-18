import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from draw import sheet, box, tick, W, H, NAVY, LINE, DIM, TEAL
KEY = 'blog-when-the-to-do-list-fills-with-notices'
# The idea: a to-do list packed with all-clear notes hides the few lines of real work;
# send the notes somewhere else and the list is short enough to read again.
body = ''
def note(x, y, ln):
    # a status note: a quiet circle already ticked
    b = f'<circle cx="{x}" cy="{y}" r="13" stroke="{DIM}" stroke-width="3"/>'
    b += tick(x - 6, y, 0.45, DIM, 3)
    if ln:
        b += f'<path d="M{x+32} {y} H{x+32+ln}" stroke="{DIM}" stroke-width="3"/>'
    return b
def work(x, y, ln, col, sw):
    # real work: an open square still waiting
    b = box(x - 13, y - 13, 26, 26, f'stroke="{col}" stroke-width="{sw}"', 4)
    b += f'<path d="M{x+32} {y} H{x+32+ln}" stroke="{col}" stroke-width="{sw}"/>'
    return b
# the full list: notes crowd out three lines of work
body += box(140, 95, 340, 440, f'stroke="{LINE}" stroke-width="5"')
lens = (215, 180, 200, 225, 165, 210, 190, 220, 175, 205)
for i, ln in enumerate(lens):
    y = 135 + i * 40
    body += work(185, y, ln, LINE, 4.5) if i in (2, 5, 8) else note(185, y, ln)
# the work goes to a short list that can be read at a glance
body += f'<path d="M505 215 H715" stroke="{TEAL}" stroke-width="6" marker-end="url(#at)"/>'
body += box(740, 105, 320, 220, f'stroke="{LINE}" stroke-width="5"')
for y, ln in ((155, 190), (215, 205), (275, 170)):
    body += work(790, y, ln, TEAL, 5.5)
# the notes go to a tray of their own, away from the list
body += f'<path d="M505 455 H715" stroke="{DIM}" stroke-width="3.5" stroke-dasharray="12 11" marker-end="url(#ad)"/>'
body += f'<path d="M740 400 V525 H1060 V400" stroke="{DIM}" stroke-width="3.5"/>'
for x, y in ((790, 492), (845, 492), (900, 492), (955, 492), (1010, 492), (845, 450), (955, 450)):
    body += note(x, y, 0)
svg = sheet(body)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'svg', KEY + '.svg'), 'w').write(svg)
