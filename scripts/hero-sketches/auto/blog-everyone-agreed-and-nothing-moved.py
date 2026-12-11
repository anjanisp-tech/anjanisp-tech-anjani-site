import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from draw import sheet, box, tick, W, H, NAVY, LINE, DIM, TEAL
KEY = 'blog-everyone-agreed-and-nothing-moved'
# The idea: a whole team agrees, but every agreed decision still queues at one gate
# waiting for the founder's yes; once one person is named with a written edge of
# authority, work inside that edge flows straight to done without passing the gate.
body = ''
# the team that agreed: four quiet figures, each with a tick of agreement
for (x, y) in ((210, 185), (310, 185), (210, 290), (310, 290)):
    body += f'<circle cx="{x}" cy="{y}" r="24" stroke="{DIM}" stroke-width="3.5"/>'
    body += tick(x - 14, y - 62, 0.8, LINE, 4.5)
# the agreed decision heads off, and stops at the gate
body += f'<path d="M355 238 H615" stroke="{DIM}" stroke-width="3.5" stroke-dasharray="12 11" marker-end="url(#ad)"/>'
body += box(632, 140, 40, 200, f'stroke="{LINE}" stroke-width="5" fill="{DIM}" fill-opacity="0.35"', 6)
body += f'<path d="M672 238 H760" stroke="{DIM}" stroke-width="3" stroke-dasharray="4 12"/>'
# the one yes it waits for, busy elsewhere
body += f'<path d="M672 170 C730 140, 770 130, 808 140" stroke="{DIM}" stroke-width="3.5" stroke-dasharray="10 9" marker-end="url(#ad)"/>'
body += f'<circle cx="850" cy="150" r="30"/>'
body += f'<circle cx="850" cy="150" r="56" stroke="{DIM}" stroke-width="3" stroke-dasharray="8 10"/>'
# the named person and the edge of their authority
body += box(150, 380, 930, 150, f'stroke="{TEAL}" stroke-width="5" stroke-dasharray="16 12"', 18)
body += f'<circle cx="220" cy="455" r="26" stroke="{TEAL}" stroke-width="6"/>'
body += f'<path d="M262 455 H868" stroke="{TEAL}" stroke-width="6.5" marker-end="url(#at)"/>'
# done, inside the edge, without the gate
body += box(890, 405, 150, 100, f'stroke="{LINE}" stroke-width="5"')
body += tick(940, 452, 1.1, LINE, 5)
svg = sheet(body)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'svg', KEY + '.svg'), 'w').write(svg)
