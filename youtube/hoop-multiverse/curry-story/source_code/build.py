# Steph Curry "Too Small. Glass Ankles.": our animated player rig (the Tatum build's parametrised rig) + the owner's Gemini Curry heads
# (prep_faces.py: g_ Warriors today, k_ teen; c18_ the 2018 faces from curry-cantmiss) + shots.js.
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
// Curry looks (owner's Gemini faces): Warriors home #30 today, 2018 face, teen at Charlotte Christian (Knights #20), Davidson #30, draft suit
const CSK = { skin: '#c27e52', skinD: '#8f5634', hair: false, beard: false, band: null };
LOOK.cg = Object.assign({}, CSK, { spriteKey: 'CG', jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#1d428a', side: '#fdb927', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#1d428a', name: 'WARRIORS', num: '30', numc: '#1d428a', numo: '#fdb927' });
LOOK.cg18 = Object.assign({}, LOOK.cg, { spriteKey: 'C18' });
LOOK.cgold = Object.assign({}, LOOK.cg18, { jc: '#1d428a', jc2: '#14306a', trim: '#fdb927', side: '#fdb927', numc: '#fdb927', numo: '#14306a' });
LOOK.ck = Object.assign({}, CSK, { spriteKey: 'CK', jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#1c2a5a', side: '#9b1c2c', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#1c2a5a', name: 'KNIGHTS', num: '20', numc: '#1c2a5a', numo: '#9b1c2c', limbK: 0.8, wide: 1.12 });
LOOK.cd = Object.assign({}, LOOK.ck, { jc: '#c8102e', jc2: '#9a0c23', trim: '#ffffff', side: '#111111', name: 'DAVIDSON', num: '30', numc: '#ffffff', numo: '#111111', wide: 1, shoeBack: '#c8102e' });
LOOK.csuit = { spriteKey: 'CK', skin: '#c27e52', skinD: '#8f5634', hair: false, beard: false, band: null, name: '', num: '', numc: '#20252e', numo: '#20252e', jc: '#20252e', jc2: '#161a21', trim: '#20252e', side: '#20252e', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#1d428a', longSleeve: true, pants: true, pantsCol: '#20252e', noV: true, sock: '#1c1c24', limbK: 0.85 };
LOOK.big1 = { skin: '#d9a77c', skinD: '#a8784f', hair: true, beard: false, band: null, jc: '#2b3a67', jc2: '#1f2a4d', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#cfd3da', name: 'EAGLES', num: '44', numc: '#ffffff', numo: '#1f2a4d' };
LOOK.big2 = Object.assign({}, LOOK.big1, { skin: '#7a4a2c', skinD: '#55321d', jc: '#2e6b4a', jc2: '#225238', name: 'TIGERS', num: '33', numo: '#225238' });
LOOK.kidA = Object.assign({}, LOOK.big1, { jc: '#f2b134', jc2: '#c98c1c', name: '', num: '30', numc: '#1a1a1a', numo: '#c98c1c', limbK: 0.85 });
LOOK.kidB = Object.assign({}, LOOK.big2, { jc: '#1d428a', jc2: '#14306a', name: '', num: '30', numc: '#fdb927', numo: '#14306a', limbK: 0.85 });
LOOK.kidC = Object.assign({}, LOOK.big1, { skin: '#a86a43', skinD: '#7a4a2c', jc: '#c8102e', jc2: '#9a0c23', name: '', num: '30', numc: '#ffffff', numo: '#9a0c23', limbK: 0.85 });
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
subs = '\nwindow.SUBS = true;\n' if os.environ.get('SUBS') else ''
html = rig + subs + '\n' + looks + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'cs.html'), 'w').write(html)
print('ok', len(html))
