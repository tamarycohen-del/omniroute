# Kobe 81: our animated player rig (Tatum build) + lin-sanity + Deni helper drawings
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
LOOK.lal = { spriteKey: 'LW', headK: 0.95, skin: '#b2673f', skinD: '#83492b', hair: true, beard: 'trim', band: null, jc: '#fdb927', jc2: '#e0a21e', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#552583', shoeBack: '#fdb927', name: 'LAKERS', num: '4', numc: '#552583', numo: '#ffffff' };
LOOK.sas = { spriteKey: 'LS', headK: 0.95, skin: '#ae653d', skinD: '#7f4527', hair: true, beard: 'trim', band: null, jc: '#16171a', jc2: '#0b0b0d', trim: '#c4ced4', side: '#c4ced4', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#c4ced4', name: 'SPURS', num: '1', numc: '#ffffff', numo: '#8a959c' };
LOOK.nets2 = Object.assign({}, LOOK.sas, { spriteKey: 'LW', jc: '#1a1a1a', name: 'NETS', num: '4', trim: '#ffffff' });
LOOK.six = Object.assign({}, LOOK.sas, { spriteKey: 'LW', jc: '#006bb6', jc2: '#00559a', trim: '#ed174c', side: '#ed174c', name: '76ERS', num: '4', numc: '#ffffff', numo: '#ed174c', shoeBack: '#ed174c' });
LOOK.lalS = Object.assign({}, LOOK.lal, { name: 'LAKERS' });
LOOK.lsuit = Object.assign({}, LOOK.jts, { spriteKey: 'LS', headK: 0.95, skin: '#ae653d', skinD: '#7f4527', tie: '#c4ced4' });
LOOK.kid = { spriteKey: 'LW', headK: 1.05, skin: '#b2673f', skinD: '#83492b', hair: true, beard: false, band: null, jc: '#3d4f7a', jc2: '#2c3a5c', trim: '#3d4f7a', side: '#3d4f7a', sole: '#ffffff', shoeCol: '#e8e8ec', shoeBack: '#3d4f7a', name: '', num: '', numc: '#ffffff', numo: '#3d4f7a', longSleeve: true };
LOOK.kidL = Object.assign({}, LOOK.kid, { spriteKey: 'LS' });
LOOK.lbj = { spriteKey: 'LBFACE', skin: '#865435', skinD: '#5b3924', hair: false, beard: true, band: '#ffffff', jc: '#fdb927', jc2: '#e0a21e', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#552583', shoeBack: '#fdb927', name: 'LAKERS', num: '6', numc: '#552583', numo: '#ffffff' };
LOOK.cur = { spriteKey: 'CURRY', skin: '#c68258', skinD: '#86583b', hair: true, beard: false, band: null, jc: '#1d428a', jc2: '#132f63', trim: '#ffc72c', side: '#ffc72c', sole: '#ffffff', shoeCol: '#1d428a', shoeBack: '#ffc72c', name: 'WARRIORS', num: '30', numc: '#ffc72c', numo: '#1d428a' };
LOOK.gsw = { skin: '#8d5a3a', skinD: '#633e27', hair: false, beard: false, band: null, jc: '#1d428a', jc2: '#132f63', trim: '#ffc72c', side: '#ffc72c', sole: '#ffffff', shoeCol: '#1d428a', shoeBack: '#ffc72c', name: 'WARRIORS', num: '', numc: '#ffc72c', numo: '#1d428a' };
LOOK.kb = Object.assign({}, LOOK.lal, { spriteKey: 'KB', num: '8', headK: 0.95 });
LOOK.spg = Object.assign({}, LOOK.sas, { spriteKey: null, num: '' });
LOOK.tor = Object.assign({}, LOOK.spg, { skin: '#8d5a3a', skinD: '#633e27', jc: '#ce1141', jc2: '#a00d33', trim: '#111111', side: '#111111', name: 'RAPTORS', numc: '#ffffff', numo: '#111111', shoeCol: '#111111', shoeBack: '#ce1141' });
LOOK.coach = Object.assign({}, LOOK.jts, { spriteKey: null, hair: false, beard: false, skin: '#e0b89a', skinD: '#b88f72', tie: '#552583' });
LOOK.lo = Object.assign({}, LOOK.lal, { spriteKey: 'LO', num: '7', headK: 0.95 });
LOOK.sp = Object.assign({}, LOOK.lal, { spriteKey: 'SP', num: '1', headK: 0.95 });
LOOK.cb = Object.assign({}, LOOK.tor, { spriteKey: 'CB', num: '4', headK: 0.95 });
LOOK.coach.spriteKey = 'PJ';
LOOK.mjb = Object.assign({}, LOOK.tor, { spriteKey: 'MJ', name: 'BULLS', num: '23', headK: 0.95 });
LOOK.lbc = Object.assign({}, LOOK.lbj, { jc: '#860038', jc2: '#6a002c', trim: '#fdbb30', side: '#fdbb30', name: 'CAVS', num: '23', numc: '#fdbb30', numo: '#041e42', shoeCol: '#860038', shoeBack: '#fdbb30', headK: 0.95 });
const PUR = '#552583', GOLD = '#fdb927';
const celArena = (u, o = {}) => { arena(u, o); g.fillStyle = PUR; g.fillRect(-400, 1320, W + 800, 70); g.fillStyle = GOLD; g.fillRect(-400, 1384, W + 800, 10); };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + helpers + '\n' + dh + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'k81.html'), 'w').write(html)
print('ok', len(html))
