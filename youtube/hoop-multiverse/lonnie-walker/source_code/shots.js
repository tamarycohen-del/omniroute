// Lonnie Walker IV "Candle stay lit" — 14 shots, one per narration line (v14). Owner rules: action from frame 1, no gore, no end card.
// Timings in lines.json are ESTIMATED until the Clancy take is recorded; WT() falls back to d * fraction.
const MONT = 1.5;
const DIR = /dir=1/.test(location.search); let DRAWN = []; { const ft = g.fillText.bind(g); g.fillText = (t, x, y, m) => { DRAWN.push(String(t).toUpperCase()); return m === undefined ? ft(t, x, y) : ft(t, x, y, m); }; }
const NUMW = { FIFTH: '5TH', THREE: '3', FOURTH: '4TH', FIFTEEN: '15', FOUR: '4' };
const HAIR = '#2b1a10', HAIR2 = '#4a2e1c';
// one falling lock of hair (a thick curly strand)
const lock = (x, y, rot, s, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.lineCap = 'round'; g.strokeStyle = HAIR; g.lineWidth = 18; g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(30, -30, -30, 0, 0, 30); g.bezierCurveTo(25, 50, -10, 70, 6, 90); g.stroke(); g.strokeStyle = HAIR2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, -52); g.bezierCurveTo(28, -26, -24, 2, 4, 28); g.stroke(); g.restore(); };
const locksFall = (u, cx, cy, n = 16, spread = 260, span = 0.9) => { for (let i = 0; i < n; i++) { const k = u - hash(i) * span; if (k <= 0) continue; const y = cy + (hash(i + 5) - 0.5) * 120 + 60 * k + 1500 * k * k, x = cx + (hash(i + 1) - 0.5) * spread; if (y > 2300) continue; lock(x, y, (hash(i + 2) - 0.5) * 0.8 + k * 0.6, 0.9 + hash(i + 3) * 0.5); } };
const clippers = (x, y, rot, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.fillStyle = '#26282e'; g.beginPath(); g.roundRect(-40, -150, 80, 230, 30); g.fill(); g.fillStyle = '#3a3d45'; g.fillRect(-40, -60, 80, 40); g.fillStyle = '#c9ced8'; g.fillRect(-46, -176, 92, 30); g.fillStyle = '#8a909c'; for (let i = 0; i < 8; i++) g.fillRect(-42 + i * 11, -196, 6, 22); glow(0, -190, 60, '255,255,255', 0.15); g.restore(); };
// the hook room: warm single bulb, mirror frame
const room = (u, c0 = '#2a1c14', c1 = '#0c0806') => { navyBg(c0, c1); glow(540, 420, 700, '255,200,140', 0.22); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(170, 520, 740, 1150); g.strokeStyle = 'rgba(255,214,150,0.35)'; g.lineWidth = 10; g.strokeRect(170, 520, 740, 1150); g.fillStyle = '#1c130d'; g.fillRect(-400, 1790, W + 800, 600); };
const scoreboard = (y, top, mid, col = '#ffffff', a = 1) => { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,10,20,0.85)'; g.beginPath(); g.roundRect(150, y - 110, 780, 220, 26); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 6; g.stroke(); g.restore(); st1(top, 540, y - 50, 52, '#c9d1e0', { a }); st1(mid, 540, y + 40, 96, col, { a }); };
const candle = (x, y, s, lit = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f1e6cf'; g.beginPath(); g.roundRect(-55, -260, 110, 300, 14); g.fill(); g.fillStyle = '#d9cbb0'; g.fillRect(-55, -260, 26, 300); g.fillStyle = '#3a2a1a'; g.fillRect(-4, -300, 8, 42); g.restore();
  if (lit > 0) { const f = 1 + 0.08 * Math.sin(T * 13) + 0.05 * Math.sin(T * 7.3); glow(x, y - 330 * s, 420 * s * lit, '255,190,90', 0.45 * lit); g.save(); g.translate(x, y - 330 * s); g.scale(s * lit, s * f * lit); const q = g.createRadialGradient(0, 20, 4, 0, 0, 70); q.addColorStop(0, '#fff6d0'); q.addColorStop(0.5, '#ffc44d'); q.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(0, -80); g.quadraticCurveTo(42, 10, 0, 44); g.quadraticCurveTo(-42, 10, 0, -80); g.fill(); g.restore(); } };
