# Deni Avdija "Nothing special": our animated player rig (Tatum build) + lin-sanity helper drawings + the owner's Gemini heads
# (prep_faces.py, HD) + shots.js. Canvas is 1440x2560 (HD) with the same 1080x1920 design coordinates.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
TT = os.path.join(HERE, '..', '..', 'tatum-teacher', 'source_code'); LIN = os.path.join(HERE, '..', '..', 'lin-sanity', 'source_code')
src = open(os.path.join(TT, 'build.py')).read()
src = src[:src.index("shots = '\\n'.join")].replace("open(os.path.join(HERE, '_rig.html'), 'w').write(txt)", "")
ns = {'__file__': os.path.join(TT, 'build.py')}
exec(compile(src, 'tatum_build_rig', 'exec'), ns)
rig = ns['txt'].replace('<canvas id="c" width="1080" height="1920">', '<canvas id="c" width="1440" height="2560">')
assert 'width="1440"' in rig
rig = rig.replace("const font = (s, w = 900, it = 'italic ') => `${it}${w} ${s}px \"DejaVu Sans\", sans-serif`;", "const font = (s, w = 900, it = '') => `${s}px \"Anton\", \"DejaVu Sans\", sans-serif`;")
rig = rig.replace("'rgba(185,150,255,0.45)'", "'rgba(255,214,150,0.35)'")
linjs = open(os.path.join(LIN, 'shots.js')).read(); helpers = linjs[:linjs.index('const S = [')]
looks = '''
LOOK.dwiz = { spriteKey: 'DENIW', headK: 0.92, skin: '#f4af7a', skinD: '#c98652', hair: false, beard: false, band: null, jc: '#002b5c', jc2: '#001d40', trim: '#e31837', side: '#e31837', sole: '#ffffff', shoeCol: '#e31837', shoeBack: '#002b5c', name: 'WASHINGTON', num: '9', numc: '#ffffff', numo: '#e31837' };
LOOK.dpor = { spriteKey: 'DENIP', headK: 0.92, skin: '#f7b388', skinD: '#cf8a62', hair: false, beard: false, band: null, jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#e03a3e', side: '#e03a3e', sole: '#ffffff', shoeCol: '#e03a3e', shoeBack: '#111111', name: 'BLAZERS', num: '8', numc: '#e03a3e', numo: '#111111' };
LOOK.lbj = { spriteKey: 'LBJ', headK: 0.95, skin: '#985d40', skinD: '#6f412b', hair: false, beard: false, band: null, jc: '#fdb927', jc2: '#d9991a', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#552583', shoeBack: '#fdb927', name: 'LAKERS', num: '23', numc: '#552583', numo: '#ffffff' };
LOOK.nets = { skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, jc: '#1a1a1a', jc2: '#0d0d0d', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ffffff', name: 'NETS', num: '', numc: '#ffffff', numo: '#111111' };
LOOK.jazz = { skin: '#d9a77c', skinD: '#a8784f', hair: true, beard: false, band: null, jc: '#0c2340', jc2: '#081a30', trim: '#00a3e0', side: '#00a3e0', sole: '#ffffff', shoeCol: '#0c2340', shoeBack: '#00a3e0', name: 'JAZZ', num: '', numc: '#ffffff', numo: '#00a3e0' };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + helpers + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'deni.html'), 'w').write(html)
print('ok', len(html))
