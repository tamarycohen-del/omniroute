# builds lbmj.html from the QA'd KD rig (kdg2.html) with parametrised looks (Jordan / LeBron) + new shots.
import re, os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', '..', '..', 'you-experiment', 'kd-galactus', 'source_code', 'kdg2.html')
L = open(SRC).read().split('\n')
head = L[:136]                      # html + helpers + KD rig + ghost()
measure = [l for l in L if l.startswith('const measure')][0]
cap_start = [i for i, l in enumerate(L) if l.startswith('const caption')][0]
rf_end = [i for i, l in enumerate(L) if l.startswith('window.renderThumb')][0]
tail = L[cap_start:rf_end]

# ---- parametrise the rig ----
out = []
in_kd = False
for ln in head:
    if ln.startswith('const kd = '):
        in_kd = True
        ln = ln.replace('const kd = (x, y, s, pose, o = {}) => {', 'const player = (x, y, s, pose, o = {}) => { const LK = o.look || LOOK.jordan;')
    if in_kd:
        ln = ln.replace('C.skin', 'LK.skin').replace("'#4d2c19'", 'LK.skinD').replace('C.blue2', 'LK.jc2').replace('C.blue', 'LK.jc').replace('C.gold', 'LK.trim').replace("'#1d428a'", 'LK.sole')
    out.append(ln)
    if in_kd and ln.startswith('const ghost'):
        in_kd = False
txt = '\n'.join(out)
# crest block -> wordmark + number sized to fit the shirt
a = txt.index('  // crest'); b = txt.index("g.strokeText('35', 6, 8); g.fillText('35', 6, 8); g.restore();") + len("g.strokeText('35', 6, 8); g.fillText('35', 6, 8); g.restore();")
chest = '''  { g.save(); if (o.flip) g.scale(-1, 1); g.textAlign = 'center'; g.lineJoin = 'round'; const fit = (t, size, maxW) => { let fs = size; g.font = font(fs, 900, ''); while (g.measureText(t).width > maxW && fs > 8) { fs -= 1; g.font = font(fs, 900, ''); } return fs; };
    g.fillStyle = LK.numc; g.strokeStyle = LK.numo; g.lineWidth = 4;
    if (LK.logo) { g.lineWidth = 5; fit(LK.logo, 54, 44); g.strokeText(LK.logo, -2, -158); g.fillText(LK.logo, -2, -158); g.strokeStyle = LK.numo; g.lineWidth = 3; g.beginPath(); g.moveTo(-18, -128); g.quadraticCurveTo(0, -122, 20, -132); g.stroke(); }
    else { fit(LK.name, 22, 76); g.strokeText(LK.name, 0, -178); g.fillText(LK.name, 0, -178); }
    g.lineWidth = 7; fit(LK.num, 58, 70); g.strokeText(LK.num, 0, LK.logo ? -86 : -112); g.fillText(LK.num, 0, LK.logo ? -86 : -112); g.restore(); }'''
