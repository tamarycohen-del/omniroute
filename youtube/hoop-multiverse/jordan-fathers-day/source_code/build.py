# Jordan "Father's Day 1996": West rig build (jerry-west/source_code/build.py) with Bulls colours + shots.js -> mj.html
import os
HERE = os.path.dirname(os.path.abspath(__file__)); WD = os.path.join(HERE, '..', '..', 'jerry-west', 'source_code')
src = open(os.path.join(WD, 'build.py')).read(); src = src[:src.index("shots = open(")]
ns = {'__file__': os.path.join(WD, 'build.py')}; exec(compile(src, 'west_build', 'exec'), ns)
looks = ns['looks'].replace("const PUR = '#552583', GOLD = '#fdb927'", "const PUR = '#b80f34', GOLD = '#f4f4f4'").replace('rgba(85,37,131,0.78)', 'rgba(190,16,52,0.80)').replace("'#e8c26a', '#8d5bd6'", "'#d23a4a', '#e9e9ee'").replace("'#2c3550'", "'#5a1a26'").replace('#120e1c', '#160c10').replace('#241a26', '#2a1218')
looks += '''
LOOK.mj = { spriteKey: 'MJ', headK: 0.95, skin: '#a5653f', skinD: '#7b472b', hair: false, beard: false, band: null, jc: '#ce1141', jc2: '#96092c', trim: '#111111', side: '#111111', sole: '#111111', shoeCol: '#1b1b1f', shoeBack: '#0c0c0e', name: 'BULLS', num: '23', numc: '#ffffff', numo: '#111111', noRim: true };
LOOK.mj45 = Object.assign({}, LOOK.mj, { num: '45' });
'''
html = ns['rig'].replace("const cv = document.getElementById('c'), g = cv.getContext('2d'), W", "let g; const cv = document.getElementById('c'), W").replace("H = 1920;", "H = 1920; g = cv.getContext('2d');", 1) + '\n' + looks + '\n' + ns['helpers'] + '\n' + ns['dh'] + '\n' + open(os.path.join(HERE, 'shots.js')).read() + '\n</script></body></html>\n'
html = html.replace('rgba(140,110,255,0.25)', 'rgba(0,0,0,0.22)').replace('rgba(120,90,255,0.32)', 'rgba(0,0,0,0.25)').replace('rgba(160,120,255,0.25)', 'rgba(0,0,0,0.15)')  # no purple tint
open(os.path.join(HERE, 'mj.html'), 'w').write(html); print('ok', len(html))
