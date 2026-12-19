# Derrick Rose "50 on Halloween": our animated player rig (the Tatum build's parametrised rig) + the owner's Gemini Curry heads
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
// Derrick Rose looks (DRAFT: drawn heads until the owner sends Gemini faces)
const RSK = { skin: '#8a5536', skinD: '#5e3622', hair: false, beard: false, band: null };
LOOK.rb = Object.assign({}, RSK, { jc: '#ce1141', jc2: '#a50d34', trim: '#111111', side: '#111111', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ce1141', name: 'BULLS', num: '1', numc: '#ffffff', numo: '#111111' });
LOOK.rk = Object.assign({}, LOOK.rb, { jc: '#006bb6', jc2: '#00559a', trim: '#f58426', side: '#f58426', shoeBack: '#006bb6', name: 'KNICKS', num: '25', numc: '#ffffff', numo: '#f58426' });
LOOK.rc = Object.assign({}, LOOK.rb, { jc: '#6f263d', jc2: '#561d2f', trim: '#ffb81c', side: '#ffb81c', shoeBack: '#6f263d', name: 'CAVS', num: '1', numc: '#ffb81c', numo: '#041e42' });
LOOK.rw = Object.assign({}, RSK, { beard: true, jc: '#0c2340', jc2: '#081a30', trim: '#78be20', side: '#236192', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#0c2340', name: 'WOLVES', num: '25', numc: '#ffffff', numo: '#78be20' });
LOOK.tm1 = Object.assign({}, LOOK.rw, { skin: '#c99068', skinD: '#9a6a48', beard: false, hair: true, num: '8' });
LOOK.tm2 = Object.assign({}, LOOK.rw, { skin: '#5e3a24', skinD: '#3f2616', beard: false, num: '9' });
LOOK.jz = { skin: '#d9a77c', skinD: '#a8784f', hair: true, beard: false, band: null, jc: '#002b5c', jc2: '#001f44', trim: '#f9a01b', side: '#f9a01b', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#002b5c', name: 'JAZZ', num: '', numc: '#ffffff', numo: '#f9a01b' };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
subs = '\nwindow.SUBS = true;\n' if os.environ.get('SUBS') else ''
html = rig + subs + '\n' + looks + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'rose.html'), 'w').write(html)
print('ok', len(html))