txt = txt[:a] + chest + txt[b:]
assert "bone(ex, ey, hx, hy, 32, sk); bulge(ex, ey, hx, hy, 0.28, 19, sk);" in txt
txt = txt.replace("bone(ex, ey, hx, hy, 32, sk); bulge(ex, ey, hx, hy, 0.28, 19, sk);", "bone(ex, ey, hx, hy, 32, sk); bulge(ex, ey, hx, hy, 0.28, 19, sk); if (LK.sleeve) bone(ex, ey, lerp(ex, hx, 0.78), lerp(ey, hy, 0.78), 37, LK.sleeve);")
txt = txt.replace("g.scale(s * (o.flip ? -1 : 1), s);", "g.scale(s * (o.flip ? -1 : 1) * (LK.wide || 1), s);", 1)
# hair / beard / headband gating
txt = txt.replace("  g.fillStyle = '#0d0805'; g.beginPath(); g.moveTo(-42, -8); g.quadraticCurveTo(-50, -64, 4, -66);", "  if (LK.hair) { g.fillStyle = '#0d0805'; g.beginPath(); g.moveTo(-42, -8); g.quadraticCurveTo(-50, -64, 4, -66);")
txt = txt.replace("g.quadraticCurveTo(-26, -36, -34, -4); g.closePath(); g.fill();\n", "g.quadraticCurveTo(-26, -36, -34, -4); g.closePath(); g.fill(); }\n  if (LK.band) { g.fillStyle = LK.band; g.beginPath(); g.moveTo(-44, -30); g.quadraticCurveTo(4, -54, 49, -34); g.lineTo(49, -22); g.quadraticCurveTo(4, -42, -44, -17); g.closePath(); g.fill(); }\n  if (!LK.hair) { g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.ellipse(14, -50, 20, 7, -0.2, 0, 7); g.fill(); }\n", 1)
txt = txt.replace("  g.fillStyle = '#120a06'; g.beginPath(); g.moveTo(-34, 8);", "  if (LK.beard) { g.fillStyle = '#120a06'; g.beginPath(); g.moveTo(-34, 8);")
txt = txt.replace("g.quadraticCurveTo(-18, 34, -26, 8); g.closePath(); g.fill();\n  g.beginPath(); g.moveTo(4, 26); g.quadraticCurveTo(24, 18, 42, 26); g.lineTo(42, 31); g.quadraticCurveTo(24, 24, 4, 31); g.closePath(); g.fill();", "g.quadraticCurveTo(-18, 34, -26, 8); g.closePath(); g.fill();\n  g.beginPath(); g.moveTo(4, 26); g.quadraticCurveTo(24, 18, 42, 26); g.lineTo(42, 31); g.quadraticCurveTo(24, 24, 4, 31); g.closePath(); g.fill(); }")
txt = txt.replace("g.strokeStyle = '#e9eef7'", "g.strokeStyle = (LK.side || '#e9eef7')")
txt = txt.replace('const court = (x, y, w, o = {}) => { g.save(); g.translate(x, y); const h = w * 0.2;', 'const court = (x, y, w, o = {}) => { g.save(); g.translate(x, y); const h = o.h || w * 0.2;')
assert 'o.h || w * 0.2' in txt
leg_old = "bone(hx, 0, kx, ky, 54, sk); bone(kx, ky, fx, fy - 10, 38, sk); bulge(kx, ky, fx, fy, 0.3, 24, sk);"
assert leg_old in txt, 'leg pattern'
txt = txt.replace(leg_old, leg_old + " if (LK.kneeSleeve) { bone(lerp(hx, kx, 0.66), lerp(0, ky, 0.66), kx, ky, 58, LK.kneeSleeve); bone(kx, ky, lerp(kx, fx, 0.40), lerp(ky, fy - 10, 0.40), 42, LK.kneeSleeve); }")
arm_old = "if (LK.sleeve) bone(ex, ey, lerp(ex, hx, 0.78), lerp(ey, hy, 0.78), 37, LK.sleeve);"
assert arm_old in txt, 'arm pattern'
txt = txt.replace(arm_old, arm_old + " if (LK.tattoo) { g.save(); g.strokeStyle = 'rgba(25,12,8,0.6)'; g.lineWidth = 5; const cx0 = lerp(ex, hx, 0.42), cy0 = lerp(ey, hy, 0.42); g.beginPath(); g.moveTo(cx0 - 9, cy0); g.lineTo(cx0 + 9, cy0); g.moveTo(cx0, cy0 - 12); g.lineTo(cx0, cy0 + 12); g.stroke(); g.fillStyle = 'rgba(25,12,8,0.38)'; g.beginPath(); g.ellipse(lerp(sx, ex, 0.55), lerp(sy, ey, 0.55), 13, 22, Math.atan2(ey - sy, ex - sx), 0, 7); g.fill(); g.restore(); }")
shoe_old = "g.fillStyle = back ? '#c9ccd3' : '#ffffff';"
assert shoe_old in txt, 'shoe pattern'
txt = txt.replace(shoe_old, "g.fillStyle = LK.shoeCol ? (back ? '#0e0e11' : LK.shoeCol) : (back ? '#c9ccd3' : '#ffffff');")
stache_old = "g.fillStyle = '#7b3f2c'; g.beginPath(); g.ellipse(26, 38, 13, 4, 0, 0, 7); g.fill();"
assert stache_old in txt, 'lips pattern'
txt = txt.replace(stache_old, "if (!LK.beard && LK.stache) { g.fillStyle = '#1a0d08'; g.beginPath(); g.moveTo(8, 27); g.quadraticCurveTo(24, 21, 40, 27); g.lineTo(40, 31); g.quadraticCurveTo(24, 27, 8, 31); g.closePath(); g.fill(); g.fillStyle = 'rgba(26,13,8,0.45)'; g.beginPath(); g.ellipse(14, 58, 16, 9, 0.2, 0, 7); g.fill(); }\n  " + stache_old)
sh_old = "g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, (o.jump || 0) / s, 120, 18, 0, 0, 7); g.fill();"
assert sh_old in txt, 'shadow'
txt = txt.replace(sh_old, 'if (!o.noShadow) { ' + sh_old + ' }')
assert 'if (LK.hair)' in txt and 'if (LK.beard)' in txt and 'LK.band' in txt, 'gating failed'

