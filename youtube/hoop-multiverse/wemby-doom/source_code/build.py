# Wemby Doomsday: same animated rig as Kobe 81 (tatum rig + lin-sanity + deni helpers + the Kobe 81 fluid-motion layer),
# reused straight from kobe-81/build.py and kobe-81/shots.js (helpers only), + our LOOKs and shots.js -> wd.html
import os
HERE = os.path.dirname(os.path.abspath(__file__)); K81 = os.path.join(HERE, '..', '..', 'kobe-81', 'source_code')
kshots = open(os.path.join(K81, 'shots.js')).read(); helpers = kshots[:kshots.index('const S = [')]
SHOTS = helpers + '\n' + open(os.path.join(HERE, 'shots.js')).read()
src = open(os.path.join(K81, 'build.py')).read()
src = src.replace("shots = open(os.path.join(HERE, 'shots.js')).read()", "shots = SHOTS").replace("open(os.path.join(HERE, 'k81.html'), 'w').write(html)", "OUT['html'] = html")
ns = {'__file__': os.path.join(K81, 'build.py'), 'SHOTS': SHOTS, 'OUT': {}}
exec(compile(src, 'k81_build', 'exec'), ns)
html = ns['OUT']['html'].replace('const st1 = (', 'const st1_base = (', 1).replace('const stamp = (', 'const stamp_base = (', 1).replace('const board = (', 'const board_base = (', 1)   # the rig's st1/stamp, wrapped in shots.js (neon text colour for Trial Reels)
open(os.path.join(HERE, 'wd.html'), 'w').write(html); print('ok wd.html')
