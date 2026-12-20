# Jaylen Brown "Every time, he answered": our animated player rig (Tatum build) + lin-sanity + Deni helper drawings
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
LOOK.jb = { spriteKey: 'JB', headK: 0.95, skin: '#a15f3c', skinD: '#7a4427', hair: true, beard: 'trim', band: null, jc: '#007a33', jc2: '#005a26', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#007a33', name: 'CELTICS', num: '7', numc: '#ffffff', numo: '#003d1a', sock: '#ffffff', limbK: 1.04 };
LOOK.jbs = Object.assign({}, LOOK.jts, { spriteKey: 'JB', headK: 0.95, skin: '#a15f3c', skinD: '#7a4427', tie: '#007a33' });
LOOK.mavs = { spriteKey: 'LK', headK: 0.95, skin: '#f9b798', skinD: '#d18f72', hair: true, beard: 'trim', band: null, jc: '#ffffff', jc2: '#e4e9ee', trim: '#00285e', side: '#00285e', sole: '#ffffff', shoeCol: '#1f5fbf', shoeBack: '#ffffff', name: 'DALLAS', num: '77', numc: '#1f5fbf', numo: '#00285e' };
LOOK.gsw = { skin: '#8d5a3a', skinD: '#633e27', hair: false, beard: false, band: null, jc: '#1d428a', jc2: '#132f63', trim: '#ffc72c', side: '#ffc72c', sole: '#ffffff', shoeCol: '#1d428a', shoeBack: '#ffc72c', name: 'WARRIORS', num: '', numc: '#ffc72c', numo: '#1d428a' };
LOOK.nets = { skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, jc: '#1a1a1a', jc2: '#0d0d0d', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ffffff', name: 'NETS', num: '', numc: '#ffffff', numo: '#111111' };
LOOK.jazz = { skin: '#d9a77c', skinD: '#a8784f', hair: true, beard: false, band: null, jc: '#0c2340', jc2: '#081a30', trim: '#00a3e0', side: '#00a3e0', sole: '#ffffff', shoeCol: '#0c2340', shoeBack: '#00a3e0', name: 'JAZZ', num: '', numc: '#ffffff', numo: '#00a3e0' };
const CEL = '#007a33', CELD = '#004d20';
const celArena = (u, o = {}) => { arena(u, o); g.fillStyle = CELD; g.fillRect(-400, 1320, W + 800, 70); g.fillStyle = CEL; g.fillRect(-400, 1384, W + 800, 10); };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + helpers + '\n' + dh + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'jb.html'), 'w').write(html)
print('ok', len(html))
