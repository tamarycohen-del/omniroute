// ---------- What if CJ McCollum was pregnant? — shots (one voice line = one shot; times come from lines.json / words.json) ----------
let LINES = [], SH = [], CLIPS = [];
const GY = 1500, SCJ = 0.8 * 75 / 83;                       // CJ is 6'3" (rig is 6'11" at 0.8)
const RED = '#ff3b4a', GOLDL = '#fdb927', PINK = '#ff6fae', TEAL = '#2bb3a3', SKY = '#7fd4ff';
LOOK.coach = { skin: '#c99a76', skinD: '#9a6f50', jc: '#2a2a35', jc2: '#1b1b22', trim: '#ffffff', side: '#2a2a35', sole: '#111111', shoeCol: '#111111', name: 'COACH', num: '', numc: '#ffffff', numo: '#111111', hair: true, beard: false, band: null };
const ss = (i) => (i === 0 ? 0 : LINES[i].s);
const wt = (i, re, nth = 0, dflt = 0) => { const a = LINES[i].s - 0.05, b = LINES[i + 1] ? LINES[i + 1].s : 1e9; const ri = new RegExp(re.source, 'i'); const m = WORDS.filter((w) => w.s >= a && w.s < b && ri.test(w.w)); const x = m[nth < 0 ? m.length + nth : nth]; return x ? x.s - ss(i) : dflt; };
const cj = (x, pose, o = {}) => player(x, GY, SCJ * (o.k || 1), pose, { look: LOOK.cj, ...o });
const who = (lk, x, pose, o = {}) => player(x, GY, 0.74 * (o.k || 1), pose, { look: LOOK[lk], noBall: true, ...o });
const arena = (k = 0) => { nebula(-k * 30, 0); glow(540, 900, 1000, '150,110,255', 0.2); glow(180, 1300, 600, '255,60,80', 0.16); glow(900, 1300, 600, '253,185,39', 0.08); };
const crowdBand = () => { g.fillStyle = '#0b0714'; g.fillRect(-1500, 840, 4200, 310); for (let i = 0; i < 420; i++) { const x = -1400 + hash(i * 3 + 1) * 3900, y = 860 + hash(i * 7 + 2) * 270, c = hash(i * 11 + 3); g.fillStyle = c < 0.35 ? 'rgba(208,32,47,0.55)' : c < 0.6 ? 'rgba(240,240,245,0.5)' : 'rgba(80,60,120,0.7)'; g.beginPath(); g.arc(x, y, 9 + hash(i + 5) * 9, 0, 7); g.fill(); } g.fillStyle = 'rgba(8,4,16,0.35)'; g.fillRect(-1500, 840, 4200, 310); };
const scene = (u, z = 1.0, fx = 540, fy = 1000) => { cam(z, fx, fy); arena(u); crowdBand(); court(540, GY + 60, 1900); };
const bigNum = (s, x, y, size, col, u, o = {}) => { if (u <= 0) return; const k = back(u / 0.3); g.save(); g.translate(x, y); g.scale(lerp(1.8, 1, clamp(k)), lerp(1.8, 1, clamp(k))); g.globalAlpha = clamp(u / 0.1); txt(s, 0, 0, size, col, { glow: col, ...o }); g.restore(); };
const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };
const pop = (u) => (u <= 0 ? 0 : clamp(back(u / 0.25), 0, 1.3));
// channel style: everything as big glowing text (same as the Rose / LeBron videos), no stickers or cards
const tcol = (c) => (c === '#ffffff' || c === '#1b1430' ? C.white : c);
const chip = (x, y, s, bg, fg, u, size = 52) => bigNum(s, x, y, size * 1.5, tcol(bg), u, { maxW: 980 });
const card = (x, y, label, num, u) => bigNum(label + ' ' + num, x, y, 130, GOLDL, u, { maxW: 980 });
const bubble = (x, y, s, col, u, size = 64) => bigNum('“' + s + '”', x, y, size * 1.35, tcol(col), u, { maxW: 980 });
const flash = (u, t0, a = 0.4, len = 0.1) => { if (u > t0 && u < t0 + len) { g.fillStyle = `rgba(255,255,255,${a * (1 - (u - t0) / len)})`; g.fillRect(0, 0, W, H); } };
const sparks = (x, y, t, n = 18, col = '255,214,90') => { if (t < 0 || t > 1) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = hash(i * 5 + 1) * 6.283, r = (60 + hash(i + 9) * 340) * ease(t); g.fillStyle = `rgba(${col},${1 - t})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + 120 * t * t, 7 * (1 - t) + 2, 0, 7); g.fill(); } g.restore(); };
const stink = (x, y, a) => { g.save(); g.globalAlpha = a; g.strokeStyle = '#7dff6a'; g.lineWidth = 9; g.lineCap = 'round'; for (let i = -1; i <= 1; i++) { g.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y - k * 14, xx = x + i * 46 + 12 * Math.sin(k * 0.9 + T * 6 + i); k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); };
const popcorn = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 14; i++) { g.fillStyle = i % 3 ? '#fff4c8' : '#ffe08a'; g.beginPath(); g.arc(-60 + hash(i + 2) * 120, -100 - hash(i + 7) * 40, 22, 0, 7); g.fill(); } g.beginPath(); g.moveTo(-80, -100); g.lineTo(80, -100); g.lineTo(60, 80); g.lineTo(-60, 80); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.save(); g.clip(); g.fillStyle = '#e8253a'; for (let i = -3; i < 4; i += 2) g.fillRect(i * 22, -110, 22, 200); g.restore(); g.restore(); };
const jar = (x, y, s, body, lid, label) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = body; rrect(-70, -90, 140, 190, 26); g.fill(); g.fillStyle = lid; rrect(-78, -118, 156, 40, 12); g.fill(); g.fillStyle = '#fff6e8'; rrect(-52, -20, 104, 60, 10); g.fill(); g.fillStyle = '#1b1430'; g.font = font(26, 900, ''); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 0, 12); g.restore(); };
const cone = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#d99a4e'; g.beginPath(); g.moveTo(-60, -20); g.lineTo(60, -20); g.lineTo(0, 140); g.closePath(); g.fill(); g.strokeStyle = '#a86e2e'; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 24 - 30, -20); g.lineTo(i * 24 + 30, 80); g.stroke(); } g.fillStyle = '#ffb3d1'; g.beginPath(); g.arc(-28, -40, 44, 0, 7); g.arc(28, -40, 44, 0, 7); g.arc(0, -84, 46, 0, 7); g.fill(); g.restore(); };
const board = (x, y, w, h, title, u) => { if (u <= 0) return; g.save(); g.translate(x, y); const k = pop(u); g.scale(k, k); g.fillStyle = '#5b3a1e'; rrect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 18); g.fill(); g.fillStyle = '#f7f7f2'; rrect(-w / 2, -h / 2, w, h, 10); g.fill(); g.fillStyle = '#1b1430'; g.font = font(40, 900, ''); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, 0, -h / 2 + 40); g.restore(); };
const baby = (x, y, s, mouth = 0) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#bfe3ff'; g.beginPath(); g.ellipse(0, 60, 150, 190, 0, 0, 7); g.fill(); g.fillStyle = '#9fd0f5'; g.beginPath(); g.ellipse(0, 120, 120, 110, 0, 0, 7); g.fill();
  g.fillStyle = '#7a4a30'; g.beginPath(); g.arc(0, -50, 92, 0, 7); g.fill(); g.fillStyle = '#2a170d'; g.beginPath(); g.arc(-30, -60, 10, 0, 7); g.arc(30, -60, 10, 0, 7); g.fill(); g.strokeStyle = '#2a170d'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); if (mouth > 0) g.ellipse(0, -14, 16, 10 + 10 * mouth, 0, 0, 7); else g.arc(0, -24, 22, 0.2, Math.PI - 0.2); g.stroke(); g.beginPath(); g.moveTo(-8, -140); g.quadraticCurveTo(10, -158, 20, -138); g.stroke();
  g.fillStyle = '#d0202f'; rrect(-55, 50, 110, 100, 16); g.fill(); g.fillStyle = '#fff'; g.font = font(70, 900, ''); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3', 0, 104); g.restore(); };
const face = (x, y, r, c, open) => { g.fillStyle = c; g.beginPath(); g.arc(x, y + r * 1.5, r * 1.2, Math.PI, 0); g.fill(); g.fillStyle = '#c98b62'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.15, r * 0.25, 0, 7); g.arc(x + r * 0.35, y - r * 0.15, r * 0.25, 0, 7); g.fill(); g.fillStyle = '#1b1430'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.15, r * 0.1, 0, 7); g.arc(x + r * 0.35, y - r * 0.15, r * 0.1, 0, 7); g.fill(); g.fillStyle = '#3a1010'; g.beginPath(); g.ellipse(x, y + r * 0.45, r * 0.22, r * 0.18 + r * 0.2 * open, 0, 0, 7); g.fill(); };
const POSE = { shoot: { ...P.shoot }, hold: { lean: 0.0, sh: [0.5, 0.7], el: [-1.6, -1.6], hip: [0.05, -0.05], kn: [-0.05, -0.05], head: 0 }, look: { lean: 0.12, sh: [0.3, 0.4], el: [-1.4, -1.5], hip: [0.05, -0.05], kn: [-0.05, -0.05], head: 0.45 }, panic: { lean: -0.05, sh: [2.6, 2.4], el: [-0.6, -0.7], hip: [0.1, -0.1], kn: [-0.1, -0.1], head: -0.1 }, guard: { lean: 0.05, sh: [-1.7, 1.7], el: [-1.0, 1.0], hip: [-0.3, 0.3], kn: [-0.5, -0.5], head: 0 } };

const buildShots = () => {
  const S = [];
  // 0 hook: the belly pops out on "pregnant"
  S.push((u, d) => { const a = wt(0, /^what/, 0, 0.05), b = wt(0, /^(cj|mccollum)/, 0, 0.5), c = wt(0, /^pregnant/, 0, 1.4); const bl = u < c ? 0 : 0.85 * clamp(back((u - c) / 0.35), 0, 1.25);
    g.save(); if (u > c && u < c + 0.25) shake(8); scene(u, lerp(1.0, 1.08, ease(u / d))); cj(540, u < c ? P.stand : mixP(P.stand, POSE.look, ease((u - c) / 0.3)), { k: 1.15, belly: bl }); g.restore(); sparks(600, 1180, (u - c) / 0.8, 20, '255,140,200');
    bigNum('WHAT IF', 540, 210, 150, C.white, u - a + 0.2); bigNum('CJ McCOLLUM', 540, 350, 110, RED, u - b, { maxW: 980 }); bigNum('WAS PREGNANT?', 540, 480, 100, GOLDL, u - c, { maxW: 980 }); flash(u, c, 0.3, 0.12); });
  // 1 month one: nobody can tell; still hitting step-backs
  S.push((u, d) => { const tN = wt(1, /^nobody/, 0, 1.0), tS = wt(1, /^(step|cooking)/, 0, 2.6); const sb = ease(clamp((u - tS) / 0.35)), up = clamp((u - tS - 0.35) / 0.5), jmp = Math.sin(clamp(up) * Math.PI);
    g.save(); scene(u); who('def', 470 - 30 * sb, POSE.guard, { k: 1.0, flip: false }); const x = 560 + 170 * sb; const pose = u < tS ? mixP(P.dribA, P.dribB, Math.abs(Math.sin(T * 5))) : up <= 0 ? P.dribA : P.shoot;
    cj(x, pose, { k: 1.1, belly: 0.05, flip: true, bspeed: 7, jump: 130 * jmp, holdBall: up > 0 && up < 0.5, noBall: up >= 0.5 });
    if (up >= 0.5) { const k = clamp((u - tS - 0.6) / 0.8); ball(lerp(x - 40, 120, k), 900 - Math.sin(k * Math.PI) * 500 - 200 * k, 36, T * 8); } g.restore();
    card(540, 230, 'MONTH', '1', u - 0.05); chip(540, 450, 'NOBODY CAN TELL', '#ffffff', '#1b1430', u - tN); chip(540, 560, 'STEP-BACK ✓', GOLDL, '#1b1430', u - tS - 0.9); });
  // 2 the popcorn smell: he sprints to the bench
  S.push((u, d) => { const tP = wt(2, /^popcorn/, 0, 2.0), tB = wt(2, /^(sprints|bench)/, 0, 3.4); const run = ease(clamp((u - tB) / 0.6));
    g.save(); scene(u); popcorn(850, 1180, 1.0); const x = lerp(480, 1300, run); const dr = (i) => cj(x - i * 70, mixP(P.drive, P.dribA, 0.3), { k: 1.1, belly: 0.12, noBall: true }); if (u > tB) ghost(dr, 3); else cj(480, P.stand, { k: 1.1, belly: 0.12 }); if (u > tP && u < tB + 0.3) stink(lerp(780, 480, clamp((u - tP) / 0.6)), 700, clamp((u - tP) / 0.3)); g.restore();
    chip(540, 260, 'ONE PROBLEM', '#ffffff', '#1b1430', u - 0.2); chip(540, 380, 'POPCORN SMELL', '#7dff6a', '#1b1430', u - tP); bigNum('BRB!', 540, 560, 140, PINK, u - tB - 0.2); speedLines(540, 1000, u > tB ? 0.15 : 0, 40); });
  // 3 month four: the cravings
  S.push((u, d) => { const tC = wt(3, /^cravings/, 0, 1.0), tP = wt(3, /^pickles/, 0, 1.9), tI = wt(3, /^ice/, 0, 2.5), tT = wt(3, /^timeout/, 0, 3.4);
    g.save(); scene(u); cj(540, POSE.hold, { k: 1.1, belly: 0.35 }); g.restore(); card(540, 230, 'MONTH', '4', u - 0.05); chip(540, 450, 'THE CRAVINGS', GOLDL, '#1b1430', u - tC);
    if (u > tP) { const k = pop(u - tP); jar(220, 800 - 10 * Math.sin(T * 3), 1.0 * k, '#6fbf3a', '#2f6b17', 'PICKLES'); } if (u > tI) { const k = pop(u - tI); cone(860, 800 - 10 * Math.sin(T * 3 + 1), 1.0 * k); } chip(540, 560, 'TIMEOUT SNACK', '#ffffff', '#1b1430', u - tT); });
  // 4 the coach draws a play, CJ draws a snack list
  S.push((u, d) => { const tC = wt(4, /^coach/, 0, 0.2), tJ = wt(4, /^cj/, 0, 1.8); g.save(); scene(u); who('coach', 280, P.stand, { k: 1.0 }); cj(790, POSE.hold, { k: 1.1, belly: 0.45, flip: true }); g.restore();
    board(280, 420, 440, 420, 'THE PLAY', u - tC); if (u > tC + 0.2) { g.save(); g.strokeStyle = '#1b1430'; g.lineWidth = 7; g.font = font(48, 900, ''); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b1430'; [[170, 380, 'X'], [260, 500, 'O'], [380, 400, 'X'], [330, 560, 'O']].forEach(([a, b, c], i) => { if (u > tC + 0.3 + i * 0.15) g.fillText(c, a, b); }); const k = clamp((u - tC - 0.8) / 0.6); g.beginPath(); g.moveTo(170, 420); g.quadraticCurveTo(260, 460, lerp(170, 380, k), lerp(420, 440, k)); g.stroke(); g.restore(); }
    board(800, 420, 440, 420, 'SNACK LIST', u - tJ); const items = ['PICKLES', 'ICE CREAM', 'HOT SAUCE', 'MORE PICKLES']; g.save(); g.fillStyle = '#d0202f'; g.font = font(40, 900, ''); g.textAlign = 'left'; g.textBaseline = 'middle'; items.forEach((s, i) => { if (u > tJ + 0.4 + i * 0.35) g.fillText('• ' + s, 610, 370 + i * 64); }); g.restore(); });
  // 5 month six: the baby kicks on every free throw, and he still makes them
  S.push((u, d) => { const tK = wt(5, /^kick/, 0, 1.2), tF = wt(5, /^free/, 0, 2.4), tM = wt(5, /^(somehow|makes)/, 0, 4.4); const per = 1.15, n = u < tF ? -1 : Math.floor((u - tF) / per), ph = u < tF ? -1 : ((u - tF) % per) / per;
    const shooting = ph >= 0 && ph < 0.55; const jmp = shooting ? Math.sin(clamp(ph / 0.55) * Math.PI) : 0;
    g.save(); scene(u); cj(540, shooting ? P.shoot : POSE.hold, { k: 1.1, belly: 0.6, jump: 40 * jmp, holdBall: shooting && ph < 0.3, noBall: true }); if (ph >= 0.3) { const k = clamp((ph - 0.3) / 0.6); ball(lerp(560, 640, k), 820 - Math.sin(k * Math.PI) * 320 - 500 * k, 36, T * 8); } g.restore();
    card(540, 230, 'MONTH', '6', u - 0.05); chip(540, 450, 'THE BABY KICKS', PINK, '#ffffff', u - tK);
    if (ph >= 0.1 && ph < 0.5) { const k = pop((ph - 0.1) * per); g.save(); g.translate(700, 1060); g.scale(k, k); txt('KICK!', 0, 0, 80, GOLDL, { glow: GOLDL, stroke: 10 }); g.restore(); }
    if (n >= 0) chip(540, 560, `FREE THROWS ${n + 1}/${n + 1}`, '#ffffff', '#1b1430', 1, 40); chip(540, 670, 'STILL 100%', '#7dff6a', '#1b1430', u - tM); });
  // 6 month eight: can't see his shoes; nobody can get around him
  S.push((u, d) => { const tS = wt(6, /^(see|shoes)/, 0, 1.2), tN = wt(6, /^nobody/, 0, 2.8); const hit = u > tN ? Math.abs(Math.sin((u - tN) * 5)) : 0;
    g.save(); scene(u); cj(540, u < tN ? POSE.look : POSE.hold, { k: 1.1, belly: 1.0 }); if (u > tN) { who('def', 150 + 50 * hit, P.drive, { k: 1.0 }); who('def', 970 - 50 * hit, P.drive, { k: 1.0, flip: true }); } g.restore();
    card(540, 230, 'MONTH', '8', u - 0.05); bubble(540, 470, 'WHERE ARE MY SHOES?', '#1b1430', u - tS, 56); chip(540, 620, 'NOBODY GETS AROUND HIM', GOLDL, '#1b1430', u - tN - 0.3, 40); });
  // 7 game seven, the free throw line, his water breaks
  S.push((u, d) => { const tG = wt(7, /^game/, 0, 0.4), tL = wt(7, /^line/, 0, 3.2), tW = wt(7, /^water/, 0, 4.4); const wk = clamp((u - tW) / 1.2);
    g.save(); if (u > tW && u < tW + 0.3) shake(10); scene(u, u < tW ? lerp(1.0, 1.12, ease(u / Math.max(0.1, tW))) : 1.12 + 0.1 * ease(wk), 540, 1050); if (u > tW) { g.fillStyle = 'rgba(127,212,255,0.75)'; g.beginPath(); g.ellipse(540, GY + 4, 40 + 200 * ease(wk), 10 + 16 * ease(wk), 0, 0, 7); g.fill(); for (let i = 0; i < 10; i++) { const k = ((u - tW) * 1.6 + hash(i)) % 1; g.fillStyle = SKY; g.beginPath(); g.ellipse(480 + hash(i + 3) * 120, 1180 + k * 300, 7, 12, 0, 0, 7); g.fill(); } }
    cj(540, u < tW ? POSE.hold : POSE.panic, { k: 1.1, belly: 1.0, holdBall: u < tW }); if (u >= tW) ball(700 + 200 * clamp((u - tW) / 1.0), GY - 36 - 120 * Math.abs(Math.sin((u - tW) * 6)) * (1 - clamp((u - tW) / 1.2)), 36, T * 6); g.restore();
    chip(540, 230, 'GAME 7 · 0:10 LEFT', '#ffffff', '#1b1430', u - tG, 46); chip(540, 350, 'FREE THROW LINE', GOLDL, '#1b1430', u - tL, 40); chip(540, 470, 'WATER BROKE', SKY, '#1b1430', u - tW - 0.1, 56); flash(u, tW, 0.3, 0.12); });
  // 8 the arena panics, the ref drops his whistle, the mascot faints
  S.push((u, d) => { const tR = wt(8, /^ref/, 0, 1.4), tM = wt(8, /^(mascot|faints)/, 0, 2.8); const fall = ease(clamp((u - tM - 0.2) / 0.5));
    g.save(); scene(u); who('ref', 150, POSE.panic, { k: 1.0, flip: true }); if (u > tR) { const k = clamp((u - tR) / 0.6); g.fillStyle = '#c9ccd3'; g.beginPath(); g.ellipse(250, lerp(800, GY - 12, k * k), 22, 14, 0, 0, 7); g.fill(); }
    cj(420, POSE.hold, { k: 1.1, belly: 1.0 }); g.save(); g.translate(730 - 340 * fall, GY + 10 * fall); g.rotate(fall * 1.45); g.translate(-730, -GY); who('mascot', 730, mixP(POSE.panic, { lean: 0.05, sh: [3.1, 2.95], el: [-0.05, -0.1], hip: [0.1, -0.1], kn: [-0.1, -0.1], head: 0 }, fall), { k: 1.0, noShadow: fall > 0.1 }); g.restore(); g.restore();
    for (let i = 0; i < 9; i++) face(120 + i * 105, 650 + 14 * Math.abs(Math.sin(T * 9 + i)), 34, ['#3a5bd9', '#d0202f', '#2bb3a3', '#8a4fd9'][i % 4], 1); bigNum('*PANIC*', 540, 300, 140, C.white, u - 0.1); chip(540, 450, 'WHISTLE: DROPPED', '#ffffff', '#1b1430', u - tR, 40); chip(540, 540, 'HARRY THE HAWK: DOWN', GOLDL, '#1b1430', u - tM - 0.3, 40); });
  // 9 the nurse runs on: "Push, CJ!" "I'm trying!"
  S.push((u, d) => { const tN = wt(9, /^nurse/, 0, 0.4), tP = wt(9, /^push/, 0, 1.8), tT = wt(9, /^(trying|i'm|im)/, 0, 2.8); const run = ease(clamp((u - tN) / 0.8));
    g.save(); scene(u); cj(330, POSE.hold, { k: 1.1, belly: 1.0 }); const nx = lerp(1300, 800, run); if (run < 1) ghost((i) => who('nurse', nx + i * 60, P.drive, { k: 1.0, flip: true }), 3); else who('nurse', 800, P.stand, { k: 1.0, flip: true }); g.restore();
    chip(540, 260, 'NURSE ON THE COURT', TEAL, '#ffffff', u - tN - 0.3, 44); bubble(540, 420, 'PUSH, CJ!', TEAL, u - tP, 76); bubble(540, 560, "I'M TRYING!", '#ff3b4a', u - tT, 70); });
  // 10 ten minutes later: it's a boy
  S.push((u, d) => { const tB = wt(10, /^boy/, 0, 2.2), tW = wt(10, /^(seven|pounds)/, 0, 3.0); g.save(); cam(1.0, 540, 1000); arena(u); glow(540, 1000, 700, '127,212,255', 0.3); g.restore();
    chip(540, 250, '10 MINUTES LATER…', '#ffffff', '#1b1430', u - 0.1, 44); const k = pop(u - 0.5); g.save(); g.translate(540, 1000 - 14 * Math.sin(T * 2.5)); g.scale(k, k); baby(0, 0, 1.6); g.restore(); sparks(540, 900, (u - tB) / 1.0, 26, '127,212,255');
    chip(540, 420, "IT'S A BOY!", SKY, '#1b1430', u - tB, 60); chip(540, 1440, '7 LBS 3 OZ', '#ffffff', '#1b1430', u - tW, 48); });
  // 11 his first word: "Step-back."
  S.push((u, d) => { const tS = wt(11, /^step/, 0, 1.6); g.save(); cam(1.0, 540, 1000); arena(u); glow(540, 1000, 700, '253,185,39', 0.3); g.restore(); g.save(); g.translate(540, 1000 - 14 * Math.sin(T * 2.5)); baby(0, 0, 1.6, u > tS && u < tS + 0.8 ? 1 : 0); g.restore();
    chip(540, 250, 'FIRST WORD?', '#ffffff', '#1b1430', u - 0.1, 48); bubble(540, 520, 'STEP-BACK.', '#d0202f', u - tS, 90); sparks(540, 520, (u - tS) / 1.0, 22); if (u > d - 0.35) { g.fillStyle = `rgba(4,3,12,${clamp((u - (d - 0.35)) / 0.3)})`; g.fillRect(0, 0, W, H); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
