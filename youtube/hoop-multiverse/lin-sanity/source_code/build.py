# Jeremy Lin "Linsanity": our animated player rig (the Tatum build's parametrised rig) + the owner's Gemini Lin heads
# (prep_faces.py: l_neu / l_hap / l_sad from assets/ref/lin_knicks_sheet.png) + shots.js.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
TT = os.path.join(HERE, '..', '..', 'tatum-teacher', 'source_code')
src = open(os.path.join(TT, 'build.py')).read()
src = src[:src.index("shots = '\\n'.join")].replace("open(os.path.join(HERE, '_rig.html'), 'w').write(txt)", "")
ns = {'__file__': os.path.join(TT, 'build.py')}
exec(compile(src, 'tatum_build_rig', 'exec'), ns)
rig = ns['txt']
rig = rig.replace("const font = (s, w = 900, it = 'italic ') => `${it}${w} ${s}px \"DejaVu Sans\", sans-serif`;", "const font = (s, w = 900, it = '') => `${s}px \"Anton\", \"DejaVu Sans\", sans-serif`;")
rig = rig.replace("'rgba(185,150,255,0.45)'", "'rgba(255,214,150,0.35)'")
looks = '''
// Jeremy Lin looks: the owner's Gemini Lin faces (prep_faces.py: l_neu / l_hap / l_sad) on every Lin look; brother + others keep drawn heads
LOOK.lk = { spriteKey: 'LIN', headK: 0.92, skin: '#edae7b', skinD: '#c48a5c', hair: false, beard: false, band: null, jc: '#006bb6', jc2: '#00559a', trim: '#f58426', side: '#f58426', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#006bb6', name: 'KNICKS', num: '17', numc: '#ffffff', numo: '#f58426' };
LOOK.lw = Object.assign({}, LOOK.lk, { jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#006bb6', side: '#f58426', name: 'NEW YORK', numc: '#006bb6', numo: '#f58426' });
LOOK.lcas = Object.assign({}, LOOK.lk, { jc: '#5b6475', jc2: '#4a5262', trim: '#5b6475', side: '#5b6475', name: '', num: '', numc: '#5b6475', numo: '#5b6475', shoeCol: '#e8e8e8', shoeBack: '#9aa0aa' });
LOOK.bro = Object.assign({}, LOOK.lk, { spriteKey: 'JOSH', headK: 0.92, skin: '#dfb28d', skinD: '#b88c63', jc: '#2c3e63', jc2: '#22314f', trim: '#2c3e63', side: '#2c3e63', name: '', num: '', numc: '#2c3e63', numo: '#2c3e63', longSleeve: true, noV: true, pants: true, pantsCol: '#34507a', sock: '#34507a', shoeCol: '#8a8f99', shoeBack: '#6d727c', limbK: 0.9 });  // brother Josh (owner's face)
LOOK.lal = { spriteKey: 'KOBE', skin: '#af6e4e', skinD: '#85513a', hair: false, beard: false, band: null, jc: '#fdb927', jc2: '#d9991a', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#552583', shoeBack: '#fdb927', name: 'LAKERS', num: '24', numc: '#552583', numo: '#ffffff' };
LOOK.tor = { spriteKey: 'CALD', skin: '#f1ae7a', skinD: '#c48a5c', hair: false, beard: false, band: null, jc: '#ce1141', jc2: '#a50d34', trim: '#111111', side: '#111111', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#ce1141', name: 'RAPTORS', num: '8', numc: '#ffffff', numo: '#111111' };
LOOK.coach = { spriteKey: 'DANT', skin: '#edb68f', skinD: '#c49270', hair: false, beard: false, band: null, name: '', num: '', numc: '#20252e', numo: '#20252e', jc: '#20252e', jc2: '#161a21', trim: '#20252e', side: '#20252e', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#1c2a4a', longSleeve: true, pants: true, pantsCol: '#20252e', noV: true, sock: '#1c1c24' };
LOOK.nets = { skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, jc: '#1a1a1a', jc2: '#0d0d0d', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ffffff', name: 'NETS', num: '', numc: '#ffffff', numo: '#111111' };
LOOK.jazz = { skin: '#d9a77c', skinD: '#a8784f', hair: true, beard: false, band: null, jc: '#0c2340', jc2: '#081a30', trim: '#00a3e0', side: '#00a3e0', sole: '#ffffff', shoeCol: '#0c2340', shoeBack: '#00a3e0', name: 'JAZZ', num: '', numc: '#ffffff', numo: '#00a3e0' };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
subs = '\nwindow.SUBS = true;\n' if os.environ.get('SUBS') else ''
html = rig + subs + '\n' + looks + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'lin.html'), 'w').write(html)
print('ok', len(html))
