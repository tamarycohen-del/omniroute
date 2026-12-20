// Kobe 81 — 15 shots, one per narration line (approved script v8, kobe-81/script.md). Voice: the approved Clancy take (voice_clancy.py).
// Owner rules: action from frame 1, big glowing hook title only at the start, no end card. Kobe wears #8 (his number in 2006).
const MONT = 0.6;
let DRAWN = []; { const ft = g.fillText.bind(g); g.fillText = (t, x, y, m) => { DRAWN.push(String(t).toUpperCase()); return m === undefined ? ft(t, x, y) : ft(t, x, y, m); }; }
const flash = (v, a = 0.85, len = 0.12) => { if (v >= 0 && v < len) { g.fillStyle = `rgba(255,255,255,${a * (1 - v / len)})`; g.fillRect(0, 0, W, H); } };
const glowT = (t, y, sz, col = '#ffd23f', u = 0, x = 540) => { g.save(); g.font = anton(sz); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.shadowColor = 'rgba(253,185,39,1)'; for (const b of [110, 80, 55, 35, 18]) { g.shadowBlur = b * (0.85 + 0.15 * Math.sin(u * 5)); g.fillText(t, x, y); } g.restore(); };
const board = (y, l, r, ls, rs, tag, a = 1, hi = '') => { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,10,20,0.9)'; g.beginPath(); g.roundRect(120, y - 120, 840, 240, 26); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 6; g.stroke(); g.restore();
  st1(tag, 540, y - 70, 44, '#c9d1e0', { a }); st1(l, 300, y - 5, 54, GOLD, { a }); st1(r, 780, y - 5, 54, '#ff5a6e', { a }); st1(String(ls), 300, y + 70, 90, hi === 'l' ? GOLD : '#ffffff', { a }); st1(String(rs), 780, y + 70, 90, hi === 'r' ? '#ff5a6e' : '#ffffff', { a }); st1('—', 540, y + 70, 70, '#666', { a }); };
