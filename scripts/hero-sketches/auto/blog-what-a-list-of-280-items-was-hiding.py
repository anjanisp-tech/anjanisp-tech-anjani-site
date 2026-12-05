import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from draw import sheet, box, tick, W, H, NAVY, LINE, DIM, TEAL
KEY = 'blog-what-a-list-of-280-items-was-hiding'
# The idea: a list with many taps pouring in and no drain only grows; what holds is a
# smaller tap and a slow, steady drain that moves old untouched lines out of view.
body = ''
# the taps: several quiet feeds all pouring into the top of the list
for x1, y1, x2 in ((210, 110, 495), (380, 95, 560), (820, 95, 640), (990, 110, 705)):
    body += f'<path d="M{x1} {y1} L{x2} 188" stroke="{DIM}" stroke-width="3.5" marker-end="url(#ad)"/>'
# the list: one tall sheet packed with lines
body += box(460, 200, 280, 320, f'stroke="{LINE}" stroke-width="5"')
lens = (200, 230, 170, 215, 190, 235, 160, 205, 225, 180)
for i, ln in enumerate(lens):
    y = 232 + i*28
    col = LINE if i < 7 else DIM
    body += f'<path d="M490 {y} H{490+ln}" stroke="{col}" stroke-width="3.5"/>'
# the drain: old untouched lines leave the list at the bottom, steadily
body += f'<path d="M745 470 H880" stroke="{TEAL}" stroke-width="6.5" marker-end="url(#at)"/>'
# where they go: a quiet tray out of the main view, kept, not thrown away
body += f'<path d="M900 420 V520 H1070 V420" stroke="{DIM}" stroke-width="3.5"/>'
for y in (460, 485, 505):
    body += f'<path d="M925 {y} H1045" stroke="{DIM}" stroke-width="3"/>'
svg = sheet(body)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'svg', KEY + '.svg'), 'w').write(svg)