txt = txt.replace("g.translate(0, -395); g.rotate(p.head);\n", "g.translate(0, -395); g.rotate(p.head);\n  if (LK.faceRose) { roseHead(LK, o); } else if (LK.spriteKey && window[LK.spriteKey]) { const F = (o.smile && window[LK.spriteKey + '_SM']) ? window[LK.spriteKey + '_SM'] : window[LK.spriteKey], M = (o.smile && window[LK.spriteKey + '_SM']) ? window[LK.spriteKey + '_SM_M'] : window[LK.spriteKey + '_M'], k = 100 / M.faceW; g.drawImage(F, 4 - M.cx * k, -8 - M.eye * k - 6, M.w * k, M.h * k); } else {\n", 1)
txt = txt.replace("\n  g.restore();\n  const hand = arm(1, false);", "\n  }\n  g.restore();\n  const hand = arm(1, false);", 1)
assert 'roseHead(LK, o)' in txt and '  }\n  g.restore();\n  const hand' in txt
txt = txt.replace('// ---------- KD rig ----------', open(os.path.join(HERE, 'rosehead.js')).read() + '\n// ---------- KD rig ----------')
looks = '''
const LOOK = {
  jordan: { skin: '#6a3d24', skinD: '#44261a', jc: '#c8102e', jc2: '#8d0b20', trim: '#ffffff', sole: '#111111', name: 'BULLS', num: '23', numc: '#ffffff', numo: '#111111', hair: false, beard: false, band: null },
  rose: { faceRose: true, skin: '#b07a52', skinD: '#6b4129', jc: '#cf1f2f', jc2: '#8d0b20', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#17171b', name: 'BULLS', num: '1', numc: '#111111', numo: '#ffffff', hair: true, beard: false, stache: true, band: null, tattoo: true, kneeSleeve: '#0d0d12' },
  roseW: { faceRose: true, skin: '#b07a52', skinD: '#6b4129', jc: '#f2f2f2', jc2: '#cfd0d6', trim: '#cf1f2f', side: '#cf1f2f', sole: '#ffffff', shoeCol: '#17171b', name: 'BULLS', num: '1', numc: '#cf1f2f', numo: '#111111', hair: true, beard: false, stache: true, band: null, tattoo: true, kneeSleeve: '#0d0d12' },
  lebron: { spriteKey: 'LBFACE', skin: '#8e5e3c', skinD: '#5f3d26', jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#98002e', side: '#98002e', sole: '#ffffff', name: 'HEAT', num: '6', numc: '#98002e', numo: '#111111', hair: false, beard: true, band: '#ffffff', tattoo: true },
  noah: { skin: '#c99a76', skinD: '#9a6f50', jc: '#f2f2f2', jc2: '#cfd0d6', trim: '#cf1f2f', side: '#cf1f2f', sole: '#ffffff', name: 'BULLS', num: '13', numc: '#cf1f2f', numo: '#111111', hair: true, beard: false, band: null },
  def: { skin: '#6a3d24', skinD: '#44261a', jc: '#d3202f', jc2: '#9c1520', trim: '#1b3f8b', side: '#1b3f8b', sole: '#ffffff', name: '', num: '00', numc: '#ffffff', numo: '#1b3f8b', hair: false, beard: false, band: null },
};
'''
txt = txt.replace('// ---------- KD rig ----------', looks + '// ---------- player rig (from the QA\'d KD rig) ----------')
open(os.path.join(HERE, '_rig.html'), 'w').write(txt)
shots = open(os.path.join(HERE, 'shots.js')).read()
tail_txt = '\n'.join(tail)
tail_txt = tail_txt.replace('window.TOTAL = 67.6;', '').replace("txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18 })", "txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18, maxW: 860 })")
tail_txt = re.sub(r"  for \(const it of \[23\.9, 51\.0, 58\.7\]\).*\n", "", tail_txt)
tail_txt = re.sub(r"const NOCAP = new Set\(\[[^\]]*\]\);", "const NOCAP = new Set([0, 3, 5, 6, 7]);", tail_txt)
tail_txt = re.sub(r"  if \(i === 0\) \{ slam\('HESI PULL-UP'.*\n", "", tail_txt)
tail_txt = tail_txt.replace('(KD|DURANT|GALACTUS|HESI|IMPOSSIBLE|TIMING|SLOW|PHYSICS|LATE|SWISH|PROBLEM|PLANET|ONCE|NEXT|38|28|FOUR|WORLDS)', '(ROSE|RING|RINGS|MVP|YOUNGEST|HURT|INJURED|KNEE|SEASON|HEAT|CHAMPIONSHIPS|CHAMPIONS|NEVER|BEST|PLAYER|TEAM|TWELVE|ELEVEN|TWENTY|SIXTY)')
tail_txt = tail_txt.replace("  g.save(); fn(u); g.restore(); \n  g.setTransform(1, 0, 0, 1, 0, 0);\n", "  g.save(); fn(u); g.restore(); \n  g.setTransform(1, 0, 0, 1, 0, 0);\n  g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.2; g.fillStyle = '#ff8a4c'; g.fillRect(0, 0, W, H); g.restore(); { const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, 'rgba(0,0,0,0.12)'); lg.addColorStop(0.28, 'rgba(0,0,0,0)'); lg.addColorStop(0.72, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(0,0,0,0.2)'); g.fillStyle = lg; g.fillRect(0, 0, W, H); }\n")
html = txt + '\n' + measure + '\n' + shots + '\n' + tail_txt + '\n'
thumb = '''
window.renderPortrait = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(4.4, 545, 925); arena(0.5); glow(545, 900, 200, '255,200,150', 0.12); rose(540, P.stand, { k: 1.0 }); g.restore(); return true; };
window.renderBody = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(1.9, 545, 1150); arena(0.5); rose(540, P.stand, { k: 1.0 }); g.restore(); return true; };
window.renderThumb = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(1.0, 540, 1100); arena(0.5); glow(540, 1000, 600, '255,59,74', 0.3); rose(540, mixP(P.dribA, P.dribB, 0.5), { k: 1.2 }); g.restore(); speedLines(540, 1000, 0.2, 60);
  const vg = g.createRadialGradient(W / 2, 1000, H * 0.3, W / 2, 1000, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 70, W, 600); txt('WHAT IF', 540, 270, 190, C.white); txt('DERRICK ROSE', 540, 430, 130, RED, { maxW: 980 }); txt('NEVER GOT INJURED?', 540, 580, 112, GOLDL, { glow: GOLDL, maxW: 980 }); return true; };
'''
html += thumb
html += "Promise.all([fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), fetch('./rose_lm_front.json').then((r) => r.json()), fetch('./rose_face.json').then((r) => r.json()), new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = './rose_face.png'; }), fetch('./lebron_face.json').then((r) => r.json()), new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = './lebron_face.png'; }), new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = './rose_face_serious.png'; }), new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.src = './lebron_face_smile.png'; }), fetch('./lebron_face_smile.json').then((r) => r.json())]).then(([w, ln, rl, fm, fi, lfm, lfi, rse, lsm, lsmm]) => { window.ROSE_LM = rl; window.ROSEFACE = fi; window.ROSEFACE_M = fm; window.LBFACE = lfi; window.LBFACE_M = lfm; window.ROSEFACE_SER = rse; window.LBFACE_SM = lsm; window.LBFACE_SM_M = lsmm; WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + 1.0; buildShots(); window.ready = true; });\n</script></body></html>\n"
open(os.path.join(HERE, 'rose.html'), 'w').write(html)
print('built', len(html))
