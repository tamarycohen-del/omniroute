# Lonnie Walker IV "Candle stay lit": our animated player rig (Tatum build) + lin-sanity + Deni helper drawings
# + HD heads (prep_faces.py) + shots.js -> jb.html. Canvas 1440x2560 with 1080x1920 design coordinates.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
TT = os.path.join(HERE, '..', '..', 'tatum-teacher', 'source_code'); LIN = os.path.join(HERE, '..', '..', 'lin-sanity', 'source_code'); DENI = os.path.join(HERE, '..', '..', 'deni-avdija', 'source_code')
src = open(os.path.join(TT, 'build.py')).read()
src = src[:src.index("shots = '\\n'.join")].replace("open(os.path.join(HERE, '_rig.html'), 'w').write(txt)", "")
ns = {'__file__': os.path.join(TT, 'build.py')}
exec(compile(src, 'tatum_build_rig', 'exec'), ns)
rig = ns['txt'].replace('<canvas id="c" width="1080" height="1920">', '<canvas id="c" width="1440" height="2560">')
assert 'width="1440"' in rig
rig = rig.replace("const font = (s, w = 900, it = 'italic ') => `${it}${w} ${s}px \"DejaVu Sans\", sans-serif`;", "const font = (s, w = 900, it = '') => `${s}px \"Anton\", \"DejaVu Sans\", sans-serif`;")
rig = rig.replace("'rgba(185,150,255,0.45)'", "'rgba(255,214,150,0.35)'")
linjs = open(os.path.join(LIN, 'shots.js')).read(); helpers = linjs[:linjs.index('const S = [')]
dj = open(os.path.join(DENI, 'shots.js')).read(); dh = dj[:dj.index('const MONT')]
dh = dh.replace('LOOK.dpor', 'LOOK.jb').replace('porArena(u', 'celArena(u').replace('porArena(v', 'celArena(v').replace('porArena(w', 'celArena(w')
looks = '''
LOOK.jb = Object.assign({}, LOOK.jts);
const PUR = '#552583', GOLD = '#fdb927', CEL = '#007a33';
LOOK.jw = { spriteKey: 'JW', headK: 0.95, skin: '#f9be96', skinD: '#d79a74', hair: true, beard: false, band: null, jc: '#fdb927', jc2: '#e0a21e', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#552583', name: 'LAKERS', num: '44', numc: '#ffffff', numo: '#552583' };
LOOK.cel = { spriteKey: 'BR', headK: 0.95, skin: '#a36749', skinD: '#7d4c35', hair: true, beard: 'trim', band: null, jc: '#ffffff', jc2: '#e6e6e6', trim: '#007a33', side: '#007a33', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#007a33', name: 'CELTICS', num: '6', numc: '#007a33', numo: '#ffffff' };
LOOK.celH = Object.assign({}, LOOK.cel, { spriteKey: 'JH', skin: '#f6bd95', skinD: '#d49c75', beard: false, num: '17' });
const celArena = (u, o = {}) => { arena(u, o); g.fillStyle = PUR; g.fillRect(-400, 1320, W + 800, 70); g.fillStyle = GOLD; g.fillRect(-400, 1384, W + 800, 10); };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + helpers + '\n' + dh + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'jw.html'), 'w').write(html)
print('ok', len(html))