const ptsCount = (n, y, u, sz = 260, col = GOLD) => { const p = 1 + 0.25 * clamp(1 - u / 0.15); g.save(); g.translate(540, y); g.scale(p, p); glowT(String(n), 0, sz, col, u, 0); st1(String(n), 0, 0, sz, col); g.restore(); st1('POINTS', 540, y + sz * 0.62, 56, '#ffffff'); };
const spot = (x, a) => { g.save(); g.globalAlpha = a; const q = g.createLinearGradient(x, -200, x, 1900); q.addColorStop(0, 'rgba(255,240,200,0.55)'); q.addColorStop(1, 'rgba(255,240,200,0.05)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - 60, -200); g.lineTo(x + 60, -200); g.lineTo(x + 330, 1900); g.lineTo(x - 330, 1900); g.fill(); g.restore(); };
const dimAll = (a) => { if (a > 0) { g.fillStyle = `rgba(5,3,12,${a})`; g.fillRect(-400, -400, W + 800, H + 800); } };
const jerseySil = (x, y, s, num, col, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(-110, -190); g.lineTo(-50, -190); g.quadraticCurveTo(0, -150, 50, -190); g.lineTo(110, -190); g.lineTo(150, -110); g.lineTo(110, -90); g.lineTo(110, 190); g.lineTo(-110, 190); g.lineTo(-110, -90); g.lineTo(-150, -110); g.closePath(); g.fill(); g.restore(); st1(num, x, y + 20 * s, 150 * s, '#ffffff', { a }); };
const xMark = (x, y, u, s = 1) => { if (u <= 0) return; const k = clamp(u / 0.15); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#ff2a2a'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(-120, -120); g.lineTo(-120 + 240 * k, -120 + 240 * k); if (k > 0.5) { const k2 = (k - 0.5) * 2; g.moveTo(120, -120); g.lineTo(120 - 240 * k2, -120 + 240 * k2); } g.stroke(); g.restore(); };
const dribble = (u) => (Math.floor(u * 4) % 2 ? P.dribA : P.dribB);
const S = [
  // 0 "Kobe's team was losing by 18. So he decided… to do it alone."
  (u, d) => { const tA = WT(/^alone/, 0) ?? d * 0.85, al = clamp((u - tA + 0.3) / 0.5); g.save(); cam(zoomIn(u, 1.08, 1.0, d), 540, 1300); celArena(u, { jump: 0.2, flash: 0.4 }); dimAll(0.55 * al);
    g.globalAlpha = 1 - al; cur(180, 1790, 0.8, LOOK.lo, null, 'sad'); cur(900, 1790, 0.8, LOOK.sp, null, 'sad', { flip: true }); g.globalAlpha = 1; if (al > 0) spot(540, al); cur(540, 1840, 1.0, LOOK.kb, dribble(u), u > tA ? 'neu' : 'sad', { ball: true }); g.restore(); flash(u - tA, 0.5);
    glowT('DOWN 18', 220, 150, '#ffd23f', u); pop('DOWN 18', 540, 220, 150, '#ffd23f', u + 0.3); if (u > tA - 0.2) { glowT('SO HE WENT ALONE', 370, 96, '#ffffff', u); pop('SO HE WENT ALONE', 540, 370, 96, '#ffffff', u - tA + 0.2); } },
  // 1 "And what happened next had only happened once in NBA history."
  (u, d) => { const tO = WT(/^once/, 1) ?? d * 0.55; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1100); navyBg('#1c1233', '#05030b');
    // owner: the years run through NBA history and stop on 2006 (slot-style roll, fast then slow)
    const k = clamp(u / Math.max(0.5, tO - 0.15)), yv = 1946 + 60 * (1 - Math.pow(1 - k, 3)), base = Math.floor(yv), fr = yv - base, landed = k >= 1;
    glow(540, 900, 650, '253,185,39', 0.15 + 0.35 * (landed ? Math.max(0.4, 1 - (u - tO + 0.15) / 0.6) : 0));
    g.fillStyle = '#0b0714'; g.beginPath(); g.roundRect(150, 730, 780, 340, 30); g.fill(); g.strokeStyle = GOLD; g.lineWidth = landed ? 10 : 6; g.stroke();
    g.save(); g.beginPath(); g.roundRect(150, 730, 780, 340, 30); g.clip(); const RH = 330;
    if (landed) { const p = 1 + 0.12 * Math.pow(clamp(1 - (u - tO + 0.15) / 0.25), 2); g.save(); g.translate(540, 905); g.scale(p, p); glowT('2006', 0, 280, GOLD, u, 0); st1('2006', 0, 0, 280, GOLD); g.restore(); }
    else { const a = 1 - Math.min(1, (1 - k) * 0.4); st1(String(base), 540, 905 - fr * RH, 280, '#ffffff', { a }); st1(String(base + 1), 540, 905 + (1 - fr) * RH, 280, '#ffffff', { a }); }
    const sh = g.createLinearGradient(0, 730, 0, 1070); sh.addColorStop(0, 'rgba(11,7,20,0.95)'); sh.addColorStop(0.25, 'rgba(11,7,20,0)'); sh.addColorStop(0.75, 'rgba(11,7,20,0)'); sh.addColorStop(1, 'rgba(11,7,20,0.95)'); g.fillStyle = sh; g.fillRect(150, 730, 780, 340); g.restore();
    // timeline under the board fills 1946 -> 2006
    g.fillStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.roundRect(170, 1120, 740, 18, 9); g.fill(); g.fillStyle = GOLD; g.beginPath(); g.roundRect(170, 1120, 740 * (yv - 1946) / 60, 18, 9); g.fill(); st1('1946', 200, 1180, 44, '#9a9ab0'); st1('2006', 880, 1180, 44, landed ? GOLD : '#9a9ab0');
    g.restore();
    pop('NBA HISTORY', 540, 240, 120, '#ffffff', u - 0.02); if (u > tO) stamp(540, 460, 'ONLY ONCE', u - tO, 110, GOLD); },
  // 2 "Not Jordan. Not LeBron. Nobody… except one man."
  (u, d) => { const tJ = WT(/^jordan/, 2) ?? d * 0.1, tL = WT(/^lebron/, 2) ?? d * 0.3, tN = WT(/^nobody/, 2) ?? d * 0.55, tE = WT(/^except/, 2) ?? d * 0.75; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1100); navyBg('#140c1e', '#030205');
    { const aJ = clamp((u - tJ + 0.1) / 0.2), aL = clamp((u - tL + 0.1) / 0.2);
      if (aJ > 0) { g.save(); g.globalAlpha = aJ; cur(260, 1380, 0.62, LOOK.mjb, P.stand, u > tJ + 0.35 ? 'sad' : 'neu'); g.restore(); st1('JORDAN', 260, 1450, 64, '#ffffff', { a: clamp((u - tJ) / 0.2) }); xMark(260, 960, u - tJ - 0.35, 1.3); }
      if (aL > 0) { g.save(); g.globalAlpha = aL; cur(820, 1380, 0.62, LOOK.lbc, P.stand, 'neu', { flip: true }); g.restore(); st1('LEBRON', 820, 1450, 64, '#ffffff', { a: clamp((u - tL) / 0.2) }); xMark(820, 960, u - tL - 0.35, 1.3); }
      if (u > tN) dimAll(0.7 * clamp((u - tN) / 0.3)); }
    if (u > tE - 0.1) { const aK = clamp((u - tE) / 0.4); spot(540, clamp((u - tE + 0.1) / 0.3)); g.save(); g.globalAlpha = aK; cur(540, 1760, 0.72, LOOK.kb, P.stand, 'neu'); g.restore(); } g.restore();
    if (u > tN) pop('NOBODY', 540, 260, 140, '#ffffff', u - tN); },
  // 3 "January 2006. The Lakers, at home, against the Raptors."
  (u, d) => { const tR = WT(/^raptors/, 3) ?? d * 0.8; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1300); celArena(u, { jump: 0.4, flash: 0.6 }); cur(380, 1800, 0.95, LOOK.kb, P.hesi, 'neu'); const tA = WT(/^against/, 3) ?? tR - 0.5, aB = clamp((u - tA + 0.1) / 0.25); if (aB > 0) { g.save(); g.translate((1 - ease(aB)) * 500, 0); cur(720, 1800, 0.95, LOOK.cb, P.hesi, 'neu', { flip: true }); g.restore(); } g.restore(); if (aB > 0) st1('CHRIS BOSH', 720, 1250, 60, '#ffffff', { a: aB });
    pop('JANUARY 2006', 540, 230, 120, '#ffffff', u - 0.02); if (u > tR - 0.3) board(500, 'LAKERS', 'RAPTORS', 0, 0, 'STAPLES CENTER', clamp((u - tR + 0.3) / 0.25)); },
  // 4 "At halftime, Kobe had 26 points… and they were still losing."
  (u, d) => { const t26 = WT(/^26/, 4) ?? d * 0.35, tL = WT(/^losing/, 4) ?? d * 0.85; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1300); celArena(u, { jump: 0.1, flash: 0.2 }); cur(540, 1850, 1.0, LOOK.kb, null, u > tL ? 'sad' : 'neu'); g.restore();
    board(380, 'LAKERS', 'RAPTORS', 49, 63, 'HALFTIME', 1, 'r'); if (u > t26) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(330, 560, 420, 200); st1('KOBE: 26', 540, 660, 110, GOLD); } if (u > tL) stamp(540, 860, 'STILL LOSING', u - tL, 96, '#ff4d4d'); },
  // 5 "So he kept shooting."
  (u, d) => { g.save(); cam(zoomIn(u, 1.05, 1.12, d), 600, 1250); celArena(u, { jump: 1.2, flash: 1.2 }); shootLoop(u + 0.2, LOOK.kb, 0.7, { def: LOOK.cb }); g.restore(); pop('HE KEPT SHOOTING', 540, 240, 104, '#ffffff', u - 0.02); },
  // 6 "Thirty points. Forty. Fifty."
  (u, d) => { const t3 = WT(/^thirty/, 6) ?? 0, t4 = WT(/^forty/, 6) ?? d * 0.4, t5 = WT(/^fifty/, 6) ?? d * 0.7, n = u < t4 ? 30 : u < t5 ? 40 : 50, v = u < t4 ? u - t3 : u < t5 ? u - t4 : u - t5;
    g.save(); if (v < 0.2) shake(10 * (1 - v / 0.2)); cam(1.0 + 0.05 * clamp(u / d), 540, 1200); celArena(u, { jump: 1.6, flash: 1.6 }); shootLoop(v + 0.25, LOOK.kb, 0.75, { def: LOOK.cb }); g.restore(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 180, W, 500); ptsCount(n, 380, v); flash(v, 0.35, 0.08); },
  // 7 "In the third quarter alone, he scored 27."
  (u, d) => { const t27 = WT(/^27/, 7) ?? d * 0.75; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1200); celArena(u, { jump: 1.0, flash: 1.0 }); cur(540, 1860, 1.0, LOOK.kb, P.flex, 'hap'); g.restore();
    pop('3RD QUARTER', 540, 240, 120, '#ffffff', u - 0.02); if (u > t27) { ptsCount(27, 560, u - t27, 230); } },
  // 8 "But he didn't stop."
  (u, d) => { g.save(); cam(lerp(1.0, 1.25, ease(clamp(u / d))), 540, 1200); celArena(u, { jump: 0.5, flash: 0.8 }); dimAll(0.35); spot(540, 0.8); cur(540, 1850, 1.0, LOOK.kb, P.hesi, 'neu', { ball: true }); g.restore(); pop("HE DIDN'T STOP", 540, 260, 120, GOLD, u - 0.02); },
  // 9 "Sixty. Seventy. The whole arena was chanting MVP."
  (u, d) => { const t6 = WT(/^sixty/, 9) ?? 0, t7 = WT(/^seventy/, 9) ?? d * 0.25, tM = WT(/^mvp/, 9) ?? d * 0.85, n = u < t7 ? 60 : 70, v = u < t7 ? u - t6 : u - t7;
    g.save(); if (v < 0.2) shake(10 * (1 - v / 0.2)); cam(1.02, 540, 1200); celArena(u, { jump: 2.2, flash: 2.2 }); shootLoop(v + 0.25, LOOK.kb, 0.75, { def: LOOK.cb }); g.restore(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 180, W, 500); ptsCount(n, 380, v);
    if (u > tM - 0.6) { const k = Math.floor((u - tM + 0.6) / 0.4); for (let i = 0; i <= Math.min(k, 3); i++) pop('MVP!', [250, 830, 300, 780][i], [760, 830, 980, 1040][i], 110, GOLD, u - tM + 0.6 - i * 0.4, { rot: i % 2 ? 0.08 : -0.08 }); } },
  // 10 "And his coach still didn't take him out."  (the coach on the sideline, arms down, Kobe stays on the floor)
  (u, d) => { const tO = WT(/^out/, 10) ?? d * 0.9; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1300); celArena(u, { jump: 0.6, flash: 0.6 }); cur(250, 1830, 0.9, LOOK.coach, null, 'neu'); cur(760, 1800, 0.95, LOOK.kb, dribble(u), 'neu', { ball: true, flip: true }); g.restore();
    pop('HIS COACH', 540, 240, 120, '#ffffff', u - 0.02); if (u > tO) stamp(540, 420, 'KEPT HIM IN', u - tO, 100, GOLD); },
  // 11 "With 43 seconds left, he walked to the free-throw line."
  (u, d) => { const tL = WT(/^line/, 11) ?? d * 0.9, k = clamp(u / d); g.save(); cam(zoomIn(u, 1.0, 1.1, d), 540, 1300); celArena(u, { jump: 0.2, flash: 0.3 }); rimAt(950, 1000, 0.85); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(420, 1840); g.lineTo(760, 1840); g.stroke(); cur(lerp(260, 560, ease(k)), 1840, 0.95, LOOK.kb, null, 'neu'); g.restore();
    g.fillStyle = 'rgba(8,10,20,0.9)'; g.beginPath(); g.roundRect(330, 170, 420, 170, 22); g.fill(); st1('4TH · 0:43', 540, 255, 84, '#ff4d4d'); ptsCount(79, 520, 1, 170, '#ffffff'); },
  // 12 "Two free throws. Eighty-one points."  (the second free throw replayed slow, then 81)
  (u, d) => { const t81 = WT(/^eighty/, 12) ?? d * 0.6, f1 = clamp(u / 0.8), sl = u > 0.8 ? clamp((u - 0.8) / Math.max(0.6, t81 - 0.8)) : 0; g.save(); cam(u > 0.8 ? 1.15 : 1.0, 600, 1250); celArena(u, { jump: u > t81 ? 2.4 : 0.3, flash: u > t81 ? 2.4 : 0.3 }); rimAt(950, 1000, 0.85);
    const k = u < 0.8 ? f1 : sl; cur(470, 1800, 0.95, LOOK.kb, shootPose(Math.min(k, 0.99)), u > t81 ? 'hap' : 'neu'); const bk = clamp((k - 0.35) / 0.6); if (bk > 0 && bk < 1) { const [bx, by] = arcPt(470, 900, 908, 1000, 330, bk); ball(bx, by, 32, bk * 10); } g.restore();
    if (u > 0.8 && u < t81) st1('SLOW-MO', 540, 1240, 54, '#c9d1e0', { a: 0.8 }); st1(u < 0.8 ? '1 OF 2' : '2 OF 2', 540, 230, 90, '#ffffff'); if (u > t81) { flash(u - t81, 0.8); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, 330, W, 520); ptsCount(81, 560, u - t81, 320); } else ptsCount(u < 0.8 ? 79 : 80, 520, 1, 170, '#ffffff'); },
  // 13 "The Lakers won by 18… the same 18 they were losing by."
  (u, d) => { const tS = WT(/^same/, 13) ?? d * 0.5; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1300); celArena(u, { jump: 1.6, flash: 1.6 }); cur(540, 1860, 1.0, LOOK.kb, P.flex, 'hap'); g.restore();
    board(380, 'LAKERS', 'RAPTORS', 122, 104, 'FINAL', 1, 'l'); if (u < tS) pop('WON BY 18', 540, 640, 130, GOLD, u - 0.1); else { st1('DOWN 18', 330, 640, 90, '#888', { a: 1 }); g.strokeStyle = '#ff2a2a'; g.lineWidth = 10; g.beginPath(); g.moveTo(170, 640); g.lineTo(490, 640); g.stroke(); pop('UP 18', 790, 640, 110, GOLD, u - tS); } },
  // 14 "Follow to help us get to 1,000 followers."  (Kobe smiles under the 81; share line on screen, no end card)
  (u, d) => { navyBg('#2a1550', '#07030f');
    // owner: the real IG page (his screenshot, owner-only parts removed); a mouse clicks Follow and the count rolls 160 -> 1,000
    const K = 1080 / 1179, PY = 150, X = (x) => x * K, Y = (y) => PY + y * K, SF = 'Inter, "DejaVu Sans", sans-serif';
    const sl = 1 - Math.pow(1 - clamp(u / 0.3), 3); g.save(); g.translate(0, (1 - sl) * 1500);
    if (window.IGP) g.drawImage(window.IGP, 0, PY, 1080, window.IGP.height * K);
    const tN = (WT(/^1,000/, 14) ?? 1.5), tC = tN - 0.05, clicked = u >= tC, n = clicked ? 1000 : 999, done = clicked; /* owner: page sits on 999, the click makes it 1,000, on the spoken "1,000" */
    const pp = done ? 1 + 0.35 * Math.pow(clamp(1 - (u - tC) / 0.3), 2) : 1;
    g.save(); g.translate(X(597), Y(188)); g.scale(pp, pp); g.font = `bold ${Math.round(44 * K)}px ${SF}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(n.toLocaleString('en-US'), 0, 0); g.restore();
    // Follow / Message buttons in the visitor layout
    const press = clicked ? 1 - 0.05 * Math.pow(clamp(1 - (u - tC) / 0.15), 2) : 1, bY = Y(605), bH = 95 * K;
    const btn = (x0, x1, col, txt) => { g.fillStyle = col; g.beginPath(); g.roundRect(X(x0), bY, X(x1) - X(x0), bH, 12); g.fill(); g.font = `bold ${Math.round(36 * K)}px ${SF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(txt, (X(x0) + X(x1)) / 2, bY + bH / 2); };
    g.save(); const cx = (X(49) + X(583)) / 2, cy = bY + bH / 2; g.translate(cx, cy); g.scale(press, press); g.translate(-cx, -cy); btn(49, 583, clicked ? '#2c3035' : '#0095f6', clicked ? 'Following  \u02c5' : 'Follow'); g.restore();
    btn(600, 1130, '#2c3035', 'Message');
    if (clicked && u - tC < 0.35) { const r = (u - tC) / 0.35; g.save(); g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - r)})`; g.lineWidth = 6; g.beginPath(); g.arc(X(330), bY + bH / 2 + 10, 20 + 120 * r, 0, 7); g.stroke(); g.restore(); }
    g.restore();
    // the mouse: glides in from lower right, dips on the click, then drifts away
    { const m = clamp((u - 0.25) / (tC - 0.25)), e2 = 1 - Math.pow(1 - m, 3), out = clamp((u - tC - 0.35) / 0.5), tx = X(330), ty = bY + bH / 2 + 10;
      const mx = 930 + (tx - 930) * e2 + 260 * out * out, my = 1300 + (ty - 1300) * e2 + 300 * out * out, ms = clicked && u - tC < 0.15 ? 0.85 : 1;
      if (u > 0.25 && out < 1) { g.save(); g.translate(mx, my); g.scale(1.7 * ms, 1.7 * ms); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 12; g.shadowOffsetY = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 62); g.lineTo(15, 48); g.lineTo(26, 74); g.lineTo(37, 69); g.lineTo(26, 44); g.lineTo(46, 44); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = '#000000'; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); g.restore(); } }
    if (u > tN + 0.2) { const a = clamp((u - tN - 0.2) / 0.3); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,4,16,0.97)'; g.beginPath(); g.roundRect(90, 1150, 900, 200, 30); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke(); g.restore(); st1('SEND THIS TO SOMEONE', 540, 1210, 66, '#ffffff', { a }); st1('WHO THINKS LEBRON IS BETTER', 540, 1295, 58, GOLD, { a }); } },
];
// 1-word captions of what the narrator says (y 1460). Lines whose words are already big on screen skip them.
const NOCAP = new Set([1, 2, 3, 6, 9, 12, 14]);
const KEY = /^(KOBE|KOBE'S|18|ALONE|ONCE|NOBODY|26|27|43|SHOOTING|STOP|MVP|LOSING|WON|RAPTORS|LAKERS|JORDAN|LEBRON)$/;
// owner (edit reel): high-level captions = short phrases (max 3 words) cut at the narrator's pauses, words pop in as spoken, numbers/key words bigger in gold
let CH = null;
const buildCH = () => { CH = []; let cur = []; WORDS.forEach((w, k) => { cur.push(k); if (w.br || cur.length === 3 || (WORDS[k + 1] && WORDS[k + 1].s - w.e > 0.22)) { CH.push(cur); cur = []; } }); if (cur.length) CH.push(cur); };
const capW = (w) => w.toUpperCase().replace(/^EIGHTEEN$/, '18').replace(/^EIGHTY-ONE$/, '81').replace(/[.,!?…]+$/, '');
const caption = (t) => { if (!CH) buildCH(); const c = CH.findIndex((ch, q) => { const a = WORDS[ch[0]].s - 0.05, b = CH[q + 1] ? Math.min(WORDS[CH[q + 1][0]].s - 0.05, WORDS[ch[ch.length - 1]].e + 0.45) : WORDS[ch[ch.length - 1]].e + 0.45; return t >= a && t < b; }); if (c < 0) return;
  const ws = CH[c].filter((k) => t >= WORDS[k].s - 0.05).map((k) => ({ w: capW(WORDS[k].w), s: WORDS[k].s })); if (!ws.length) return;
  const isK = (w) => KEY.test(w) || /^\d/.test(w); const all = CH[c].map((k) => capW(WORDS[k].w)); const sz = (w) => (isK(w) ? 130 : 108);
  let tot = 0; const gap = 44; all.forEach((w) => { g.font = anton(sz(w)); tot += g.measureText(w).width + gap; }); tot -= gap; const fit = Math.min(1, 960 / tot);
  g.save(); g.translate(540, 1460); g.scale(fit, fit); let x = -tot / 2; all.forEach((w, q) => { g.font = anton(sz(w)); const ww = g.measureText(w).width; if (q < ws.length) { const p = 1 + 0.22 * clamp(1 - (t - ws[q].s) / 0.12); g.save(); g.translate(x + ww / 2, 0); g.scale(p, p); if (isK(w)) glowT(w, 0, sz(w), GOLD, t, 0); st1(w, 0, 0, sz(w), isK(w) ? GOLD : '#ffffff'); g.restore(); } x += ww + gap; }); g.restore(); };
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
const SC = cv.width / W;
// framings for the 1-second cuts, all anchored at the top so the title stays in frame: close, left, right, closer
const ANG = [{ z: 1.22, fx: 540, fy: 170 }, { z: 1.12, fx: 380, fy: 170 }, { z: 1.12, fx: 700, fy: 170 }, { z: 1.3, fx: 540, fy: 170 }];
let CUTS = [];
const makeCuts = () => { CUTS = LINES.map((l, i) => { const a = i === 0 ? 0 : l.s - 0.15, b = LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL, out = []; let last = a; for (const w of WORDS) { if (w.s <= a + 0.85 || w.s >= b - 0.45) continue; if (w.s - last >= 0.85) { out.push(w.s - 0.03); last = w.s; } } return i === 14 ? [] : out; }); };
window.renderFrame = (f) => { const t = f / 30; T = t; DRAWN = []; g.setTransform(SC, 0, 0, SC, 0, 0); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); { const uu = t - s0; const pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; g.translate(W / 2 + Math.sin(t * 0.8) * 5, H / 2 + Math.cos(t * 0.65) * 5); g.scale(pk * 1.012, pk * 1.012); g.translate(-W / 2, -H / 2);
    // owner: something new every second -> inside each shot the camera cuts to a new framing about every 1 s, on a word start
    const cs = (CUTS[i] || []).filter((c) => c <= t), j = cs.length; if (j > 0) { const A = ANG[(j + i) % ANG.length], uc = t - cs[j - 1], q = A.z * (1 + 0.05 * Math.pow(clamp(1 - uc / 0.2), 2)); g.translate(A.fx, A.fy); g.scale(q, q); g.translate(-A.fx, -A.fy); } } S[i](t - s0, d); g.restore(); g.setTransform(SC, 0, 0, SC, 0, 0);
  // owner (edit reel): graded picture instead of flat raw -> warm top light + cool shadows (soft-light), stronger vignette
  if (i !== 14) { if (!window.GT) { window.GT = document.createElement('canvas'); GT.width = cv.width; GT.height = cv.height; } const gt = GT.getContext('2d'); gt.clearRect(0, 0, GT.width, GT.height); gt.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'contrast(1.15) saturate(1.3)'; g.drawImage(GT, 0, 0); g.filter = 'none'; g.restore(); }
  if (i !== 14) { g.save(); g.globalCompositeOperation = 'soft-light'; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,214,150,0.55)'); gr.addColorStop(0.55, 'rgba(255,190,120,0.25)'); gr.addColorStop(1, 'rgba(40,20,90,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'screen'; const lg = g.createRadialGradient(W / 2, H * 0.32, 0, W / 2, H * 0.32, H * 0.45); lg.addColorStop(0, 'rgba(255,200,120,0.14)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, H); g.restore(); }
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (!NOCAP.has(i)) caption(t);
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
// HD heads from the owner's Gemini sheets (Kobe: lin-sanity/assets/ref; Jordan, Odom, Parker, Phil Jackson, Bosh: kobe-81/assets/ref; LeBron: curry-cantmiss) cut with tools/face_cut.py
const SPRK = { KB: 'kb_neu', KB_SM: 'kb_hap', KB_SD: 'kb_sad', MJ: 'mj_neu', MJ_SM: 'mj_hap', MJ_SD: 'mj_sad', LO: 'lo_neu', LO_SM: 'lo_hap', LO_SD: 'lo_sad', SP: 'sp_neu', SP_SM: 'sp_hap', SP_SD: 'sp_sad', PJ: 'pj_neu', PJ_SM: 'pj_hap', PJ_SD: 'pj_sad', CB: 'cb_neu', CB_SM: 'cb_hap', CB_SD: 'cb_sad', LBFACE: 'lebron_face', LBFACE_SM: 'lebron_face_smile' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([imgL('./ig_page.png').then((m) => (window.IGP = m)), new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_p, _f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = 5; makeCuts(); window.ready = true; });

// ===== 5-second style demo (motion-comic camera + livelier rig) =====
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const sparks = (x, y, u, n = 40) => { if (u <= 0 || u > 1.2) return; for (let i = 0; i < n; i++) { const a = rnd(i) * Math.PI * 2, sp = 300 + rnd(i + 50) * 700, r = sp * u, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 600 * u * u; g.save(); g.globalAlpha = clamp(1 - u); g.strokeStyle = i % 3 ? '#ffd23f' : '#ffffff'; g.lineWidth = 6; g.beginPath(); g.moveTo(px, py); g.lineTo(px - Math.cos(a) * 40, py - Math.sin(a) * 40); g.stroke(); g.restore(); } };
const confetti2 = (u) => { for (let i = 0; i < 70; i++) { const x = rnd(i) * W, y = -100 + ((u * (300 + rnd(i + 9) * 500) + rnd(i + 3) * 2000) % 2100), r = u * 6 + i; g.save(); g.translate(x + Math.sin(u * 3 + i) * 30, y); g.rotate(r); g.fillStyle = ['#fdb927', '#552583', '#ffffff'][i % 3]; g.fillRect(-10, -5, 20, 10); g.restore(); } };
const dust = (x, t) => { for (let i = 0; i < 30; i++) { const px = x - 250 + rnd(i) * 500, py = ((rnd(i + 7) * 1800 - t * (20 + rnd(i + 2) * 40)) % 1800 + 1800) % 1800; g.fillStyle = `rgba(255,240,200,${0.15 + 0.35 * rnd(i + 5)})`; g.beginPath(); g.arc(px + Math.sin(t + i) * 10, py, 2 + rnd(i + 1) * 4, 0, 7); g.fill(); } };
const speedLines2 = (cx, cy, a) => { g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; for (let i = 0; i < 48; i++) { const an = (i / 48) * Math.PI * 2 + rnd(i) * 0.1, r0 = 380 + rnd(i + 3) * 200; g.lineWidth = 2 + rnd(i + 8) * 6; g.beginPath(); g.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); g.lineTo(cx + Math.cos(an) * 1600, cy + Math.sin(an) * 1600); g.stroke(); } g.restore(); };
const halftone = (a) => { g.save(); g.globalAlpha = a; g.fillStyle = '#000'; for (let y = 0; y < H; y += 26) for (let x = (y / 26) % 2 ? 13 : 0; x < W; x += 26) { const d = Math.hypot(x - 540, y - 900) / 1100; g.beginPath(); g.arc(x, y, 6 * d, 0, 7); g.fill(); } g.restore(); };
const breathe2 = (t, x, y, f) => { const s = 1 + 0.014 * Math.sin(t * 3.2); g.translate(x, y); g.scale(1, s); g.translate(-x, -y); f(); };
// ---- fluid motion layer for the SAME rig (owner: keep the look, lose the robot) ----
// one continuous pose track (time-aware cardinal spline), overlap (arms lag 2 frames, head 3), feet planted on the floor
// (pelvis drops when the knees bend), a dribble layer locked to the ball, landing absorb, anticipation before every big move.
const PK = (lean, sh, el, hip, kn, head) => [lean, sh[0], sh[1], el[0], el[1], hip[0], hip[1], kn[0], kn[1], head];
const KEYS = [
  [0.00, PK(0.16, [0.25, 0.3], [1.35, 0.75], [0.475, -0.325], [-0.675, -0.525], 0.05)],
  [1.50, PK(0.16, [0.25, 0.3], [1.35, 0.75], [0.475, -0.325], [-0.675, -0.525], 0.05)],
  [1.75, PK(0.16, [0.5, 0.7], [0.9, 0.9], [0.55, 0.25], [-0.95, -0.8], 0.02)],
  [1.92, PK(0.18, [0.9, 1.0], [1.4, 1.4], [0.65, 0.4], [-1.15, -1.0], 0.0)],
  [2.08, PK(0.02, [2.2, 2.45], [1.4, 1.25], [0.2, 0.08], [-0.2, -0.12], -0.08)],
  [2.25, PK(-0.04, [2.4, 3.05], [0.9, 0.08], [0.15, 0.0], [-0.35, -0.2], -0.12)],
  [2.45, PK(-0.06, [2.2, 2.95], [0.6, 0.75], [0.25, 0.05], [-0.5, -0.3], -0.15)],
  [2.62, PK(0.06, [1.9, 2.85], [0.7, 0.8], [0.5, 0.3], [-0.85, -0.7], -0.12)],
  [2.78, PK(0.12, [1.2, 2.3], [0.8, 1.0], [0.6, 0.4], [-1.0, -0.85], -0.08)],
  [3.05, PK(0.04, [-0.2, 0.3], [0.3, 0.2], [0.0, 0.1], [-0.2, -0.15], -0.05)],
  [3.32, PK(0.12, [-0.4, 0.5], [1.2, 1.3], [0.35, 0.25], [-0.55, -0.45], 0.05)],
  [3.52, PK(-0.08, [-2.2, 2.2], [-1.6, 1.6], [-0.2, 0.2], [-0.1, -0.1], -0.14)],
  [3.72, PK(-0.05, [-2.2, 2.2], [-1.6, 1.6], [-0.2, 0.2], [-0.1, -0.1], -0.1)],
  [5.20, PK(-0.05, [-2.2, 2.2], [-1.6, 1.6], [-0.2, 0.2], [-0.1, -0.1], -0.1)],
];
const track = (t) => { t = Math.max(0, Math.min(KEYS[KEYS.length - 1][0], t)); let i = 0; while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const [t0, a] = KEYS[i], [t1, b] = KEYS[i + 1], pa = KEYS[i - 1] || KEYS[i], nb = KEYS[i + 2] || KEYS[i + 1], d = t1 - t0, u = (t - t0) / d;
  const h00 = 2 * u * u * u - 3 * u * u + 1, h10 = u * u * u - 2 * u * u + u, h01 = -2 * u * u * u + 3 * u * u, h11 = u * u * u - u * u;
  return a.map((v, k) => { const m0 = ((b[k] - pa[1][k]) / Math.max(1e-6, t1 - pa[0])) * d * 0.9, m1 = ((nb[1][k] - v) / Math.max(1e-6, nb[0] - t0)) * d * 0.9; return h00 * v + h10 * m0 + h01 * b[k] + h11 * m1; }); };
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const DPER = 0.5; // dribble period (s)
const poseAt = (t) => { const L = track(t), A = track(t - 0.066), Hd = track(t - 0.1); const v = L.slice(); for (const k of [1, 2, 3, 4]) v[k] = A[k]; v[9] = Hd[9];
  const w = 1 - sstep(1.45, 1.72, t), c = ((t % DPER) + DPER) % DPER / DPER, cs = (p) => Math.cos(2 * Math.PI * (c - p)); // dribble layer
  const push = 0.5 + 0.5 * cs(0.1); v[4] += w * 0.35 * cs(0.95); v[2] += w * 0.1 * cs(0.0); v[7] += -w * 0.16 * push; v[8] += -w * 0.12 * push; v[5] += w * 0.08 * push; v[6] += w * 0.05 * push;
  v[0] += w * 0.035 * cs(0.18); v[9] += -w * 0.04 * cs(0.3); v[1] += w * 0.08 * Math.sin(2 * Math.PI * (c - 0.35)); v[3] += w * 0.1 * Math.sin(2 * Math.PI * (c - 0.4));
  const wi = sstep(3.7, 4.0, t), br = Math.sin(2 * Math.PI * 1.1 * t); v[0] += wi * 0.015 * br; v[1] -= wi * 0.05 * br; v[2] += wi * 0.05 * br; v[7] -= wi * 0.06 * (0.5 + 0.5 * br); v[8] -= wi * 0.05 * (0.5 + 0.5 * br); v[9] += wi * 0.03 * Math.sin(2 * Math.PI * 0.55 * t);
  return { lean: v[0], sh: [v[1], v[2]], el: [v[3], v[4]], hip: [v[5], v[6]], kn: [v[7], v[8]], head: v[9], ball: 0 }; };
const hop = (t, a, b, h) => { if (t <= a || t >= b) return 0; const u = (t - a) / (b - a); return h * 4 * u * (1 - u); };
const jumpAt = (t) => hop(t, 2.08, 2.62, 170) + hop(t, 3.42, 3.7, 38);
const footDrop = (p) => { const f = (i) => Math.cos(p.hip[i]) * 215 + Math.cos(p.hip[i] + p.kn[i]) * 215; return 426 - Math.max(f(0), f(1)); };
// world position of the front (shooting) hand, same maths as player()/arm()
const handW = (x, y, s, p, jumpPx) => { const tt = [Math.sin(p.lean) * 300, -Math.cos(p.lean) * 300]; const sx = tt[0] + 56 * Math.cos(p.lean), sy = tt[1] + 18 + 56 * Math.sin(p.lean);
  const [ex, ey, hx, hy] = limb(sx, sy, p.sh[1], 205, p.el[1], 195, 0); const a = Math.atan2(hy - ey, hx - ex); const wd = LOOK.kb.wide || 1; return [x + s * wd * (hx + Math.cos(a) * 26), y - jumpPx + s * (-440 + hy + Math.sin(a) * 26)]; };
const ANIME = new URLSearchParams(location.search).get('anime') === '1';
// anime pass: ink outline around every part (chained hard drop-shadows) + hard-edged cel shadow on the side away from the light
const kobe = (t, x, y, s, mood) => { const p = poseAt(t), jp = (jumpAt(t) - footDrop(p)) * s, o = { look: LOOK.kb, smile: mood === 'hap', noBall: true, jump: jp };
  if (!ANIME) { player(x, y, s, p, o); return handW(x, y, s, p, jp); }
  const k = 5, oi = Object.assign({}, o, { noShadow: true }); player(x, y, s, p, o); g.save(); g.filter = 'brightness(0)'; for (const [dx, dy] of [[k, 0], [-k, 0], [0, k], [0, -k], [k * 0.7, k * 0.7], [-k * 0.7, k * 0.7], [k * 0.7, -k * 0.7], [-k * 0.7, -k * 0.7]]) player(x + dx, y + dy, s, p, oi); g.restore(); player(x, y, s, p, oi);
  g.save(); g.beginPath(); g.moveTo(x - 400, y - 1400 - jp); g.lineTo(x - 10, y - 1400 - jp); g.lineTo(x - 70, y + 50); g.lineTo(x - 400, y + 50); g.closePath(); g.clip(); g.filter = 'brightness(0.74) saturate(1.15)'; player(x, y, s, p, Object.assign({}, o, { noShadow: true })); g.restore();
  return handW(x, y, s, p, jp); };
// anime close-up: eyes before the shot, focus lines (shuchusen) + glint
const focusLines = (cx, cy, t, a = 1) => { g.save(); g.globalAlpha = a; g.fillStyle = '#ffffff'; for (let i = 0; i < 90; i++) { const an = (i / 90) * Math.PI * 2 + rnd(i + Math.floor(t * 24)) * 0.05, r0 = 300 + rnd(i * 3 + Math.floor(t * 24)) * 260, w = 0.004 + rnd(i + 11) * 0.01; g.beginPath(); g.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); g.lineTo(cx + Math.cos(an - w) * 2200, cy + Math.sin(an - w) * 2200); g.lineTo(cx + Math.cos(an + w) * 2200, cy + Math.sin(an + w) * 2200); g.closePath(); g.fill(); } g.restore(); };
const glint = (x, y, u) => { if (u <= 0 || u > 1) return; const r = 48 * Math.sin(Math.PI * u); g.save(); g.translate(x, y); g.rotate(u * 1.2); g.fillStyle = '#ffffff'; for (const [a, l] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, 0.45], [-Math.PI / 4, 0.45]]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-r * l, 0); g.lineTo(0, -6); g.lineTo(r * l, 0); g.lineTo(0, 6); g.closePath(); g.fill(); g.restore(); } g.restore(); };
const REL = 2.25, ARR = 2.95; let RELP = null;
const ballAt = (t, hand, KY, CX, CY) => { // dribble (locked to the hand) -> held -> flight from the real release point
  if (t < 1.5) { const c = (t % DPER) / DPER, d = Math.abs(2 * c - 1), top = hand[1] + 40, fl = KY - 32; const y = lerp(fl, top, 1 - (1 - d) * (1 - d)); return [hand[0] + 8 + 14 * (1 - d), y, d < 0.06 ? 0.82 : 1]; }
  if (t < REL) { const off = lerp(40, -36, sstep(1.92, 2.1, t)); return [hand[0] + 6, hand[1] + off, 1]; }
  return null; };
window.TOTAL = 5;
const SUB = +(new URLSearchParams(location.search).get('sub') || 1);
window.renderFrame = (fr) => { const t = fr / (30 * SUB); T = t; g.setTransform(SC, 0, 0, SC, 0, 0); g.clearRect(0, 0, W, H);
  const RX = 880, RY = 960, KX = 400, KY = 1760, CX = RX + 20 - 45, CY = RY + 40; const frontRim = () => { g.save(); g.translate(RX + 20, CY); g.scale(0.9, 0.9); g.strokeStyle = '#ff6a1a'; g.lineWidth = 10; g.beginPath(); g.ellipse(-50, 0, 75, 16, 0, 0, Math.PI); g.stroke(); g.restore(); };
  if (!RELP) { const p = poseAt(REL), jp = (jumpAt(REL) - footDrop(p)) * 1.0, h = handW(KX, KY, 1.0, p, jp); RELP = [h[0] + 6, h[1] - 36]; }
  const flight = (k) => arcPt(RELP[0], RELP[1], CX, CY - 110, 260, k);
  g.save();
  if (ANIME && t >= 1.35 && t < 1.75) { // anime insert: extreme close-up on his eyes, focus lines, glint -> then the shot
    const u = (t - 1.35) / 0.4, p0 = poseAt(t), jp0 = (jumpAt(t) - footDrop(p0)); const hy = KY - jp0 - 440 - 330; cam(3.4 + 0.25 * u, KX + 25, hy + 40); const bg = g.createLinearGradient(0, hy - 400, 0, hy + 400); bg.addColorStop(0, '#2a0f4a'); bg.addColorStop(1, '#c0392b'); g.fillStyle = bg; g.fillRect(-2000, -2000, 6000, 6000);
    kobe(t, KX, KY, 1.0, 'neu'); g.restore(); g.save(); focusLines(540, 900, t, 0.85); glint(792, 588, (u - 0.25) / 0.6); g.restore(); g.save();
  } else
  if (t < 1.8) { // A: rhythm. full body in frame: knees, ball and floor all move together
    const k = t / 1.8; cam(1.16 + 0.1 * ease(k), KX + 60, 1230); arena(t, { jump: 0, flash: 0.8 }); g.fillStyle = PUR; g.fillRect(-400, 1320, W + 800, 70); dimAll(0.45); spot(KX, 1); dust(KX, t);
    const hd = kobe(t, KX, KY, 1.0, 'neu'); const b = ballAt(t, hd, KY, CX, CY); if (b) { g.save(); g.translate(b[0], b[1]); g.scale(1 / b[2] ** 0.5, b[2]); ball(0, 0, 32, t * 6); g.restore(); }
  } else if (t < ARR) { // B: the shot. cut on the gather, camera drifts toward the rim with the ball
    const k = (t - 1.8) / (ARR - 1.8); cam(1.15 - 0.1 * k, KX + (RX - KX) * ease(k) * 0.6, 1100); arena(t, { jump: 0.3, flash: 1 }); g.fillStyle = PUR; g.fillRect(-400, 1320, W + 800, 70); dimAll(0.3 * (1 - k)); spot(KX, 1 - k * 0.5);
    rimAt(RX + 20, RY + 40, 0.9); const hd = kobe(t, KX, KY, 1.0, 'neu'); const b = ballAt(t, hd, KY, CX, CY);
    if (b) ball(b[0], b[1], 32, t * 2); else { const bk = (t - REL) / (ARR - REL); for (let j = 6; j >= 0; j--) { const kk = clamp(bk - j * 0.03); if (kk <= 0 && j) continue; const [bx, by] = flight(kk); g.save(); g.globalAlpha = j ? 0.1 * (7 - j) / 7 : 1; ball(bx, by, 32, 2 * REL + kk * 12); g.restore(); } }
  } else if (t < 3.25) { // C: comic freeze on the ball over the rim
    const k = (t - ARR) / (3.25 - ARR); cam(1.55 + 0.08 * k, RX + 30, RY); arena(t, { jump: 0, flash: 0 }); rimAt(RX + 20, RY + 40, 0.9); ball(CX, CY - 110 + 30 * k, 32, 11);
    g.restore(); g.save(); speedLines2(540, 900, 0.5); halftone(0.35); st1('...', 540, 300, 140, '#ffffff');
  } else { // D: swish. he reacts AFTER it drops (anticipation dip -> fist pump with a small hop -> breathing idle)
    const u = t - 3.25; if (u < 0.5) shake(18 * (1 - u / 0.5)); cam(1.05, 540, 1100); celArena(t, { jump: 2.2, flash: 2.4 }); rimAt(RX + 20, RY + 40, 0.9);
    kobe(t, KX, KY, 1.0, 'hap'); if (u < 0.35) { ball(CX, CY - 80 + 260 * (u / 0.35) * (u / 0.35), 32, 11); frontRim(); } const us = u - 0.18; shock(CX, CY, us / 0.6); sparks(CX, CY, us / 0.9); confetti2(u);
    g.restore(); g.save(); flash(u - 0.18, 0.9, 0.12); const p = 1 + 0.35 * clamp(1 - (u - 0.18) / 0.2); if (u >= 0.18) { g.translate(540, 380); g.scale(p, p); glowT('81', 0, 330, '#ffd23f', t, 0); st1('81', 0, 0, 330, '#ffd23f'); } g.restore(); g.save(); if (u >= 0.25) st1('POINTS', 540, 600, 70, '#ffffff', { a: clamp((u - 0.25) / 0.2) });
  }
  g.restore(); g.setTransform(SC, 0, 0, SC, 0, 0);
  if (ANIME) { if (!window.BL) { window.BL = document.createElement('canvas'); BL.width = cv.width; BL.height = cv.height; } const bl = BL.getContext('2d'); bl.clearRect(0, 0, BL.width, BL.height); bl.filter = 'brightness(1.3) contrast(1.6) blur(22px)'; bl.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.14; g.drawImage(BL, 0, 0); g.restore(); }
  if (!window.GT) { window.GT = document.createElement('canvas'); GT.width = cv.width; GT.height = cv.height; } const gt = GT.getContext('2d'); gt.clearRect(0, 0, GT.width, GT.height); gt.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'contrast(1.15) saturate(1.3)'; g.drawImage(GT, 0, 0); g.filter = 'none'; g.restore();
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  // anime impact frames: 3 high-contrast inverted frames on the release and on the swish
  if (ANIME && ((t >= REL && t < REL + 0.1))) { const gt2 = GT.getContext('2d'); gt2.clearRect(0, 0, GT.width, GT.height); gt2.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'grayscale(1) contrast(4) invert(1)'; g.drawImage(GT, 0, 0); g.filter = 'none'; g.restore(); }
  return true; };