const flash = (v, a = 0.85, len = 0.12) => { if (v >= 0 && v < len) { g.fillStyle = `rgba(255,255,255,${a * (1 - v / len)})`; g.fillRect(0, 0, W, H); } };
const shave = (u, cx, cy, R, a = 1, k = 1) => { const th = 1.15 * Math.sin(u * 4.2), rr = R * (1 + 0.05 * Math.sin(u * 9)), tx = cx + rr * Math.sin(th), ty = cy - rr * Math.cos(th), L = 190 * k; g.save(); g.translate(tx + L * Math.sin(th), ty - L * Math.cos(th)); g.scale(k, k); g.translate(-(tx + L * Math.sin(th)), -(ty - L * Math.cos(th))); clippers(tx + L * Math.sin(th), ty - L * Math.cos(th), th + Math.PI, a); g.restore(); };
const TEAMS = [[LOOK.sas, 'SPURS'], [LOOK.lal, 'LAKERS'], [LOOK.nets2, 'NETS'], [LOOK.six, '76ERS']];
const S = [
  // 0 "This player cut off all his hair… to finally tell the world his secret."  (hook: clippers already running on frame 0)
  (u, d) => { const tC = WT(/^hair/, 0) ?? d * 0.42, tS = WT(/^secret/, 0) ?? d * 0.88; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1060); room(u);
    cur(540, 2560, 1.75, u < tC ? LOOK.kidL : LOOK.kid, null, u < tS ? 'neu' : 'sad'); if (u < tC + 0.3) shave(u + 0.25, 540, 1080, 230, clamp((tC + 0.3 - u) / 0.3), 0.72); if (u < tC + 0.6) locksFall(u + 0.4, 540, 880, 34, 360, tC + 0.2); g.restore(); flash(u - tC, 0.6);
    { const gl = (t, y, sz) => { g.save(); g.font = anton(sz); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe000'; g.shadowColor = 'rgba(255,214,0,1)'; for (const b of [110, 80, 55, 35, 18]) { g.shadowBlur = b * (0.85 + 0.15 * Math.sin(u * 5)); g.globalAlpha = 1; g.fillText(t, 540, y); } g.restore(); }; gl('WHY LONNIE WALKER', 230, 118); gl('CUT OFF HIS HAIR', 375, 128); } pop('WHY LONNIE WALKER', 540, 230, 118, '#ffe000', u + 0.3); pop('CUT OFF HIS HAIR', 540, 375, 128, '#ffe000', u + 0.3); if (u < tC + 0.3) { g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1060); shave(u + 0.25, 540, 1080, 230, clamp((tC + 0.3 - u) / 0.3), 0.72); g.restore(); } },
  // 1 "Three years later, with no mask… he stunned Steph Curry's Warriors."  (flash-forward to Game 4)
  (u, d) => { const tS = WT(/^stunned/, 1) ?? d * 0.6, k = clamp((u - tS + 0.6) / 1.1); g.save(); if (u > tS) shake(10 * clamp(1 - (u - tS) / 0.7)); cam(zoomIn(u, 1.1, 1.0, d), 560, 1250); celArena(u, { jump: u > tS ? 1.6 : 0.4, flash: u > tS ? 1.6 : 0.4 }); rimAt(950, 1000, 0.85);
    cur(400, 1760, 0.95, LOOK.lal, k > 0 ? shootPose(Math.min(k, 0.99)) : P.dribA, 'hap'); cur(740, 1770, 1.0, LOOK.cur, P.shoot, u > tS ? 'sad' : 'neu', { flip: true });
    const bk = clamp((k - 0.35) / 0.6); if (bk > 0 && bk < 1) { const [bx, by] = arcPt(400, 880, 908, 1000, 380, bk); ball(bx, by, 32, bk * 10); } g.restore();
    pop('3 YEARS LATER', 540, 230, 110, '#ffffff', u - 0.02); if (u > tS) { stamp(540, 520, 'STUNNED', u - tS, 120, GOLD); } },
  // 2 "When he was a kid, he was sexually abused."  (quiet, no details: a small kid alone in a dark room)
  (u, d) => { const tA = WT(/^abused/, 2) ?? d * 0.75; g.save(); cam(zoomIn(u, 1.0, 1.08, d + 1), 540, 1300); navyBg('#0d1222', '#03050b'); glow(780, 640, 420, '170,190,255', 0.16); g.fillStyle = '#1b2236'; g.fillRect(640, 480, 280, 340); g.strokeStyle = '#2c3654'; g.lineWidth = 10; g.strokeRect(640, 480, 280, 340); g.beginPath(); g.moveTo(780, 480); g.lineTo(780, 820); g.moveTo(640, 650); g.lineTo(920, 650); g.stroke(); g.fillStyle = '#121828'; g.fillRect(-400, 1720, W + 800, 600);
    cur(470, 1760, 0.62, LOOK.kid, null, 'sad'); g.restore();
    st1('AS A KID', 540, 260, 110, '#ffffff', { a: clamp(u / 0.35) }); if (u > tA - 0.3) st1('HE WAS ABUSED', 540, 400, 92, '#c9d1e0', { a: clamp((u - tA + 0.3) / 0.5) }); },
  // 3 'In fifth grade, he started growing his hair out to hide. He called it "a mask."'
  (u, d) => { const tG = WT(/^growing/, 3) ?? d * 0.3, tM = WT(/^mask/, 3) ?? d * 0.9, gr = clamp((u - tG) / 0.6); g.save(); cam(zoomIn(u, 1.04, 1.12, d), 540, 1150); navyBg('#141a2e', '#05070f'); glow(540, 1000, 520, '255,214,150', 0.1 + 0.12 * gr);
    cur(540, 1880, 0.85, gr < 0.5 ? LOOK.kid : LOOK.kidL, null, u > tM ? 'sad' : 'neu'); g.restore(); flash(u - tG - 0.3, 0.35);
    pop('5TH GRADE', 540, 230, 120, '#ffffff', u - 0.02); if (u > tG) pop('HE GREW IT TO HIDE', 540, 370, 84, '#c9d1e0', u - tG); if (u > tM - 0.2) pop('"A MASK"', 540, 520, 150, GOLD, u - tM + 0.2, { rot: -0.03 }); },
  // 4 "In 2018, the Spurs picked him in the first round of the NBA Draft."
  (u, d) => { const tP = WT(/^picked/, 4) ?? d * 0.35, tF = WT(/^first/, 4) ?? d * 0.6; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1200); navyBg('#0d1b3d', '#050a18'); glow(540, 1150, 620, '255,240,200', 0.2); flashes(700, 1500, 0.8);
    g.fillStyle = '#0b1633'; g.fillRect(140, 760, 800, 170); g.strokeStyle = '#c9d1e0'; g.lineWidth = 6; g.strokeRect(140, 760, 800, 170); st1('2018 NBA DRAFT', 540, 815, 66, '#ffffff'); if (u > tP) st1('PICK #18 · SPURS', 540, 885, 54, '#c4ced4', { a: clamp((u - tP) / 0.3) });
    cur(540, 1880, 0.88, LOOK.lsuit, u > tP ? P.flex : null, u > tP ? 'hap' : 'neu'); g.restore(); flash(u - tP, 0.5);
    pop('2018', 540, 240, 130, '#ffffff', u - 0.02); if (u > tF) stamp(540, 400, '1ST ROUND', u - tF, 100, GOLD); },
  // 5 "Everyone saw his potential… but he never found his place in the NBA."  (jerseys keep changing)
  (u, d) => { const tB = WT(/^never/, 5) ?? d * 0.5, tP = WT(/^place/, 5) ?? d * 0.78, sw = u > tB ? Math.floor((u - tB) / 0.38) % TEAMS.length : 0, tm = TEAMS[sw];
    g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1200); navyBg(u > tB ? '#1a1420' : '#1a2440', '#05070f'); if (u < tB) { glow(540, 1250, 640, '255,214,120', 0.32); for (let i = 0; i < 7; i++) { const k = (u * 0.6 + i / 7) % 1; g.fillStyle = `rgba(253,185,39,${0.5 * (1 - k)})`; g.beginPath(); g.moveTo(140 + i * 130, 1700 - k * 900); g.lineTo(170 + i * 130, 1740 - k * 900); g.lineTo(110 + i * 130, 1740 - k * 900); g.fill(); } }
    cur(540, 1880, 0.88, tm[0], null, u > tB ? 'sad' : 'hap'); g.restore(); if (u > tB) { const v = (u - tB) % 0.38; flash(v, 0.25, 0.08); st1(tm[1], 540, 720, 100, '#ffffff', { a: 0.9 }); }
    pop('EVERYONE SAW', 540, 230, 92, '#ffffff', u - 0.02); pop('THE POTENTIAL', 540, 365, 120, GOLD, u - 0.35); if (u > tP) stamp(540, 520, 'NO PLACE', u - tP, 100); },
  // 6 "In twenty twenty… the mask came off."
  (u, d) => { const tO = WT(/^off/, 6) ?? d * 0.8, tM = WT(/^mask/, 6) ?? d * 0.6; g.save(); cam(zoomIn(u, 1.0, 1.1, d), 540, 1150); room(u, '#1e1a2c', '#07060c');
    cur(540, 2080, 1.3, u < tO ? LOOK.kidL : LOOK.kid, null, u < tO ? 'neu' : 'hap'); if (u > tM - 0.6) { locksFall(u - tM + 0.6, 540, 900, 16, 300); if (u < tO + 0.3) shave(u, 540, 981, 171, 1, 0.8); } g.restore(); flash(u - tO, 0.75);
    pop('2020', 540, 240, 150, '#ffffff', u - 0.02); if (u > tO - 0.15) pop('THE MASK CAME OFF', 540, 400, 104, GOLD, u - tO + 0.15); },
  // 7 "Three years later. Game 4, Lakers against the Warriors. For three quarters, he didn't take a single shot."
  (u, d) => { const tG = WT(/^game$/i, 7) ?? d * 0.18, tQ = WT(/^quarters/, 7) ?? d * 0.62, tS = WT(/^shot/, 7) ?? d * 0.95, q = u < tQ ? 1 : Math.min(3, 1 + Math.floor((u - tQ) / 0.45));
    g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); celArena(u, { jump: 0.3, flash: 0.3 }); rimAt(950, 1000, 0.85); cur(420, 1770, 0.95, LOOK.lal, null, u > tQ ? 'sad' : 'neu'); cur(760, 1760, 0.95, LOOK.cur, Math.floor(u * 4) % 2 ? P.dribA : P.dribB, 'hap', { flip: true, ball: true }); g.restore();
    pop('3 YEARS LATER', 540, 230, 100, '#ffffff', u - 0.02); if (u > tG) scoreboard(440, 'WEST SEMIS · GAME 4', 'LAKERS vs WARRIORS', '#ffffff', clamp((u - tG) / 0.25));
    if (u > tQ) { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(200, 590, 680, 150); st1('Q' + q + ' · 0 SHOTS', 540, 668, 100, '#ff4d4d'); } },
  // 8 "Then the fourth quarter came."
  (u, d) => { const tF = WT(/^fourth/, 8) ?? d * 0.35; g.save(); if (u > tF) shake(14 * clamp(1 - (u - tF) / 0.5)); cam(zoomIn(u, 1.15, 1.05, d), 540, 1350); celArena(u, { jump: u > tF ? 1.2 : 0.3, flash: u > tF ? 1.4 : 0.3 }); glow(540, 1300, 600, '253,185,39', 0.25); cur(540, 1900, 1.0, LOOK.lal, P.hesi, 'neu', { ball: true }); g.restore(); flash(u - tF, 0.8);
    st1('Q3', 540, 470, 160, '#888888', { a: clamp(1 - (u - tF) / 0.1) }); if (u > tF) { pop('Q4', 540, 470, 240, GOLD, u - tF); pop('4TH QUARTER', 540, 260, 110, '#ffffff', u - tF - 0.15); } },
  // 9 "Bucket. Bucket. Fifteen points… and the go-ahead shot, right over Steph Curry."
  (u, d) => { const tF = WT(/^fifteen/, 9) ?? d * 0.34, tG = WT(/^go-ahead|^go$/, 9) ?? d * 0.6, tO = WT(/^over/, 9) ?? d * 0.82, n = Math.min(15, Math.floor(15 * clamp(u / Math.max(0.5, tF))));
    if (u < tG) { g.save(); cam(zoomIn(u, 1.05, 1.12, tG), 600, 1200); celArena(u, { jump: 1.4, flash: 1.4 }); shootLoop(u, LOOK.lal, 0.75, { def: LOOK.cur }); g.restore();
      pop('BUCKET!', 540, 230, 110, '#ffffff', u - 0.02); if (u > 0.75) pop('BUCKET!', 540, 230, 120, GOLD, u - 0.75); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(300, 330, 480, 260); st1(String(n), 540, 440, 200, GOLD); st1('POINTS IN Q4', 540, 555, 50, '#ffffff'); return; }
    const v = u - tG, k = clamp(v / 1.3); g.save(); if (v > 1.0) shake(12 * clamp(1 - (v - 1.0) / 0.6)); cam(lerp(1.0, 1.18, ease(clamp(v / 1.2))), 600, 1350); celArena(v, { jump: v > 1.0 ? 2 : 0.6, flash: v > 1.0 ? 2 : 0.6 }); rimAt(950, 1000, 0.85);
    cur(470, 1760, 0.98, LOOK.lal, shootPose(Math.min(k, 0.99)), 'hap'); cur(730, 1775, 1.0, LOOK.cur, P.shoot, v > 1.0 ? 'sad' : 'neu', { flip: true }); const bk = clamp((k - 0.35) / 0.6); if (bk > 0 && bk < 1) { const [bx, by] = arcPt(470, 860, 908, 1000, 420, bk); ball(bx, by, 32, bk * 10); } g.restore();
    pop('GO-AHEAD SHOT', 540, 240, 110, '#ffffff', v - 0.02); if (u > tO) stamp(540, 420, 'OVER STEPH', u - tO, 120, GOLD); },
  // 10 'After the game, LeBron said: "We don't win this game without Lonnie Walker."'
  (u, d) => { const tW = WT(/^we$/i, 10) ?? d * 0.38, tL = WT(/^lonnie/i, 10) ?? d * 0.82; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); navyBg('#2a1550', '#0b0618'); glow(540, 1300, 640, '253,185,39', 0.16); flashes(900, 1500, 0.6);
    cur(330, 1880, 0.88, LOOK.lbj, null, 'neu'); if (u > tL) cur(800, 1900, 0.85, LOOK.lal, P.flex, 'hap', { flip: true }); g.fillStyle = '#222'; g.fillRect(470, 1010, 16, 140); g.fillStyle = '#444'; g.beginPath(); g.arc(478, 1000, 26, 0, 7); g.fill(); g.restore(); flash(u - tL, 0.5);
    pop('LEBRON JAMES:', 540, 220, 96, GOLD, u - 0.02); if (u > tW - 0.1) { const a = clamp((u - tW + 0.1) / 0.2); g.save(); g.globalAlpha = a; g.fillStyle = '#120a24'; g.strokeStyle = GOLD; g.lineWidth = 8; g.beginPath(); g.roundRect(110, 300, 860, 360, 36); g.fill(); g.stroke(); g.beginPath(); g.moveTo(290, 656); g.lineTo(300, 715); g.lineTo(370, 656); g.fill(); g.restore();
      st1('"WE DON\'T WIN', 540, 375, 88, '#ffffff', { a }); st1('THIS GAME WITHOUT', 540, 480, 88, '#ffffff', { a: clamp((u - tW - d * 0.18) / 0.2) }); if (u > tL - 0.1) pop('LONNIE WALKER"', 540, 585, 96, GOLD, u - tL + 0.1); } },
  // 11 "The hair was gone. The secret was out."
  (u, d) => { const tS = WT(/^secret/, 11) ?? d * 0.6; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1250); navyBg('#1d1430', '#07050d'); glow(540, 1200, 640, '255,214,150', 0.2 + 0.1 * clamp((u - tS) / 0.5)); cur(540, 1880, 0.9, LOOK.lal, null, u > tS ? 'hap' : 'neu'); g.restore();
    pop('THE HAIR: GONE', 540, 240, 110, '#ffffff', u - 0.02); if (u > tS - 0.2) pop('THE SECRET: OUT', 540, 390, 110, GOLD, u - tS + 0.2); },
  // 12 'And that night, he posted three words: "Candle stay lit."'
  (u, d) => { const tC = WT(/^candle/i, 12) ?? d * 0.66, tY = WT(/^stay/i, 12) ?? d * 0.8, tLt = WT(/^lit/i, 12) ?? d * 0.92; g.save(); cam(zoomIn(u, 1.0, 1.1, d + 2), 540, 1200); navyBg('#0c0a14', '#020203'); candle(540, 1500, 1.0, clamp((u - tLt + 0.1) / 0.25)); g.restore();
    pop('THAT NIGHT HE POSTED:', 540, 200, 84, '#c9d1e0', u - 0.02); pop('CANDLE', 540, 360, 170, '#ffffff', u - tC); pop('STAY', 540, 520, 170, '#ffffff', u - tY); pop('LIT.', 540, 680, 190, GOLD, u - tLt); },
  // 13 "Follow for more."  (the candle keeps burning, no end card)
  (u, d) => { g.save(); cam(1.1, 540, 1200); navyBg('#0c0a14', '#020203'); candle(540, 1500, 1.0, 1); g.restore(); st1('CANDLE', 540, 360, 170, '#ffffff'); st1('STAY', 540, 520, 170, '#ffffff'); st1('LIT.', 540, 680, 190, GOLD);
     },
];
// 1-word captions of what the narrator says (KD video style, y 1460, gold key words). Lines 10 (LeBron quote bubble) and 12 (CANDLE STAY LIT) carry the words on screen already.
const NOCAP = new Set([10, 12]);
const KEY = /^(HAIR|SECRET|MASK|SPURS|POTENTIAL|PLACE|STUNNED|WARRIORS|STEPH|CURRY|CURRY'S|FIFTEEN|BUCKET|LONNIE|WALKER|CANDLE|LIT|2018|2020|FOURTH|ABUSED)$/;
const caption = (t) => { const i = WORDS.findIndex((w, k) => t >= w.s - 0.03 && t < (WORDS[k + 1] ? Math.min(WORDS[k + 1].s, w.e + 0.35) : w.e + 0.35)); if (i < 0) return; const w = WORDS[i].w.toUpperCase(); if (DIR) { if (WORDS[i].s < LINES[lineAt(t)].s - 0.2) return; const cs = [w, NUMW[w]].filter(Boolean); if (DRAWN.some((d) => cs.some((c) => new RegExp('(^|[^A-Z0-9])' + c.replace(/[-']/g, '.') + "([^A-Z0-9]|$)").test(d)))) return; } const p = 1 + 0.16 * clamp(1 - (t - WORDS[i].s) / 0.1); g.save(); g.translate(540, 1460); g.scale(p, p); st1(w, 0, 0, 120, KEY.test(w) && w !== 'ABUSED' ? GOLD : '#ffffff'); g.restore(); };
const SH = (i) => (LINES[i] && LINES[i].shot != null ? LINES[i].shot : i);
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
const SC = cv.width / W;
window.renderFrame = (f) => { const t = f / 30; T = t; DRAWN = []; g.setTransform(SC, 0, 0, SC, 0, 0); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); { const uu = t - s0; let pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; if (DIR) { const kw = WORDS.filter((w) => w.s <= t && t - w.s < 0.35 && KEY.test(w.w.toUpperCase())).pop(); if (kw) pk *= 1 + 0.045 * Math.pow(1 - (t - kw.s) / 0.35, 2); } const dr = DIR ? 16 : 5; g.translate(W / 2 + Math.sin(t * 0.8) * dr, H / 2 + Math.cos(t * 0.65) * dr); g.scale(pk * 1.012, pk * 1.012); g.translate(-W / 2, -H / 2); } S[SH(i)](t - s0, d); g.restore(); g.setTransform(SC, 0, 0, SC, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (!NOCAP.has(i)) caption(t);
  const u = t - s0; if (u < 0.08 && i > 0) { g.fillStyle = `rgba(255,255,255,${0.12 * (1 - u / 0.08)})`; g.fillRect(0, 0, W, H); }
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
// HD heads: Lonnie (owner's Gemini sheets: LS = locks/Spurs, LW = short hair/Lakers) + Curry and LeBron from curry-cantmiss
const SPRK = { LW: 'lw_neu', LW_SM: 'lw_hap', LW_SD: 'lw_sad', LS: 'ls_neu', LS_SM: 'ls_hap', LS_SD: 'ls_sad', CURRY: 'curry_face', LBFACE: 'lebron_face', LBFACE_SM: 'lebron_face_smile' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + MONT; window.ready = true; });
