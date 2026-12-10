# Tatum teacher: builds tt.html from the QA'd KD rig (kdg2.html) with parametrised looks + new shots.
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
chest = '''  if (LK.suit) { g.save(); g.fillStyle = '#e4e8f0'; g.strokeStyle = '#aab3c4'; g.lineWidth = 3; rrect(-30, -270, 60, 56, 8); g.fill(); g.stroke(); g.fillStyle = '#1f4a9a'; g.beginPath(); g.arc(0, -250, 15, 0, 7); g.fill(); g.strokeStyle = '#e03a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-12, -244); g.quadraticCurveTo(0, -262, 13, -252); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(-4, -255, 3, 3); g.fillRect(5, -246, 3, 3);
    g.fillStyle = '#2f5fb8'; g.beginPath(); g.arc(-12, -190, 6, 0, 7); g.arc(12, -190, 6, 0, 7); g.fill(); g.fillStyle = '#d93a3a'; g.beginPath(); g.arc(-12, -168, 6, 0, 7); g.arc(12, -168, 6, 0, 7); g.fill();
    g.fillStyle = '#c63a46'; g.fillRect(52, -300, 26, 5); g.fillStyle = '#f4f4f6'; g.fillRect(52, -295, 26, 5); g.fillStyle = '#c63a46'; g.fillRect(52, -290, 26, 5); g.fillStyle = '#26418a'; g.fillRect(52, -300, 11, 15);
    g.strokeStyle = '#c3cad8'; g.lineWidth = 12; g.beginPath(); g.ellipse(0, -330, 36, 12, 0, 0, 7); g.stroke(); g.fillStyle = '#233a66'; g.beginPath(); g.ellipse(0, -330, 30, 8, 0, 0, 7); g.fill(); g.restore(); }
  if (LK.dsuit) { g.save(); const J = LK.jc, J2 = LK.jc2, LP = LK.lapel || LK.jc2;
    g.fillStyle = J; g.beginPath(); g.moveTo(-34, -312); g.quadraticCurveTo(-78, -300, -72, -240); g.lineTo(-66, -40); g.quadraticCurveTo(-64, 30, -56, 46); g.lineTo(56, 46); g.quadraticCurveTo(64, 30, 66, -40); g.lineTo(72, -240); g.quadraticCurveTo(78, -300, 34, -312); g.closePath(); g.fill();
    const sh = g.createLinearGradient(-72, 0, 72, 0); sh.addColorStop(0, 'rgba(255,255,255,0.10)'); sh.addColorStop(0.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.22)'); g.fillStyle = sh; g.fill();
    g.fillStyle = LK.shirt || '#ffffff'; g.beginPath(); g.moveTo(-24, -314); g.lineTo(24, -314); g.lineTo(0, -150); g.closePath(); g.fill();
    if (LK.check) { g.save(); g.clip(); g.strokeStyle = 'rgba(40,60,120,0.6)'; g.lineWidth = 2.5; for (let k = -30; k <= 30; k += 7) { g.beginPath(); g.moveTo(k, -320); g.lineTo(k, -140); g.stroke(); } for (let k = -320; k <= -140; k += 7) { g.beginPath(); g.moveTo(-30, k); g.lineTo(30, k); g.stroke(); } g.restore(); }
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.moveTo(-24, -314); g.lineTo(-10, -300); g.lineTo(10, -300); g.lineTo(24, -314); g.closePath(); g.fill();
    g.fillStyle = LK.tie || '#1d2c5a'; g.beginPath(); g.moveTo(-8, -306); g.lineTo(8, -306); g.lineTo(5, -292); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-5, -292); g.lineTo(5, -292); g.lineTo(10, -180); g.lineTo(0, -166); g.lineTo(-10, -180); g.closePath(); g.fill();
    for (const sd of [-1, 1]) { g.fillStyle = LP; g.beginPath(); g.moveTo(sd * 24, -316); g.lineTo(sd * 46, -300); g.lineTo(sd * 40, -268); g.lineTo(sd * 56, -262); g.lineTo(sd * 8, -150); g.lineTo(sd * 2, -150); g.closePath(); g.fill(); g.strokeStyle = LK.piping ? '#ffffff' : 'rgba(0,0,0,0.35)'; g.lineWidth = LK.piping ? 4 : 2.5; g.stroke(); }
    if (LK.piping) { g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.beginPath(); g.moveTo(2, -150); g.lineTo(-4, 46); g.stroke(); g.beginPath(); g.moveTo(-56, -40); g.lineTo(-20, -40); g.moveTo(56, -40); g.lineTo(20, -40); g.stroke(); }
    g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(2, -150); g.quadraticCurveTo(0, -60, 6, 46); g.stroke();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(4, -120, 4.5, 0, 7); g.arc(4, -80, 4.5, 0, 7); g.fill();
    g.fillStyle = J2; g.fillRect(-58, -48, 34, 7); g.fillRect(24, -48, 34, 7); g.fillRect(30, -232, 26, 5);
    if (LK.square) { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(34, -232); g.lineTo(42, -244); g.lineTo(50, -232); g.closePath(); g.fill(); }
    g.restore(); }
  if (LK.pinstripe) { g.save(); g.strokeStyle = 'rgba(60,60,70,0.28)'; g.lineWidth = 2; for (let x = -46; x <= 46; x += 9) { g.beginPath(); g.moveTo(x, -290); g.lineTo(x, -4); g.stroke(); } g.fillStyle = '#121214'; g.beginPath(); g.moveTo(-40, -305); g.lineTo(-62, -230); g.lineTo(-60, -300); g.closePath(); g.fill(); g.beginPath(); g.moveTo(40, -305); g.lineTo(62, -230); g.lineTo(60, -300); g.closePath(); g.fill(); g.strokeStyle = '#d0202f'; g.lineWidth = 4; g.beginPath(); g.moveTo(-17, -303); g.lineTo(0, -262); g.lineTo(17, -303); g.stroke(); g.restore(); }\n  if (LK.zip) { g.save(); g.fillStyle = LK.jc; g.fillRect(-26, -330, 52, 34); g.strokeStyle = '#7a7d86'; g.lineWidth = 3; g.beginPath(); g.moveTo(4, -330); g.lineTo(4, -200); g.stroke(); g.restore(); }\n  if (LK.steth) { g.save(); g.strokeStyle = '#3d424d'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(-32, -302); g.quadraticCurveTo(-48, -210, -8, -176); g.moveTo(32, -302); g.quadraticCurveTo(46, -230, 12, -196); g.stroke(); g.fillStyle = '#c9ccd3'; g.strokeStyle = '#3d424d'; g.lineWidth = 4; g.beginPath(); g.arc(-8, -170, 13, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(16, -150, 44, 26); g.fillStyle = '#2b8f9e'; g.fillRect(16, -150, 44, 7); g.restore(); }\n  if (o.belly) { const bb = o.belly; g.fillStyle = LK.jc; g.strokeStyle = LK.trim; g.lineWidth = 6; g.beginPath(); g.ellipse(14 + 84 * bb, -120, 48 + 76 * bb, 72 + 56 * bb, 0, 0, 7); g.fill(); g.save(); g.beginPath(); g.rect(58, -420, 600, 520); g.clip(); g.beginPath(); g.ellipse(14 + 84 * bb, -120, 48 + 76 * bb, 72 + 56 * bb, 0, 0, 7); g.stroke(); g.restore(); const bq = g.createRadialGradient(50 + 84 * bb, -170, 4, 14 + 84 * bb, -120, 100 + 70 * bb); bq.addColorStop(0, 'rgba(255,255,255,0.32)'); bq.addColorStop(0.6, 'rgba(255,255,255,0.06)'); bq.addColorStop(1, 'rgba(0,0,0,0.1)'); g.fillStyle = bq; g.fill(); }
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
txt = txt.replace(shoe_old, "g.fillStyle = LK.shoeCol ? (back ? (LK.shoeBack || '#0e0e11') : LK.shoeCol) : (back ? '#c9ccd3' : '#ffffff');")
stache_old = "g.fillStyle = '#7b3f2c'; g.beginPath(); g.ellipse(26, 38, 13, 4, 0, 0, 7); g.fill();"
assert stache_old in txt, 'lips pattern'
txt = txt.replace(stache_old, "if (!LK.beard && LK.stache) { g.fillStyle = '#1a0d08'; g.beginPath(); g.moveTo(8, 27); g.quadraticCurveTo(24, 21, 40, 27); g.lineTo(40, 31); g.quadraticCurveTo(24, 27, 8, 31); g.closePath(); g.fill(); g.fillStyle = 'rgba(26,13,8,0.45)'; g.beginPath(); g.ellipse(14, 58, 16, 9, 0.2, 0, 7); g.fill(); }\n  " + stache_old)
sh_old = "g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, (o.jump || 0) / s, 120, 18, 0, 0, 7); g.fill();"
assert sh_old in txt, 'shadow'
txt = txt.replace(sh_old, 'if (!o.noShadow) { ' + sh_old + ' }')
assert 'if (LK.hair)' in txt and 'if (LK.beard)' in txt and 'LK.band' in txt, 'gating failed'

txt = txt.replace("g.translate(0, -395); g.rotate(p.head);\n", "g.translate(0, -395); g.rotate(p.head);\n  if (LK.thanos) { thanosHead(LK, o); } else if (LK.fun) { funHead(LK, o); } else if (LK.spriteKey && window[LK.spriteKey]) { const ex = o.smile && window[LK.spriteKey + '_SM'] ? '_SM' : o.sad && window[LK.spriteKey + '_SD'] ? '_SD' : (o.serious || o.angry) && window[LK.spriteKey + '_AN'] ? '_AN' : '', F = window[LK.spriteKey + ex] || window[LK.spriteKey], M = window[LK.spriteKey + ex + '_M'] || window[LK.spriteKey + '_M'], k = 135 / M.faceW * (LK.headK || 1); g.drawImage(F, 4 - M.cx * k, -8 - M.eye * k - 6, M.w * k, M.h * k); if (LK.cap) capOn(LK.cap); } else {\n", 1)
txt = txt.replace("\n  g.restore();\n  const hand = arm(1, false);", "\n  }\n  g.restore();\n  const hand = arm(1, false);", 1)
assert 'thanosHead(LK, o)' in txt and '  }\n  g.restore();\n  const hand' in txt
txt = txt.replace('// ---------- KD rig ----------', open(os.path.join(HERE, 'thanoshead.js')).read() + '\n' + open(os.path.join(HERE, 'funhead.js')).read() + '\n// ---------- KD rig ----------')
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

_hs = "for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(34, -10 + k * 10); g.lineTo(48, -10 + k * 10); g.stroke(); } g.restore();"
assert _hs in txt
txt = txt.replace(_hs, "for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(34, -10 + k * 10); g.lineTo(48, -10 + k * 10); g.stroke(); } if (LK.gauntlet && !back && !o.noGauntlet) gauntletStones(o); g.restore();", 1)
_wb = "g.fillStyle = back ? '#c9ccd3' : '#fff'; g.fillRect(-12, -19, 24, 38);"
assert _wb in txt
txt = txt.replace(_wb, "if (LK.gauntlet && !back && !o.noGauntlet) { g.fillStyle = '#d9a521'; g.fillRect(-70, -26, 84, 52); g.fillStyle = '#9c6f10'; g.fillRect(-70, -26, 84, 6); g.fillRect(-70, 20, 84, 6); } else if (LK.thanos) { g.fillStyle = back ? '#9c6f10' : '#d9a521'; g.fillRect(-22, -22, 34, 44); } else { " + _wb + " }", 1)
_nk = "  // neck + head"
assert _nk in txt
txt = txt.replace(_nk, "  if (LK.thanos) thanosArmor(LK);\n" + _nk, 1)
_sk = "g.fillStyle = back ? '#cfd3da' : '#f4f5f8'; g.beginPath(); g.ellipse(fx, fy - 26, 21, 22, 0, 0, 7); g.fill();"
assert _sk in txt
txt = txt.replace(_sk, "g.fillStyle = LK.sock ? LK.sock : (back ? '#cfd3da' : '#f4f5f8'); g.beginPath(); g.ellipse(fx, fy - 26, 21, 22, 0, 0, 7); g.fill();", 1)
looks = '''
const LOOK = {
  jordan: { skin: '#6a3d24', skinD: '#44261a', jc: '#c8102e', jc2: '#8d0b20', trim: '#ffffff', sole: '#111111', name: 'BULLS', num: '23', numc: '#ffffff', numo: '#111111', hair: false, beard: false, band: null },
  lebron: { spriteKey: 'LBFACE', skin: '#865435', skinD: '#5b3924', jc: '#6f263d', jc2: '#4e1a2b', trim: '#ffb81c', side: '#ffb81c', sole: '#ffffff', shoeCol: '#f4f4f4', name: 'CLEVELAND', num: '23', numc: '#ffb81c', numo: '#041e42', hair: false, beard: true, band: '#ffffff', tattoo: true },
  kyrie: { spriteKey: 'KYRIE', skin: '#845433', skinD: '#593922', jc: '#6f263d', jc2: '#4e1a2b', trim: '#ffb81c', side: '#ffb81c', sole: '#ffffff', name: 'CLEVELAND', num: '2', numc: '#ffb81c', numo: '#041e42', hair: true, beard: true, band: null },
  gsw: { spriteKey: 'IGGY', skin: '#885737', skinD: '#5c3b25', jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#1d428a', side: '#fdb927', sole: '#ffffff', name: 'WARRIORS', num: '9', numc: '#1d428a', numo: '#fdb927', hair: false, beard: true, band: null },
  gsw2: { spriteKey: 'CURRY', skin: '#c98c62', skinD: '#8c5d40', jc: '#f4f4f6', jc2: '#d6d6dc', trim: '#1d428a', side: '#fdb927', sole: '#ffffff', name: 'WARRIORS', num: '30', numc: '#1d428a', numo: '#fdb927', hair: true, beard: false, band: null },
  thanos: { thanos: true, gauntlet: true, skin: '#8a6aa8', skinD: '#5a3f78', jc: '#2c3563', jc2: '#1d2346', trim: '#d9a521', side: '#d9a521', sole: '#9c6f10', shoeCol: '#d9a521', sock: '#d9a521', name: '', num: '', numc: '#d9a521', numo: '#111111', hair: false, beard: false, band: null, pants: true, pantsCol: '#2c3563', noV: true, limbK: 1.25, wide: 1.18, noRim: true, shoeBack: '#b8891a' },
  kid: { skin: '#9b6244', skinD: '#6b4129', jc: '#6f263d', jc2: '#4e1a2b', trim: '#ffb81c', side: '#ffb81c', sole: '#ffffff', name: 'CLE', num: '7', numc: '#ffb81c', numo: '#041e42', hair: true, beard: false, band: null, gauntlet: true },
  shaq: { skin: '#6b4228', skinD: '#43291a', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'SHAQ', hair: false, beard: 'trim', limbK: 1.12, wide: 1.1 },
  speed: { skin: '#6b4228', skinD: '#43291a', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'SPEED', hair: false, beard: false },
  jynxzi: { skin: '#f0b08a', skinD: '#bd8566', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'JYNXZI', hair: false, beard: false },
  caseoh: { skin: '#efb391', skinD: '#bf8668', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'ALGO', hair: true, beard: false, wide: 1.0 },
  kreek: { skin: '#e0b08a', skinD: '#a97b52', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'KREEK', hair: true, beard: false },
  joe: { skin: '#e8bf99', skinD: '#b08a66', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'JOE', hair: true, beard: false },
  algo: { skin: '#c58f6a', skinD: '#8c5f45', jc: '#f2f4f8', jc2: '#cfd3dc', trim: '#b9c1d0', side: '#b9c1d0', sole: '#ffffff', numc: '#d9362a', numo: '#111111', num: '', band: null, longSleeve: true, glove: '#eef1f6', suit: true, noV: true, shoeCol: '#d2d8e2', shoeBack: '#aeb6c6', pants: true, pantsCol: '#e3e6ee', name: '', spriteKey: 'CASEOH', hair: true, beard: true, wide: 1.38 },
  wemby: { spriteKey: 'WEMBY', skin: '#8a5a3c', skinD: '#5e3b26', jc: '#f4f4f6', jc2: '#d8d8de', trim: '#111111', side: '#8a8d93', sole: '#111111', shoeCol: '#1b1b1f', shoeBack: '#0e0e11', name: 'SPURS', num: '1', numc: '#111111', numo: '#c4ced4', hair: true, beard: 'trim', band: null, limbK: 0.92 },
  lal23: { spriteKey: 'LBFACE', skin: '#865435', skinD: '#5b3924', jc: '#2350c4', jc2: '#1b3f9c', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', name: 'PHILA', num: '23', numc: '#ffffff', numo: '#e02434', hair: false, beard: true, band: null, tattoo: true },
  shaq34: { spriteKey: 'SHAQ', skin: '#6b4228', skinD: '#43291a', jc: '#fdb927', jc2: '#d99a17', trim: '#552583', side: '#552583', sole: '#ffffff', shoeCol: '#1b1b1f', name: 'LAKERS', num: '34', numc: '#552583', numo: '#ffffff', hair: false, beard: 'trim', band: null, limbK: 1.12, wide: 1.1 },
  okc: { spriteKey: 'ROB', skin: '#b97a50', skinD: '#7f5236', jc: '#1d6fc4', jc2: '#165aa3', trim: '#ef6b2c', side: '#ef6b2c', sole: '#1d6fc4', shoeCol: '#ffffff', name: 'OKC', num: '21', numc: '#ffffff', numo: '#0c2f66', hair: false, beard: false, band: null },
  itc: { spriteKey: 'ITC', skin: '#7b4a2c', skinD: '#55321d', jc: '#2f8fdc', jc2: '#2373b4', trim: '#ffffff', side: '#ffffff', sole: '#111111', shoeCol: '#151518', shoeBack: '#0b0b0d', name: '', num: '4', numc: '#ffffff', numo: '#1b4f80', hair: false, beard: false, band: null, kneeSleeve: '#121214', sleeve: null },
  itb: { spriteKey: 'ITF', skin: '#7b4a2c', skinD: '#55321d', jc: '#0b7a3e', jc2: '#08602f', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#0b7a3e', name: 'BOSTON', num: '4', numc: '#ffffff', numo: '#0b5a2e', hair: false, beard: false, band: null },
  kyc: { spriteKey: 'KYRIE', skin: '#845433', skinD: '#593922', jc: '#0b7a3e', jc2: '#08602f', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', name: 'BOSTON', num: '11', numc: '#ffffff', numo: '#0b5a2e', hair: true, beard: true, band: null },
  itcav: { spriteKey: 'ITF_SD', skin: '#7b4a2c', skinD: '#55321d', jc: '#6f263d', jc2: '#4e1a2b', trim: '#ffb81c', side: '#ffb81c', sole: '#ffffff', name: 'CLEVELAND', num: '3', numc: '#ffb81c', numo: '#041e42', hair: false, beard: false, band: null },
  itsuit: { spriteKey: 'ITC', skin: '#7b4a2c', skinD: '#55321d', name: '', num: '', numc: '#22252e', numo: '#22252e', jc: '#23262f', jc2: '#1a1c23', trim: '#23262f', side: '#23262f', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', pinstripe: true, longSleeve: true, pants: true, pantsCol: '#23262f', noV: true, beard: false, band: null, hair: false },
  suitA: { skin: '#8a5a3c', skinD: '#5e3b26', name: '', num: '', numc: '#22252e', numo: '#22252e', jc: '#23262f', jc2: '#1a1c23', trim: '#23262f', side: '#23262f', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', pinstripe: true, longSleeve: true, pants: true, pantsCol: '#23262f', noV: true, beard: false, band: null, hair: true },
  suitB: { skin: '#d6a77f', skinD: '#a37a58', name: '', num: '', numc: '#22252e', numo: '#22252e', jc: '#23262f', jc2: '#1a1c23', trim: '#23262f', side: '#23262f', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', pinstripe: true, longSleeve: true, pants: true, pantsCol: '#23262f', noV: true, beard: false, band: null, hair: true },
  rkit: { spriteKey: 'RKIT', skin: '#7b4a2c', skinD: '#55321d', name: '', num: '', numc: '#6b6d74', numo: '#6b6d74', jc: '#6b6d74', jc2: '#5a5c63', trim: '#6b6d74', side: '#6b6d74', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#b9a9d6', longSleeve: true, pants: true, pantsCol: '#6b6d74', noV: true, beard: false, band: null, hair: false, sock: '#6b6d74', noRim: true },
  rkky: { spriteKey: 'RKKY', skin: '#845433', skinD: '#593922', name: '', num: '', numc: '#1e1f24', numo: '#1e1f24', jc: '#1e1f24', jc2: '#141519', trim: '#1e1f24', side: '#1e1f24', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#1f3a6b', longSleeve: true, pants: true, pantsCol: '#1e1f24', noV: true, beard: false, band: null, hair: false, sock: '#1e1f24', noRim: true, headK: 0.8 },
  rkkl: { spriteKey: 'RKKL', skin: '#c68a62', skinD: '#8f6043', name: '', num: '', numc: '#2a2c31', numo: '#2a2c31', jc: '#2a2c31', jc2: '#1f2125', trim: '#2a2c31', side: '#2a2c31', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#bfd6ea', tie: '#2a4f8c', longSleeve: true, pants: true, pantsCol: '#2a2c31', noV: true, beard: false, band: null, hair: false, sock: '#2a2c31', noRim: true, headK: 0.8 },
  rkbu: { spriteKey: 'RKBU', skin: '#6e4127', skinD: '#4a2b19', name: '', num: '', numc: '#c8986a', numo: '#c8986a', jc: '#c8986a', jc2: '#a87b52', trim: '#c8986a', side: '#c8986a', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#cfe0f5', tie: '#7a1f2b', longSleeve: true, pants: true, pantsCol: '#1d2440', noV: true, beard: false, band: null, hair: false, check: true, lapel: '#b08356', sock: '#1d2440', noRim: true, headK: 0.8 },
  rkka: { spriteKey: 'RKKA', skin: '#7a4a2d', skinD: '#52311e', name: '', num: '', numc: '#141417', numo: '#141417', jc: '#141417', jc2: '#0c0c0e', trim: '#141417', side: '#141417', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#0e0e10', longSleeve: true, pants: true, pantsCol: '#141417', noV: true, beard: false, band: null, hair: false, piping: true, square: true, sock: '#141417', noRim: true, headK: 0.8 },
  dad: { spriteKey: 'DAD', skin: '#7b4a2c', skinD: '#55321d', jc: '#a3a5aa', jc2: '#8c8e93', trim: '#a3a5aa', side: '#1f2d55', sole: '#e9eef2', shoeCol: '#1a1b1f', shoeBack: '#2ec4c0', name: 'USA', num: '', numc: '#1f2d55', numo: '#1f2d55', hair: false, beard: false, band: null, tee: true, teeCol: '#a3a5aa', noV: true, pants: true, pantsCol: '#1f2d55', sock: '#f2f2f2', tattoo: true },
  jbk: { spriteKey: 'RK', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, name: '', num: '', numc: '#c94a3a', numo: '#c94a3a', jc: '#c94a3a', jc2: '#a53a2d', trim: '#c94a3a', side: '#c94a3a', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#d9dce2', longSleeve: true, pants: true, pantsCol: '#2a2f3d', noV: true, sock: '#ffffff' },
  jbh: { spriteKey: 'RK', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, jc: '#5b1a2a', jc2: '#45131f', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#5b1a2a', name: 'TOMBALL', num: '22', numc: '#ffffff', numo: '#45131f', sock: '#ffffff' },
  jbm: { spriteKey: 'BL', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, jc: '#003366', jc2: '#00264d', trim: '#ffcc00', side: '#ffcc00', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#003366', name: 'MARQUETTE', num: '33', numc: '#ffcc00', numo: '#00264d', sock: '#ffffff' },
  jbb: { spriteKey: 'BL', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, jc: '#ce1141', jc2: '#a50d34', trim: '#111111', side: '#111111', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ce1141', name: 'BULLS', num: '21', numc: '#ffffff', numo: '#111111', sock: '#ffffff' },
  jbbs: { spriteKey: 'BLS', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, jc: '#ce1141', jc2: '#a50d34', trim: '#111111', side: '#111111', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#ce1141', name: 'BULLS', num: '21', numc: '#ffffff', numo: '#111111', sock: '#ffffff' },
  jbs: { spriteKey: 'BL', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, name: '', num: '', numc: '#1a1d2b', numo: '#1a1d2b', jc: '#1a1d2b', jc2: '#11131d', trim: '#1a1d2b', side: '#1a1d2b', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#ce1141', longSleeve: true, pants: true, pantsCol: '#1a1d2b', noV: true, sock: '#1a1d2b' },
  jbx: { spriteKey: 'JBX', skin: '#8a5636', skinD: '#5e3a22', hair: false, beard: false, band: null, jc: '#f4f4f4', jc2: '#d8d8d8', trim: '#98002e', side: '#98002e', sole: '#111111', shoeCol: '#111111', shoeBack: '#c9a646', name: 'HEAT', num: '22', numc: '#98002e', numo: '#111111', sock: '#111111', sleeve: '#111111' },
  mom: { skin: '#3a2a22', skinD: '#2a1e18', name: '', num: '', numc: '#6a4a7a', numo: '#6a4a7a', jc: '#6a4a7a', jc2: '#553b62', trim: '#6a4a7a', side: '#6a4a7a', sole: '#111111', shoeCol: '#2a2a2a', shoeBack: '#1a1a1a', longSleeve: true, pants: true, pantsCol: '#2a3448', noV: true, hair: true, beard: false, band: null, sock: '#2a2a2a' },
  boy: { skin: '#f0c4a0', skinD: '#c0957a', jc: '#3f7f3a', jc2: '#2f622c', trim: '#3f7f3a', side: '#3f7f3a', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#3f7f3a', name: '', num: '', numc: '#ffffff', numo: '#ffffff', hair: true, beard: false, band: null, tee: true, teeCol: '#3f7f3a', noV: true, sock: '#ffffff' },
  gi: { spriteKey: 'GI', skin: '#b06a40', skinD: '#7a4529', hair: false, beard: false, band: null, jc: '#f4f1e6', jc2: '#dcd6c4', trim: '#00471b', side: '#00471b', sole: '#111111', shoeCol: '#111111', shoeBack: '#0c0c0e', name: 'MILWAUKEE', num: '34', numc: '#00471b', numo: '#eee1c6', sock: '#111111', sleeve: '#111111', kneeSleeve: '#111111' },
  gik: { spriteKey: 'GI', skin: '#b06a40', skinD: '#7a4529', hair: false, beard: false, band: null, name: '', num: '', numc: '#2b6cb0', numo: '#2b6cb0', jc: '#2b6cb0', jc2: '#22568d', trim: '#2b6cb0', side: '#2b6cb0', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#cfd3da', tee: true, teeCol: '#2b6cb0', noV: true, sock: '#ffffff', pants: true, pantsCol: '#3a3f52' },
  gis: { spriteKey: 'GI', skin: '#b06a40', skinD: '#7a4529', hair: false, beard: false, band: null, name: '', num: '', numc: '#1a1d2b', numo: '#1a1d2b', jc: '#1a1d2b', jc2: '#11131d', trim: '#1a1d2b', side: '#1a1d2b', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#00471b', longSleeve: true, pants: true, pantsCol: '#1a1d2b', noV: true, sock: '#1a1d2b' },
  mj: { spriteKey: 'MJ', skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, jc: '#c8102e', jc2: '#8d0b20', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#111111', shoeBack: '#c8102e', name: 'BULLS', num: '23', numc: '#111111', numo: '#ffffff', sock: '#ffffff' },
  mjb: { spriteKey: 'MJ', skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, jc: '#eef0f4', jc2: '#cfd3dc', trim: '#1f3a73', side: '#1f3a73', sole: '#111111', shoeCol: '#111111', shoeBack: '#0c0c0e', name: 'BARONS', num: '45', numc: '#1f3a73', numo: '#c8102e', pants: true, pantsCol: '#e4e7ee', sock: '#1f3a73', cap: '#1f3a73', noV: true },
  mjs: { spriteKey: 'MJ', skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, name: '', num: '', numc: '#1a1d2b', numo: '#1a1d2b', jc: '#1a1d2b', jc2: '#11131d', trim: '#1a1d2b', side: '#1a1d2b', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#c8102e', longSleeve: true, pants: true, pantsCol: '#1a1d2b', noV: true, sock: '#1a1d2b' },
  mjy: { spriteKey: 'MJY', skin: '#7a4a2c', skinD: '#55321d', hair: false, beard: false, band: null, name: '', num: '', numc: '#2b6cb0', numo: '#2b6cb0', jc: '#2b6cb0', jc2: '#22568d', trim: '#2b6cb0', side: '#2b6cb0', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#cfd3da', tee: true, teeCol: '#2b6cb0', noV: true, sock: '#ffffff', pants: true, pantsCol: '#3a3f52' },
  pop: { skin: '#6b4228', skinD: '#43291a', hair: false, beard: false, band: null, name: '', num: '', numc: '#7a5a3a', numo: '#7a5a3a', jc: '#7a5a3a', jc2: '#5e442b', trim: '#7a5a3a', side: '#7a5a3a', sole: '#111111', shoeCol: '#2a2a2a', shoeBack: '#1a1a1a', longSleeve: true, pants: true, pantsCol: '#2a3448', noV: true, sock: '#2a2a2a', cap: '#c8102e' },
  jt: { spriteKey: 'JT', skin: '#9a6440', skinD: '#6b432a', hair: true, beard: 'trim', band: null, jc: '#007a33', jc2: '#005a26', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#007a33', name: 'CELTICS', num: '0', numc: '#ffffff', numo: '#003d1a', sock: '#ffffff', limbK: 1.06 },
  jts: { spriteKey: 'JT', skin: '#9a6440', skinD: '#6b432a', hair: true, beard: 'trim', band: null, name: '', num: '', numc: '#1a1d2b', numo: '#1a1d2b', jc: '#1a1d2b', jc2: '#11131d', trim: '#1a1d2b', side: '#1a1d2b', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', dsuit: true, shirt: '#ffffff', tie: '#007a33', longSleeve: true, pants: true, pantsCol: '#1a1d2b', noV: true, sock: '#1a1d2b' },
  jtk: { spriteKey: 'JTK', skin: '#9a6440', skinD: '#6b432a', hair: true, beard: false, band: null, name: '', num: '', numc: '#e0a526', numo: '#e0a526', jc: '#e0a526', jc2: '#bf8a17', trim: '#e0a526', side: '#e0a526', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#cfd3da', tee: true, teeCol: '#e0a526', noV: true, sock: '#ffffff', pants: true, pantsCol: '#3a3f52' },
  jtt: { spriteKey: 'JTT', skin: '#9a6440', skinD: '#6b432a', hair: true, beard: false, band: null, name: '', num: '', numc: '#ffffff', numo: '#ffffff', jc: '#2a3550', jc2: '#1f2840', trim: '#2a3550', side: '#2a3550', sole: '#111111', shoeCol: '#141416', shoeBack: '#0c0c0e', longSleeve: true, noV: true, shirt: '#ffffff', tie: '#b3202a', dsuit: true, pants: true, pantsCol: '#2a2f3d', sock: '#2a2f3d' },
  ma: { spriteKey: 'MA', skin: '#8a5636', skinD: '#5e3a22', name: '', num: '', numc: '#7a3b6a', numo: '#7a3b6a', jc: '#7a3b6a', jc2: '#5e2c52', trim: '#7a3b6a', side: '#7a3b6a', sole: '#111111', shoeCol: '#2a2a2a', shoeBack: '#1a1a1a', longSleeve: true, pants: true, pantsCol: '#2a3448', noV: true, hair: true, beard: false, band: null, sock: '#2a2a2a' },
  tch: { spriteKey: 'TCH', skin: '#f0c4a0', skinD: '#c0957a', name: '', num: '', numc: '#8a6a4a', numo: '#8a6a4a', jc: '#9a7a52', jc2: '#7e6242', trim: '#9a7a52', side: '#9a7a52', sole: '#111111', shoeCol: '#3a2a22', shoeBack: '#2a1e18', longSleeve: true, pants: true, pantsCol: '#4a4f5e', noV: true, hair: true, beard: false, band: null, sock: '#3a2a22', glasses: true },
  dw: { spriteKey: 'DW', skin: '#c08a62', skinD: '#8f6043', hair: false, beard: 'trim', band: null, jc: '#007a33', jc2: '#005a26', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', shoeCol: '#ffffff', shoeBack: '#007a33', name: 'CELTICS', num: '9', numc: '#ffffff', numo: '#003d1a', sock: '#ffffff' },
  kid: { skin: '#d9a57c', skinD: '#a9785a', hair: true, beard: false, band: null, name: '', num: '', numc: '#4a7ac0', numo: '#4a7ac0', jc: '#4a7ac0', jc2: '#3a62a0', trim: '#4a7ac0', side: '#4a7ac0', sole: '#ffffff', shoeCol: '#f2f2f2', shoeBack: '#cfd3da', tee: true, teeCol: '#4a7ac0', noV: true, sock: '#ffffff', pants: true, pantsCol: '#3a3f52' },
  def: { skin: '#8a5a3c', skinD: '#5e3b26', jc: '#1d428a', jc2: '#132d60', trim: '#ffffff', side: '#ffffff', sole: '#ffffff', name: '', num: '00', numc: '#ffffff', numo: '#111111', hair: false, beard: false, band: null },
};
'''
txt = txt.replace('  if (bp) ball(bp[0], bp[1], 36, T * 6);', '  if (bp) { if (o.item) o.item(bp[0], bp[1]); else ball(bp[0], bp[1], 36, T * 6); }')
txt = txt.replace('// ---------- KD rig ----------', looks + '// ---------- player rig (from the QA\'d KD rig) ----------')
open(os.path.join(HERE, '_rig.html'), 'w').write(txt)
shots = '\n'.join(open(os.path.join(HERE, f)).read() for f in ('shots_base.js', 'shots_helpers.js', 'shots.js'))
tail_txt = '\n'.join(tail)
tail_txt = tail_txt.replace('window.TOTAL = 67.6;', '')
_cap = open(os.path.join(HERE, 'caption.js')).read()
tail_txt = re.sub(r'const caption = .*\n', lambda m: _cap + '\n', tail_txt, count=1)
assert 'CHUNKS' in tail_txt.replace("txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18 })", "txt(w, 0, 0, 104, key ? C.gold : C.white, { stroke: 18, maxW: 860 })")
tail_txt = re.sub(r"  for \(const it of \[23\.9, 51\.0, 58\.7\]\).*\n", "", tail_txt)
tail_txt = re.sub(r"const NOCAP = new Set\(\[[^\]]*\]\);", "const NOCAP = new Set([]);", tail_txt)
tail_txt = re.sub(r"  if \(i === 0\) \{ slam\('HESI PULL-UP'.*\n", "", tail_txt)
tail_txt = tail_txt.replace('(KD|DURANT|GALACTUS|HESI|IMPOSSIBLE|TIMING|SLOW|PHYSICS|LATE|SWISH|PROBLEM|PLANET|ONCE|NEXT|38|28|FOUR|WORLDS)', '^(NOT|REALISTIC|BIG|MISTAKE|TIE|NBA|LAUGHED|CRYING|MOM|NEVER|FUNNY|FIFTEEN|YOUTUBE|MILLIONS|FORGOT|TEAMMATE|THREE|GOLDS|TITLE|2024|MILLION|DOLLARS|REALISTIC\\.\\.\\.)$')
# STYLE 1 (owner, Dec 10): Anton poster font + drop shadow for all on-screen text
txt = txt.replace("const font = (s, w = 900, it = 'italic ') => `${it}${w} ${s}px \"DejaVu Sans\", sans-serif`;", "const font = (s, w = 900, it = '') => `${s}px \"Anton\", \"DejaVu Sans\", sans-serif`;")
assert '"Anton"' in txt
txt = txt.replace("g.strokeStyle = '#000'; g.strokeText(s, x, y); g.shadowBlur = 0;", "g.strokeStyle = '#000'; if (!o.glow) { g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowOffsetX = fs * 0.05; g.shadowOffsetY = fs * 0.07; g.shadowBlur = fs * 0.05; } g.strokeText(s, x, y); g.shadowBlur = 0; g.shadowOffsetX = 0; g.shadowOffsetY = 0; g.shadowColor = 'transparent';")
assert 'fs * 0.07' in txt
html = txt + '\n' + measure + '\n' + shots + '\n' + tail_txt + '\n'
thumb = '''
const SIZES = { caseoh: 68, joe: 68, kreek: 69, algo: 62, jynxzi: 70, speed: 66, shaq: 85 };
window.renderCrew = () => { T = 2.4; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2a1a5e'; g.fillRect(0, 0, W, H); const ks = ['caseoh', 'joe', 'kreek', 'algo', 'jynxzi', 'speed', 'shaq']; const xs = [110, 260, 410, 560, 710, 850, 990]; ks.forEach((k, i) => { P6(k, xs[i], P.stand, { y: 1400, h: SIZES[k], noShadow: true, k: 0.95, smile: i % 2 === 0 }); txt(k.toUpperCase(), xs[i], 1470, 30, '#ffffff', { stroke: 0, maxW: 140 }); }); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, 1400, W, 2); return true; };
'''
html += thumb
html += "const JBX_FILE = '" + ('jb_face' if os.path.exists(os.path.join(HERE, 'jb_face.png')) else 'rk_face') + "'; "
html += "const SPR = [['JT','jt_face'],['JT_SM','jt_happy'],['JT_SD','jt_sad'],['JTK','jtk_face'],['JTK_SM','jtk_happy'],['JTK_SD','jtk_sad'],['JTT','jtt_face'],['JTT_SM','jtt_happy'],['JTT_SD','jtt_sad'],['MA','ma_face'],['MA_AN','ma_angry'],['TCH','tch_face'],['TCH_SD','tch_shock'],['DW','dw_face'],['DW_SM','dw_happy']]; const img = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; }); Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), ...SPR.map(([k, f]) => Promise.all([img('./' + f + '.png'), fetch('./' + f + '.json').then((r) => (r.ok ? r.json() : null)).catch(() => null)]).then(([im, m]) => { if (im && m) { window[k] = im; window[k + '_M'] = m; } }))]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + 0.6; buildShots(); window.ready = true; });\n</script></body></html>\n"
open(os.path.join(HERE, 'tt.html'), 'w').write(html)
print('built', len(html))
