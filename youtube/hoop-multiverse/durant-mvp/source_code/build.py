# Durant "The Real MVP": our animated player rig (the Tatum build's parametrised KD rig: looks, suits, sprite heads)
# + the owner's Gemini KD heads (prep_faces.py) + shots.js.
import os, json
HERE = os.path.dirname(os.path.abspath(__file__))
TT = os.path.join(HERE, '..', '..', 'tatum-teacher', 'source_code')
src = open(os.path.join(TT, 'build.py')).read()
src = src[:src.index("shots = '\\n'.join")].replace("open(os.path.join(HERE, '_rig.html'), 'w').write(txt)", "")
ns = {'__file__': os.path.join(TT, 'build.py')}
exec(compile(src, 'tatum_build_rig', 'exec'), ns)
rig = ns['txt']
rig = rig.replace("const font = (s, w = 900, it = 'italic ') => `${it}${w} ${s}px \"DejaVu Sans\", sans-serif`;", "const font = (s, w = 900, it = '') => `${s}px \"Anton\", \"DejaVu Sans\", sans-serif`;")
rig = rig.replace("'rgba(185,150,255,0.45)'", "'rgba(255,214,150,0.35)'")  # warm stage rim light instead of cosmic violet
looks = '''
// Durant looks: Thunder 2013-14 jersey, the purple MVP-speech suit (owner's Gemini faces), crying, and kid KD (owner's kid sheet, #32)
LOOK.kdj = { spriteKey: 'KDJ', skin: '#a55f37', skinD: '#74411f', hair: false, beard: false, band: null, jc: '#007ac1', jc2: '#005a91', trim: '#ef3b24', side: '#ef3b24', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#007ac1', name: 'THUNDER', num: '35', numc: '#ffffff', numo: '#ef3b24' };
LOOK.kds = { spriteKey: 'KDS', skin: '#a55f37', skinD: '#74411f', hair: false, beard: false, band: null, name: '', num: '', numc: '#4a2c6e', numo: '#4a2c6e', jc: '#4a2c6e', jc2: '#3a2257', trim: '#4a2c6e', side: '#4a2c6e', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#1c1c24', longSleeve: true, pants: true, pantsCol: '#4a2c6e', noV: true, sock: '#1c1c24' };
LOOK.kdc = Object.assign({}, LOOK.kds, { spriteKey: 'KDC' });
LOOK.kdkid = { spriteKey: 'KDK', skin: '#a55f37', skinD: '#74411f', hair: false, beard: false, band: null, jc: '#1c2433', jc2: '#141a26', trim: '#efe6d2', side: '#efe6d2', sole: '#ffffff', shoeCol: '#1c2433', shoeBack: '#141a26', name: '', num: '32', numc: '#efe6d2', numo: '#1c2433', tee: true, teeCol: '#efe6d2', sock: '#141414' };
const kd = (x, y, s, pose, o = {}) => player(x, y, s, pose, Object.assign({ look: o.rigHead ? LOOK.kdkid : LOOK.kdj }, o));
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'dm.html'), 'w').write(html)
print('ok', len(html))
