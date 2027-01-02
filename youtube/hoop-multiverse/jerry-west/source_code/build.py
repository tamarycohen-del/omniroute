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
const celArena = (u, o = {}) => { // the Forum, 1969: dark hall, warm roof lights, packed crowd with flashbulbs, purple-and-gold courtside, plain maple floor (no 3-point line in 1969), painted purple lane
  const q = g.createLinearGradient(0, 0, 0, 1330); q.addColorStop(0, '#04050b'); q.addColorStop(0.5, '#120e1c'); q.addColorStop(1, '#241a26'); g.fillStyle = q; g.fillRect(-400, -400, W + 800, 1740);
  for (let i = 0; i < 7; i++) { glow(i * 170 + 40, 120, 190, '255,208,140', 0.34); g.fillStyle = 'rgba(255,230,180,0.9)'; g.fillRect(i * 170 + 15, 108, 50, 12); }
  g.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 190, 120); g.lineTo(i * 190 + 70, 120); g.lineTo(i * 190 + 260, 1330); g.lineTo(i * 190 - 120, 1330); g.closePath(); g.fill(); }
  const pal = ['#2b2230', '#3a2c3c', '#4a3a2e', '#553a4a', '#2c3550', '#5a4630', '#6a2f3a', '#33403a', '#e8c26a', '#8d5bd6'];
  for (let r = 0; r < 7; r++) { const y0 = 640 + r * 95, sc = 0.7 + r * 0.14, n = Math.round(W / (42 * sc)) + 2; g.fillStyle = `rgba(${14 + r * 4},${10 + r * 3},${20 + r * 4},1)`; g.fillRect(-400, y0 + 30 * sc, W + 800, 110);
    for (let k = 0; k < n; k++) { const h = hash(k * 7 + r * 31), x = k * 42 * sc + (r % 2) * 21 * sc - 10, jmp = o.jump ? Math.abs(Math.sin(T * 8 + k * 1.9 + r)) * 22 * o.jump * hash(k + r) : 0, y = y0 - jmp, c = pal[Math.floor(h * pal.length)];
      g.fillStyle = c; g.fillRect(x - 15 * sc, y + 22 * sc, 30 * sc, 50 * sc); g.beginPath(); g.arc(x, y + 8 * sc, 13 * sc, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(x - 15 * sc, y + 22 * sc, 30 * sc, 14 * sc); } }
  g.fillStyle = 'rgba(5,5,12,0.3)'; g.fillRect(-400, 600, W + 800, 700);
  for (let i = 0; i < 22; i++) { const kk = (T * (1.2 + hash(i) * 1.5) + hash(i + 9) * 9) % 1; if (kk < 0.1) glow(hash(i + 3) * W, 760 + hash(i + 5) * 520, 80, '255,255,235', (o.flash || 0.6) * (1 - kk / 0.1)); }
  g.fillStyle = PUR; g.fillRect(-400, 1296, W + 800, 78); g.fillStyle = GOLD; g.fillRect(-400, 1374, W + 800, 12); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-400, 1296, W + 800, 10);
  const fy = 1386, fq = g.createLinearGradient(0, fy, 0, H + 300); fq.addColorStop(0, '#b87a3f'); fq.addColorStop(1, '#e6b377'); g.fillStyle = fq; g.fillRect(-400, fy, W + 800, H + 600 - fy);
  g.strokeStyle = 'rgba(90,50,15,0.16)'; g.lineWidth = 3; for (let i = -6; i < 16; i++) { g.beginPath(); g.moveTo(i * 110, fy); g.lineTo(i * 150 - 240, H + 400); g.stroke(); }
  g.fillStyle = 'rgba(85,37,131,0.78)'; g.beginPath(); g.moveTo(620, fy); g.lineTo(W + 400, fy); g.lineTo(W + 400, H + 300); g.lineTo(380, H + 300); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 8; g.beginPath(); g.moveTo(620, fy); g.lineTo(380, H + 300); g.stroke(); g.beginPath(); g.ellipse(560, 1560, 190, 52, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(-400, fy, W + 800, 8); };
'''
shots = open(os.path.join(HERE, 'shots.js')).read()
html = rig + '\n' + looks + '\n' + helpers + '\n' + dh + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'jw.html'), 'w').write(html)
print('ok', len(html))
