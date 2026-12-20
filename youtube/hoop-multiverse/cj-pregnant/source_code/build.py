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
chest = '''  if (LK.pinstripe) { g.save(); g.strokeStyle = 'rgba(60,60,70,0.28)'; g.lineWidth = 2; for (let x = -46; x <= 46; x += 9) { g.beginPath(); g.moveTo(x, -290); g.lineTo(x, -4); g.stroke(); } g.fillStyle = '#121214'; g.beginPath(); g.moveTo(-40, -305); g.lineTo(-62, -230); g.lineTo(-60, -300); g.closePath(); g.fill(); g.beginPath(); g.moveTo(40, -305); g.lineTo(62, -230); g.lineTo(60, -300); g.closePath(); g.fill(); g.strokeStyle = '#d0202f'; g.lineWidth = 4; g.beginPath(); g.moveTo(-17, -303); g.lineTo(0, -262); g.lineTo(17, -303); g.stroke(); g.restore(); }\n  if (LK.zip) { g.save(); g.fillStyle = LK.jc; g.fillRect(-26, -330, 52, 34); g.strokeStyle = '#7a7d86'; g.lineWidth = 3; g.beginPath(); g.moveTo(4, -330); g.lineTo(4, -200); g.stroke(); g.restore(); }\n  if (LK.steth) { g.save(); g.strokeStyle = '#3d424d'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(-32, -302); g.quadraticCurveTo(-48, -210, -8, -176); g.moveTo(32, -302); g.quadraticCurveTo(46, -230, 12, -196); g.stroke(); g.fillStyle = '#c9ccd3'; g.strokeStyle = '#3d424d'; g.lineWidth = 4; g.beginPath(); g.arc(-8, -170, 13, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(16, -150, 44, 26); g.fillStyle = '#2b8f9e'; g.fillRect(16, -150, 44, 7); g.restore(); }\n  if (o.belly) { const bb = o.belly; g.fillStyle = LK.jc; g.strokeStyle = LK.trim; g.lineWidth = 6; g.beginPath(); g.ellipse(14 + 84 * bb, -120, 48 + 76 * bb, 72 + 56 * bb, 0, 0, 7); g.fill(); g.save(); g.beginPath(); g.rect(58, -420, 600, 520); g.clip(); g.beginPath(); g.ellipse(14 + 84 * bb, -120, 48 + 76 * bb, 72 + 56 * bb, 0, 0, 7); g.stroke(); g.restore(); const bq = g.createRadialGradient(50 + 84 * bb, -170, 4, 14 + 84 * bb, -120, 100 + 70 * bb); bq.addColorStop(0, 'rgba(255,255,255,0.32)'); bq.addColorStop(0.6, 'rgba(255,255,255,0.06)'); bq.addColorStop(1, 'rgba(0,0,0,0.1)'); g.fillStyle = bq; g.fill(); }
  { g.save(); if (o.flip) g.scale(-1, 1); g.textAlign = 'center'; g.lineJoin = 'round'; const fit = (t, size, maxW) => { let fs = size; g.font = font(fs, 900, ''); while (g.measureText(t).width > maxW && fs > 8) { fs -= 1; g.font = font(fs, 900, ''); } return fs; };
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
txt = txt.replace("g.quadraticCurveTo(-26, -36, -34, -4); g.closePath(); g.fill();\n", "g.quadraticCurveTo(-26, -36, -34, -4); g.closePath(); g.fill(); }\n  if (LK.hairTop) { g.fillStyle = '#0d0805'; g.beginPath(); g.ellipse(4, -60, 44, 12, -0.06, 0, 7); g.fill(); for (let i = 0; i < 13; i++) { g.beginPath(); g.arc(-34 + i * 6.2, -66 + 1.5 * Math.sin(i * 2.3), 4.5, 0, 7); g.fill(); } g.fillStyle = 'rgba(13,8,5,0.55)'; g.beginPath(); g.moveTo(-44, -14); g.quadraticCurveTo(-46, -40, -30, -52); g.lineTo(-24, -40); g.quadraticCurveTo(-34, -28, -36, -8); g.closePath(); g.fill(); }\n  if (LK.hairCJ) { g.save(); const hp = new Path2D('M -42 -2 Q -52 -46 -24 -70 Q 8 -84 36 -70 Q 52 -60 50 -36 L 40 -37 Q 22 -40 10 -37 L -6 -26 L -14 -4 L -24 -2 L -26 -14 L -36 -10 Z'); g.fillStyle = '#140c07'; g.fill(hp); g.clip(hp); g.fillStyle = '#2b1a10'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(-44 + hash(i * 7 + 2) * 94, -80 + hash(i * 11 + 5) * 34, 3.2, 0, 7); g.fill(); } const fq2 = g.createLinearGradient(0, -40, 0, 0); fq2.addColorStop(0, 'rgba(141,90,59,0)'); fq2.addColorStop(1, 'rgba(141,90,59,0.55)'); g.fillStyle = fq2; g.fillRect(-60, -40, 64, 44); g.restore(); }\n  if (LK.band) { g.fillStyle = LK.band; g.beginPath(); g.moveTo(-44, -30); g.quadraticCurveTo(4, -54, 49, -34); g.lineTo(49, -22); g.quadraticCurveTo(4, -42, -44, -17); g.closePath(); g.fill(); }\n  if (!LK.hair && !LK.hairCJ) { g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.ellipse(14, -50, 20, 7, -0.2, 0, 7); g.fill(); }\n", 1)
txt = txt.replace("  g.fillStyle = '#120a06'; g.beginPath(); g.moveTo(-34, 8);", "  if (LK.beard === 'trim') { g.save(); g.fillStyle = '#150d08'; g.beginPath(); g.moveTo(-14, -2); g.lineTo(-21, 4); g.quadraticCurveTo(-26, 36, -8, 58); g.quadraticCurveTo(10, 72, 28, 66); g.quadraticCurveTo(43, 60, 46, 46); g.lineTo(40, 45); g.quadraticCurveTo(30, 52, 22, 50); g.quadraticCurveTo(12, 56, 2, 50); g.quadraticCurveTo(-12, 36, -12, 2); g.closePath(); g.fill(); g.beginPath(); g.moveTo(11, 27); g.quadraticCurveTo(27, 21, 45, 27); g.lineTo(44, 31); g.quadraticCurveTo(27, 26, 13, 31); g.closePath(); g.fill(); g.fillRect(10, 28, 4, 10); g.fillRect(42, 28, 4, 12); g.fillStyle = 'rgba(255,255,255,0.06)';  g.restore(); }\n  else if (LK.beard) { g.fillStyle = '#120a06'; g.beginPath(); g.moveTo(-34, 8);")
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

txt = txt.replace("g.translate(0, -395); g.rotate(p.head);\n", "g.translate(0, -395); g.rotate(p.head);\n  if (LK.hawk) { hawkHead(LK, o); } else if (LK.faceCJ) { cjHead(LK, o); } else {\n", 1)
txt = txt.replace("\n  g.restore();\n  const hand = arm(1, false);", "\n  }\n  g.restore();\n  const hand = arm(1, false);", 1)
assert 'cjHead(LK, o)' in txt and '  }\n  g.restore();\n  const hand' in txt
txt = txt.replace('// ---------- KD rig ----------', open(os.path.join(HERE, 'cjhead.js')).read() + '\n' + open(os.path.join(HERE, 'hawkhead.js')).read() + '\n// ---------- KD rig ----------')
_hand = "g.save(); g.translate(hx, hy); g.rotate(a); g.fillStyle = sk;"
assert _hand in txt
txt = txt.replace(_hand, "g.save(); g.translate(hx, hy); g.rotate(a); g.fillStyle = LK.glove || sk;")

_LK = "(LK.limbK || 1)"
_old_arm = "bone(sx, sy, ex, ey, 40, sk); bulge(sx, sy, ex, ey, 0.4, 25, sk); bone(ex, ey, hx, hy, 32, sk); bulge(ex, ey, hx, hy, 0.28, 19, sk);"
assert _old_arm in txt
txt = txt.replace(_old_arm, "bone(sx, sy, ex, ey, 40 * %s, sk); bulge(sx, sy, ex, ey, 0.4, 25 * %s, sk); bone(ex, ey, hx, hy, 32 * %s, sk); bulge(ex, ey, hx, hy, 0.28, 19 * %s, sk);" % (_LK, _LK, _LK, _LK))
_old_leg = "bone(hx, 0, kx, ky, 54, sk); bone(kx, ky, fx, fy - 10, 38, sk); bulge(kx, ky, fx, fy, 0.3, 24, sk);"
assert _old_leg in txt
txt = txt.replace(_old_leg, "bone(hx, 0, kx, ky, 54 * (0.5 + 0.5 * %s), sk); bone(kx, ky, fx, fy - 10, 38 * (0.5 + 0.5 * %s), sk); bulge(kx, ky, fx, fy, 0.3, 24 * %s, sk);" % (_LK, _LK, _LK))

_leg_new = "bulge(kx, ky, fx, fy, 0.3, 24 * (LK.limbK || 1), sk);"
assert _leg_new in txt
txt = txt.replace(_leg_new, _leg_new + " if (LK.pants) { const pc = back ? LK.jc2 : LK.jc; bone(hx, 0, kx, ky, 68, pc); bone(kx, ky, fx, fy - 30, 58, pc); }", 1)
_arm_new = "bulge(sx, sy, ex, ey, 0.4, 25 * (LK.limbK || 1), sk);"
assert _arm_new in txt
txt = txt.replace(_arm_new, _arm_new + " if (LK.tee) bone(sx, sy, lerp(sx, ex, 0.5), lerp(sy, ey, 0.5), 58, back ? LK.jc2 : LK.jc);", 1)

txt = txt.replace("if (LK.pants) { const pc = back ? LK.jc2 : LK.jc;", "if (LK.pants) { const pc = LK.pantsCol || (back ? LK.jc2 : LK.jc);", 1)
txt = txt.replace("if (LK.tee) bone(sx, sy, lerp(sx, ex, 0.5), lerp(sy, ey, 0.5), 58, back ? LK.jc2 : LK.jc);", "if (LK.tee) bone(sx, sy, lerp(sx, ex, 0.5), lerp(sy, ey, 0.5), 58, LK.teeCol || (back ? LK.jc2 : LK.jc));", 1)
_fa = "bone(ex, ey, hx, hy, 32 * (LK.limbK || 1), sk); bulge(ex, ey, hx, hy, 0.28, 19 * (LK.limbK || 1), sk);"
assert _fa in txt
txt = txt.replace(_fa, _fa + " if (LK.longSleeve) { const lc = back ? LK.jc2 : LK.jc; bone(sx, sy, ex, ey, 50, lc); bone(ex, ey, lerp(ex, hx, 0.86), lerp(ey, hy, 0.86), 42, lc); }", 1)
txt = txt.replace("g.closePath(); g.fillStyle = LK.jc; g.fill(); const sq", "g.closePath(); g.fillStyle = LK.pantsCol || LK.jc; g.fill(); const sq", 1)
import re as _re
_m = _re.search(r"g\.fillStyle = '#fff'; g\.beginPath\(\); g\.ellipse\(27, -7, 10, o\.focus \? 4 : 6\.5[^\n]*", txt)
assert _m
_extra = (" if (LK.glasses) { g.save(); g.strokeStyle = '#0a0a0a'; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeRect(13, -19, 30, 21); g.strokeRect(-15, -17, 15, 18); g.beginPath(); g.moveTo(0, -9); g.lineTo(13, -9); g.moveTo(-15, -9); g.lineTo(-32, -5); g.stroke(); g.restore(); }"
          " if (LK.whistle && !o.whistleOff) { g.save(); g.fillStyle = '#20222a'; g.fillRect(36, 29, 20, 9); g.fillStyle = '#c9ccd3'; g.fillRect(50, 30, 6, 7); g.strokeStyle = '#20222a'; g.lineWidth = 3; g.beginPath(); g.moveTo(38, 36); g.quadraticCurveTo(10, 70, -10, 60); g.stroke(); g.restore(); }")
txt = txt[:_m.end()] + _extra + txt[_m.end():]
_hb = "  if (LK.band) { g.fillStyle = LK.band;"
txt = txt.replace(_hb, "  if (LK.hairWavy) { g.save(); g.fillStyle = '#4b3527'; g.beginPath(); g.moveTo(-46, 20); g.quadraticCurveTo(-60, -40, -30, -66); g.quadraticCurveTo(0, -84, 34, -70); g.quadraticCurveTo(56, -56, 50, -24); g.quadraticCurveTo(36, -44, 14, -42); g.quadraticCurveTo(-18, -40, -30, -10); g.quadraticCurveTo(-34, 6, -46, 20); g.fill(); g.fillStyle = '#6a5040'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-40 + i * 10, -64 + 6 * Math.sin(i * 1.3), 9, 0, 7); g.fill(); } g.fillStyle = '#4b3527'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-36 + i * 10, -66 + 5 * Math.cos(i * 1.7), 7, 0, 7); g.fill(); } g.restore(); }\n  if (LK.stubble) { g.fillStyle = 'rgba(130,118,108,0.55)'; g.beginPath(); g.moveTo(-30, 10); g.quadraticCurveTo(-26, 48, 0, 62); g.quadraticCurveTo(24, 68, 42, 40); g.lineTo(44, 20); g.quadraticCurveTo(30, 34, 10, 32); g.quadraticCurveTo(-8, 30, -20, 6); g.closePath(); g.fill(); }\n" + _hb, 1)

_delt = "g.fillStyle = sk; g.beginPath(); g.arc(sx, sy, 30, 0, 7); g.fill();"
assert _delt in txt
txt = txt.replace(_delt, "g.fillStyle = LK.longSleeve ? (back ? LK.jc2 : LK.jc) : LK.tee ? (LK.teeCol || (back ? LK.jc2 : LK.jc)) : sk; g.beginPath(); g.arc(sx, sy, (LK.tee || LK.longSleeve) ? 31 : 30 * (LK.limbK || 1), 0, 7); g.fill();", 1)

_wv = "g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(-26, -305); g.lineTo(0, -243); g.lineTo(26, -305); g.stroke();"
assert _wv in txt
txt = txt.replace(_wv, "if (!LK.noV) { " + _wv + " }", 1)

_pl = "const LK = o.look || LOOK.jordan;"
assert _pl in txt
txt = txt.replace(_pl, _pl + " window.__noRim = !!(LK.noRim || o.belly);", 1)
_rm = "const rim = (x1, y1, x2, y2, w) => {"
assert _rm in txt
txt = txt.replace(_rm, _rm + " if (window.__noRim) return;", 1)
looks = '''
const LOOK = {
  coach: { skin: '#e8b896', skinD: '#c08f6e', jc: '#151517', jc2: '#0c0c0e', trim: '#151517', side: '#151517', sole: '#111111', shoeCol: '#111111', name: '', num: '', numc: '#ffffff', numo: '#111111', hair: false, hairWavy: true, glasses: true, stubble: true, noV: true, beard: false, band: null, pants: true, longSleeve: true, zip: true },
  jordan: { skin: '#6a3d24', skinD: '#44261a', jc: '#c8102e', jc2: '#8d0b20', trim: '#ffffff', sole: '#111111', name: 'BULLS', num: '23', numc: '#ffffff', numo: '#111111', hair: false, beard: false, band: null },
  cj: { skin: '#b07352', skinD: '#7d4f37', jc: '#151517', jc2: '#0a0a0c', trim: '#e03a3e', side: '#fdb927', sole: '#ffffff', shoeCol: '#ffffff', name: 'HAWKS', num: '3', numc: '#fdb927', numo: '#e03a3e', hair: false, hairCJ: true, beard: 'trim', faceCJ: true, noRim: true, limbK: 0.88, band: null },
  nurse: { skin: '#e3b18c', skinD: '#b98a68', jc: '#3fb8c9', jc2: '#2b8f9e', trim: '#2b8f9e', side: '#3fb8c9', sole: '#ffffff', shoeCol: '#ffffff', name: '', num: '', numc: '#ffffff', numo: '#2b8f9e', hair: true, beard: false, band: null, pants: true, tee: true, steth: true },
  ref: { skin: '#5a3824', skinD: '#3c2417', jc: '#dcdce1', jc2: '#bcbcc4', trim: '#1d428a', side: '#dcdce1', sole: '#111111', shoeCol: '#111111', name: '', num: '', numc: '#111111', numo: '#ffffff', hair: false, beard: false, band: null, pants: true, pantsCol: '#121214', tee: true, teeCol: '#121214', pinstripe: true, whistle: true },
  mascot: { skin: '#e0262e', skinD: '#a8161d', jc: '#151517', jc2: '#0a0a0c', trim: '#e03a3e', side: '#fdb927', sole: '#ffffff', shoeCol: '#e0262e', name: 'HAWKS', num: '1', numc: '#fdb927', numo: '#e03a3e', hair: false, beard: false, band: null, hawk: true, glove: '#f4f4f4' },
  def: { skin: '#8a5a3c', skinD: '#5e3b26', jc: '#1d428a', jc2: '#132d60', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', name: '', num: '00', numc: '#ffffff', numo: '#111111', hair: false, beard: false, band: null },
};
'''
txt = txt.replace('// ---------- KD rig ----------', looks + '// ---------- player rig (from the QA\'d KD rig) ----------')
open(os.path.join(HERE, '_rig.html'), 'w').write(txt)
shots = open(os.path.join(HERE, 'shots.js')).read()
tail_txt = '\n'.join(tail)
tail_txt = tail_txt.replace('window.TOTAL = 67.6;', '').replace("txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18 })", "txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18, maxW: 860 })")
tail_txt = re.sub(r"  for \(const it of \[23\.9, 51\.0, 58\.7\]\).*\n", "", tail_txt)
tail_txt = re.sub(r"const NOCAP = new Set\(\[[^\]]*\]\);", "const NOCAP = new Set([]);", tail_txt)
tail_txt = re.sub(r"  if \(i === 0\) \{ slam\('HESI PULL-UP'.*\n", "", tail_txt)
tail_txt = tail_txt.replace('(KD|DURANT|GALACTUS|HESI|IMPOSSIBLE|TIMING|SLOW|PHYSICS|LATE|SWISH|PROBLEM|PLANET|ONCE|NEXT|38|28|FOUR|WORLDS)', '(CJ|PREGNANT|PICKLES|KICK|KICKING|WATER|BREAKS|PUSH|BOY|STEP|BACK|NURSE|PANICS|MONTH|ROSE|RING|RINGS|MVP|YOUNGEST|HURT|INJURED|KNEE|SEASON|HEAT|CHAMPIONSHIPS|CHAMPIONS|NEVER|BEST|PLAYER|TEAM|TWELVE|ELEVEN|TWENTY|SIXTY)')
html = txt + '\n' + measure + '\n' + shots + '\n' + tail_txt + '\n'
thumb = '''
window.renderPortrait = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(4.4, 545, 935); arena(0.5); crowdBand(); court(540, GY + 60, 1900); glow(545, 900, 200, '255,200,150', 0.12); cj(540, P.stand, { k: 1.0 }); g.restore(); return true; };
window.renderBody = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(1.9, 545, 1150); arena(0.5); crowdBand(); court(540, GY + 60, 1900); cj(540, P.stand, { k: 1.0 }); g.restore(); return true; };
window.renderThumb = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); cam(1.65, 540, 770); arena(0.5); crowdBand(); court(540, GY + 60, 1900); glow(540, 1050, 650, '255,120,180', 0.35); cj(500, POSE.hold, { k: 1.4, belly: 1 }); g.restore();
  chip(540, 1760, 'MONTH 9', PINK, '#ffffff', 1, 70);
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 70, W, 580); txt('WHAT IF', 540, 250, 180, C.white); txt('CJ McCOLLUM', 540, 410, 130, RED, { maxW: 980 }); txt('WAS PREGNANT?', 540, 560, 120, GOLDL, { glow: GOLDL, maxW: 980 }); return true; };
'''
html += thumb
html += "Promise.all([fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json())]).then(([w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + 1.0; buildShots(); window.ready = true; });\n</script></body></html>\n"
open(os.path.join(HERE, 'cj.html'), 'w').write(html)
print('built', len(html))
