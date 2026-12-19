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
  (u, d) => { const tO = WT(/^once/, 1) ?? d * 0.55; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1100); navyBg('#1c1233', '#05030b'); glow(540, 1000, 600, '253,185,39', 0.2 + 0.2 * clamp((u - tO) / 0.4)); g.fillStyle = '#3a2a18'; g.beginPath(); g.roundRect(240, 760, 600, 460, 20); g.fill(); g.fillStyle = '#f3e8cf'; g.fillRect(270, 790, 260, 400); g.fillRect(550, 790, 260, 400); for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(90,70,40,0.35)'; g.fillRect(295, 830 + i * 38, 210, 10); g.fillRect(575, 830 + i * 38, 210, 10); } g.restore();
    pop('NBA HISTORY', 540, 240, 120, '#ffffff', u - 0.02); if (u > tO) stamp(540, 990, 'ONLY ONCE', u - tO, 120, GOLD); },
  // 2 "Not Jordan. Not LeBron. Nobody… except one man."
  (u, d) => { const tJ = WT(/^jordan/, 2) ?? d * 0.1, tL = WT(/^lebron/, 2) ?? d * 0.3, tN = WT(/^nobody/, 2) ?? d * 0.55, tE = WT(/^except/, 2) ?? d * 0.75; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1100); navyBg('#140c1e', '#030205');
    jerseySil(345, 900, 0.85, '23', '#ce1141', clamp((u - tJ + 0.1) / 0.2)); if (u > tJ - 0.1) face('MJ', u > tJ + 0.35 ? 'sad' : 'neu', 345, 680, 170, { a: clamp((u - tJ + 0.1) / 0.2) }); st1('JORDAN', 345, 1120, 64, '#ffffff', { a: clamp((u - tJ) / 0.2) }); xMark(345, 790, u - tJ - 0.35, 1.1);
    jerseySil(735, 900, 0.85, '23', '#860038', clamp((u - tL + 0.1) / 0.2)); if (u > tL - 0.1) face('LBFACE', 'neu', 735, 680, 170, { a: clamp((u - tL + 0.1) / 0.2) }); st1('LEBRON', 735, 1120, 64, '#ffffff', { a: clamp((u - tL) / 0.2) }); xMark(735, 790, u - tL - 0.35, 1.1); if (u > tN) dimAll(0.7 * clamp((u - tN) / 0.3));
    if (u > tE - 0.1) { spot(540, clamp((u - tE + 0.1) / 0.3)); g.save(); g.globalAlpha = clamp((u - tE) / 0.4); g.fillStyle = '#0d0a14'; g.beginPath(); g.arc(540, 980, 90, 0, 7); g.fill(); g.beginPath(); g.roundRect(420, 1080, 240, 420, 50); g.fill(); g.restore(); st1('?', 540, 990, 120, GOLD, { a: clamp((u - tE) / 0.4) }); } g.restore();
    if (u > tN) pop('NOBODY', 540, 260, 140, '#ffffff', u - tN); },
  // 3 "January 2006. The Lakers, at home, against the Raptors."
  (u, d) => { const tR = WT(/^raptors/, 3) ?? d * 0.8; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1300); celArena(u, { jump: 0.4, flash: 0.6 }); cur(380, 1800, 0.95, LOOK.kb, P.hesi, 'neu'); if (u > tR - 0.3) cur(720, 1800, 0.95, LOOK.cb, P.hesi, 'neu', { flip: true }); g.restore();
    pop('JANUARY 2006', 540, 230, 120, '#ffffff', u - 0.02); if (u > tR - 0.3) board(500, 'LAKERS', 'RAPTORS', 0, 0, 'STAPLES CENTER', clamp((u - tR + 0.3) / 0.25)); },
  // 4 "At halftime, Kobe had 26 points… and they were still losing."
  (u, d) => { const t26 = WT(/^26/, 4) ?? d * 0.35, tL = WT(/^losing/, 4) ?? d * 0.85; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1300); celArena(u, { jump: 0.1, flash: 0.2 }); cur(540, 1850, 1.0, LOOK.kb, null, u > tL ? 'sad' : 'neu'); g.restore();
    board(380, 'LAKERS', 'RAPTORS', 49, 63, 'HALFTIME', 1, 'r'); if (u > t26) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(330, 560, 420, 200); st1('KOBE: 26', 540, 660, 110, GOLD); } if (u > tL) stamp(540, 860, 'STILL LOSING', u - tL, 96, '#ff4d4d'); },
  // 5 "So he kept shooting."
  (u, d) => { g.save(); cam(zoomIn(u, 1.05, 1.12, d), 600, 1250); celArena(u, { jump: 1.2, flash: 1.2 }); shootLoop(u + 0.2, LOOK.kb, 0.7, { def: LOOK.tor }); g.restore(); pop('HE KEPT SHOOTING', 540, 240, 104, '#ffffff', u - 0.02); },
  // 6 "Thirty points. Forty. Fifty."
  (u, d) => { const t3 = WT(/^thirty/, 6) ?? 0, t4 = WT(/^forty/, 6) ?? d * 0.4, t5 = WT(/^fifty/, 6) ?? d * 0.7, n = u < t4 ? 30 : u < t5 ? 40 : 50, v = u < t4 ? u - t3 : u < t5 ? u - t4 : u - t5;
    g.save(); if (v < 0.2) shake(10 * (1 - v / 0.2)); cam(1.0 + 0.05 * clamp(u / d), 540, 1200); celArena(u, { jump: 1.6, flash: 1.6 }); shootLoop(v + 0.25, LOOK.kb, 0.75, { def: LOOK.tor }); g.restore(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 180, W, 500); ptsCount(n, 380, v); flash(v, 0.35, 0.08); },
  // 7 "In the third quarter alone, he scored 27."
  (u, d) => { const t27 = WT(/^27/, 7) ?? d * 0.75; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1200); celArena(u, { jump: 1.0, flash: 1.0 }); cur(540, 1860, 1.0, LOOK.kb, P.flex, 'hap'); g.restore();
    pop('3RD QUARTER', 540, 240, 120, '#ffffff', u - 0.02); if (u > t27) { ptsCount(27, 560, u - t27, 230); } },
  // 8 "But he didn't stop."
  (u, d) => { g.save(); cam(lerp(1.0, 1.25, ease(clamp(u / d))), 540, 1200); celArena(u, { jump: 0.5, flash: 0.8 }); dimAll(0.35); spot(540, 0.8); cur(540, 1850, 1.0, LOOK.kb, P.hesi, 'neu', { ball: true }); g.restore(); pop("HE DIDN'T STOP", 540, 260, 120, GOLD, u - 0.02); },
  // 9 "Sixty. Seventy. The whole arena was chanting MVP."
  (u, d) => { const t6 = WT(/^sixty/, 9) ?? 0, t7 = WT(/^seventy/, 9) ?? d * 0.25, tM = WT(/^mvp/, 9) ?? d * 0.85, n = u < t7 ? 60 : 70, v = u < t7 ? u - t6 : u - t7;
    g.save(); if (v < 0.2) shake(10 * (1 - v / 0.2)); cam(1.02, 540, 1200); celArena(u, { jump: 2.2, flash: 2.2 }); shootLoop(v + 0.25, LOOK.kb, 0.75, { def: LOOK.tor }); g.restore(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 180, W, 500); ptsCount(n, 380, v);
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
    // owner: the click happens on our channel's main page: the page slides up, the mouse clicks FOLLOW, the count jumps to 1,000 (generic page, no platform logo)
    const sl = 1 - Math.pow(1 - clamp(u / 0.3), 3), oy = (1 - sl) * 1400; g.save(); g.translate(0, oy);
    g.fillStyle = '#101018'; g.beginPath(); g.roundRect(60, 110, 960, 1340, 44); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 3; g.stroke();
    // header: avatar + name + handle
    g.save(); g.beginPath(); g.arc(230, 300, 120, 0, 7); g.closePath(); g.fillStyle = GOLD; g.fill(); g.beginPath(); g.arc(230, 300, 110, 0, 7); g.clip(); if (window.PROF) g.drawImage(window.PROF, 120, 190, 220, 220); g.restore();
    g.save(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = anton(70); g.fillStyle = '#ffffff'; g.fillText('MULTIVERSE HOOPS', 390, 250); g.font = anton(46); g.fillStyle = '#9a9ab0'; g.fillText('@multiverse_hoops', 390, 330); g.restore();
    // follower counter 159 -> 1,000, lands on the spoken "1,000"
    const tC = 0.85, clicked = u >= tC, tN = (WT(/^1,000/, 14) ?? 1.5), k = clamp((u - tC - 0.05) / Math.max(0.3, tN - tC - 0.05)), n = Math.round(159 + 841 * (1 - Math.pow(1 - k, 3))), done = k >= 1;
    const pp = done ? 1 + 0.3 * Math.pow(clamp(1 - (u - tN) / 0.25), 2) : 1;
    g.save(); g.translate(540, 500); g.scale(pp, pp); st1(n.toLocaleString('en-US'), 0, 0, 120, done ? GOLD : '#ffffff'); g.restore(); st1('FOLLOWERS', 540, 590, 48, '#9a9ab0');
    // the FOLLOW button
    const bx = 540, by = 710, bw = 840, bh = 120, press = clicked ? 1 - 0.06 * Math.pow(clamp(1 - (u - tC) / 0.15), 2) : 1;
    g.save(); g.translate(bx, by); g.scale(press, press); g.fillStyle = clicked ? '#2b2b36' : GOLD; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 30); g.fill();
    if (!clicked) st1('FOLLOW', 0, 0, 80, '#140a24'); else { st1('FOLLOWING', -30, 0, 74, '#ffffff'); g.strokeStyle = GOLD; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(155, 0); g.lineTo(176, 22); g.lineTo(214, -24); g.stroke(); }
    g.restore();
    if (clicked && u - tC < 0.35) { const r = (u - tC) / 0.35; g.save(); g.strokeStyle = `rgba(253,185,39,${1 - r})`; g.lineWidth = 8; g.beginPath(); g.ellipse(bx + 60, by + 20, 60 + 380 * r, 40 + 110 * r, 0, 0, 7); g.stroke(); g.restore(); }
    // posts grid: our own past shorts as tiles
    const TL = [['81', '#552583'], ['MVP', '#1d428a'], ['38', '#006bb6'], ['50', '#ce1141'], ['#24', '#3a1a5a'], ['UP 18', '#0e2240']];
    TL.forEach(([tx, c], q) => { const x = 90 + (q % 3) * 303, y = 820 + Math.floor(q / 3) * 310; const gr = g.createLinearGradient(x, y, x, y + 296); gr.addColorStop(0, c); gr.addColorStop(1, '#07030f'); g.fillStyle = gr; g.beginPath(); g.roundRect(x, y, 294, 296, 14); g.fill(); st1(tx, x + 147, y + 150, 96, q === 0 ? GOLD : '#ffffff'); });
    g.restore();
    // the mouse: glides in from lower right, dips on the click, then drifts away
    { const m = clamp((u - 0.25) / (tC - 0.25)), e2 = 1 - Math.pow(1 - m, 3), out = clamp((u - tC - 0.35) / 0.5);
      const mx = 930 + (bx + 60 - 930) * e2 + 260 * out * out, my = 1250 + (by + 20 - 1250) * e2 + 300 * out * out, ms = clicked && u - tC < 0.15 ? 0.85 : 1;
      if (u > 0.25 && out < 1) { g.save(); g.translate(mx, my); g.scale(1.7 * ms, 1.7 * ms); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 12; g.shadowOffsetY = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 62); g.lineTo(15, 48); g.lineTo(26, 74); g.lineTo(37, 69); g.lineTo(26, 44); g.lineTo(46, 44); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = '#000000'; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); g.restore(); } }
    if (u > tN + 0.2) { const a = clamp((u - tN - 0.2) / 0.3); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,4,16,0.97)'; g.beginPath(); g.roundRect(90, 1150, 900, 200, 30); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke(); g.restore(); st1('SEND THIS TO SOMEONE', 540, 1210, 66, '#ffffff', { a }); st1('WHO THINKS LEBRON IS BETTER', 540, 1295, 58, GOLD, { a }); } },
];
// 1-word captions of what the narrator says (y 1460). Lines whose words are already big on screen skip them.
const NOCAP = new Set([6, 9, 12, 14]);
const KEY = /^(KOBE|KOBE'S|18|ALONE|ONCE|NOBODY|26|27|43|SHOOTING|STOP|MVP|LOSING|WON|RAPTORS|LAKERS|JORDAN|LEBRON)$/;
const caption = (t) => { const i = WORDS.findIndex((w, k) => t >= w.s - 0.03 && t < (WORDS[k + 1] ? Math.min(WORDS[k + 1].s, w.e + 0.35) : w.e + 0.35)); if (i < 0) return; const w = WORDS[i].w.toUpperCase().replace(/^EIGHTEEN$/, '18').replace(/^EIGHTY-ONE$/, '81'); const p = 1 + 0.16 * clamp(1 - (t - WORDS[i].s) / 0.1); g.save(); g.translate(540, 1460); g.scale(p, p); st1(w, 0, 0, 120, KEY.test(w) ? GOLD : '#ffffff'); g.restore(); };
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
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (!NOCAP.has(i)) caption(t);
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
// HD heads from the owner's Gemini sheets (Kobe: lin-sanity/assets/ref; Jordan, Odom, Parker, Phil Jackson, Bosh: kobe-81/assets/ref; LeBron: curry-cantmiss) cut with tools/face_cut.py
const SPRK = { KB: 'kb_neu', KB_SM: 'kb_hap', KB_SD: 'kb_sad', MJ: 'mj_neu', MJ_SM: 'mj_hap', MJ_SD: 'mj_sad', LO: 'lo_neu', LO_SM: 'lo_hap', LO_SD: 'lo_sad', SP: 'sp_neu', SP_SM: 'sp_hap', SP_SD: 'sp_sad', PJ: 'pj_neu', PJ_SM: 'pj_hap', PJ_SD: 'pj_sad', CB: 'cb_neu', CB_SM: 'cb_hap', CB_SD: 'cb_sad', LBFACE: 'lebron_face', LBFACE_SM: 'lebron_face_smile' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([imgL('./profile_800.png').then((m) => (window.PROF = m)), new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_p, _f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + MONT; makeCuts(); window.ready = true; });
