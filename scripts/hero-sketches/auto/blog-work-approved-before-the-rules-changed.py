import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from draw import sheet, box, tick, W, H, NAVY, LINE, DIM, TEAL
KEY = 'blog-work-approved-before-the-rules-changed'
# The idea: work approved once under an old, lower bar keeps moving toward release;
# a second check at the moment it goes out, under today's higher bar, holds the piece
# the old approval would have let through.
body = ''
# the line work travels along, from making to release
body += f'<path d="M140 470 H1060" marker-end="url(#a)"/>'
# the first check, where work is made: a frame with a low, old bar (dim, dashed)
body += f'<path d="M190 470 V170 M290 470 V170 M182 170 H298"/>'
body += f'<path d="M170 390 H310" stroke="{DIM}" stroke-width="3.5" stroke-dasharray="12 10"/>'
# approved pieces waiting in the queue, each carrying its old tick
for x in (340, 445):
    body += box(x, 330, 78, 128, f'stroke="{LINE}"')
    body += tick(x + 22, 380, 1.0, DIM, 3.5)
# the second check, at the moment of release: a frame with a higher, current bar (teal)
body += f'<path d="M760 470 V140 M880 470 V140 M752 140 H888"/>'
body += f'<path d="M740 390 H900" stroke="{DIM}" stroke-width="3" stroke-dasharray="12 10"/>'
body += f'<path d="M732 255 H908" stroke="{TEAL}" stroke-width="7"/>'
body += f'<path d="M820 392 V268" stroke="{TEAL}" stroke-width="5" marker-end="url(#at)"/>'
# the piece held at the gate: approved before, stopped now
body += box(590, 330, 78, 128, f'stroke="{TEAL}" stroke-width="6"')
body += tick(612, 380, 1.0, DIM, 3.5)
body += f'<path d="M682 394 H728" stroke="{TEAL}" stroke-width="6" stroke-dasharray="4 10"/>'
# work that clears today's bar goes on out
body += box(940, 360, 64, 98, f'stroke="{DIM}" stroke-width="3.5"')
body += tick(958, 400, 0.85, TEAL, 4.5)
svg = sheet(body)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'svg', KEY + '.svg'), 'w').write(svg)
