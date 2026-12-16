// Jaylen Brown "Every time, he answered" — 14 shots, one per narration line (owner rules: action from frame 1, no gore, no end card).
const MONT = 1.5; // short hold after the last line
const booBubble = (x, y, s, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-110, -60, 220, 120, 50); g.fill(); g.beginPath(); g.moveTo(-20, 55); g.lineTo(-50, 110); g.lineTo(20, 55); g.fill(); g.restore(); g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); st1('BOO!', 0, 4, 74, '#d62828'); g.restore(); };
const thumbDown = (x, y, s, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); g.fillStyle = '#e8b48a'; g.beginPath(); g.roundRect(-40, -50, 80, 70, 14); g.fill(); g.beginPath(); g.roundRect(-16, 10, 32, 70, 14); g.fill(); g.restore(); };
const nightCourt = (u) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#04060f'); q.addColorStop(1, '#0d1424'); g.fillStyle = q; g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.4 * hash(i)})`; g.fillRect(hash(i + 2) * W, hash(i + 7) * 900, 3, 3); }
  g.fillStyle = '#1b2233'; g.fillRect(-400, 1550, W + 800, 700); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 6; g.beginPath(); g.ellipse(540, 1760, 380, 90, 0, 0, 7); g.stroke();
  g.fillStyle = '#3a3f4c'; g.fillRect(200, 760, 26, 800); g.fillStyle = '#e8e8ec'; g.fillRect(150, 700, 240, 150); g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.strokeRect(222, 760, 96, 66); g.strokeStyle = '#e67e22'; g.lineWidth = 9; g.beginPath(); g.ellipse(270, 860, 62, 14, 0, 0, 7); g.stroke();
  g.fillStyle = '#2b2f3a'; g.fillRect(880, 520, 18, 1040); glow(870, 530, 420, '255,214,150', 0.28); g.fillStyle = '#ffe6b0'; g.beginPath(); g.ellipse(870, 528, 40, 16, 0, 0, 7); g.fill(); glow(640, 1700, 360, '255,214,150', 0.14); };
const sneaker = (x, y, s, txt) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f2f2f4'; g.beginPath(); g.moveTo(-300, 40); g.quadraticCurveTo(-300, -120, -160, -130); g.lineTo(-20, -130); g.quadraticCurveTo(60, -40, 300, -10); g.quadraticCurveTo(340, 30, 300, 70); g.lineTo(-300, 70); g.closePath(); g.fill(); g.fillStyle = CEL; g.fillRect(-300, 60, 610, 34); g.fillStyle = '#d9d9de'; g.beginPath(); g.moveTo(-170, -110); g.lineTo(-60, -110); g.lineTo(-60, 20); g.lineTo(-170, 20); g.closePath(); g.fill(); g.restore(); g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.04); st1(txt, 90, -2, 64, '#111111', { maxW: 300 }); g.restore(); };
const bills = (u, n = 26) => { for (let i = 0; i < n; i++) { const x = hash(i) * W, y = ((hash(i + 3) * 2100 + u * (260 + hash(i + 5) * 200)) % 2100) - 150; g.save(); g.translate(x, y); g.rotate(Math.sin(T * 2 + i) * 0.6); g.fillStyle = '#5fae5b'; g.fillRect(-55, -26, 110, 52); g.strokeStyle = '#2f6b2c'; g.lineWidth = 4; g.strokeRect(-48, -20, 96, 40); g.fillStyle = '#2f6b2c'; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.restore(); } };
const money = (n) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const ROSTER = ['LEBRON', 'CURRY', 'DURANT', 'EMBIID', 'DAVIS', 'BOOKER', 'EDWARDS', 'HALIBURTON', 'HOLIDAY', 'TATUM', 'ADEBAYO'];
const CARDS = [['BOOED', 300, 330, -0.08], ['"TOO SMART"', 780, 440, 0.06], ['HEARTBROKEN', 310, 590, 0.05], ['"OVERPAID"', 770, 700, -0.05], ['SNUBBED', 540, 840, 0.03]];
const S = [
  // 0 "Four thousand fans booed a nineteen-year-old on his draft night… eight years later, he won them a championship." boos, then a flash-forward to the 2024 title
  (u, d) => { const tB = WT(/^booed$/, 0) ?? d * 0.35; g.save(); if (u > tB) shake(10 * clamp(1 - (u - tB) / 0.8)); cam(zoomIn(u, 1.08, 1.0, d), 540, 1150); navyBg('#0e1e3a', '#04070f'); glow(540, 900, 520, '255,240,200', 0.25);
    g.fillStyle = '#0b1633'; g.fillRect(140, 655, 800, 135); g.strokeStyle = '#c9d1e0'; g.lineWidth = 6; g.strokeRect(140, 655, 800, 135); st1('NBA DRAFT 2016', 540, 708, 62, '#ffffff'); st1('PICK #3', 540, 768, 44, '#ffd23f');
    cur(540, 1560, 0.82, LOOK.jbs, null, u > tB + 0.4 ? 'sad' : 'neu'); crowd(1520, 12, 1, 1, 1.3);
    for (let i = 0; i < 10; i++) { const t0 = i * 0.22 - 0.2, k = u - t0; if (k > 0) booBubble(i % 2 ? 120 + hash(i) * 260 : 700 + hash(i) * 260, 1500 - k * 260 - hash(i + 4) * 120, 0.7 + hash(i + 1) * 0.4, clamp(k / 0.15) * clamp(1.8 - k)); }
    for (let i = 0; i < 7; i++) thumbDown(100 + i * 150, 1470 + Math.abs(Math.sin(T * 6 + i)) * -30, 0.9); g.restore();
    pop('4,000', 540, 215, 160, '#ffffff', u - 0.02); pop('CELTICS FANS', 540, 345, 92, '#3ddc84', u - 0.32); if (u > tB) stamp(540, 1330, 'BOOED', u - tB, 150);
    const tE = WT(/^eight$/, 0) ?? d * 0.6, tC = WT(/^championship$/, 0) ?? tE + 1.2; if (u > tE) { const v = u - tE; g.save(); cam(zoomIn(v, 1.12, 1.0, 2), 540, 1200); celArena(v, { jump: 1.8, flash: 1.8 }); confetti(v, 90); cur(540, 1880, 0.86, LOOK.jb, P.flex, 'hap'); g.restore(); if (v < 0.12) { g.fillStyle = `rgba(255,255,255,${0.85 * (1 - v / 0.12)})`; g.fillRect(0, 0, W, H); }
      pop('8 YEARS LATER', 540, 230, 100, '#ffffff', v - 0.02); trophy(850, lerp(-300, 1180, back(clamp((v - 0.25) / 0.45))), 0.8, ''); if (u > tC) stamp(540, 400, '2024 CHAMPION', u - tC, 110, '#ffd23f'); } },
  // 1 'An NBA executive said he was "too smart" for the league.'
  (u, d) => { const tS = WT(/^smart/, 1) ?? d * 0.6; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1150); navyBg('#10131f', '#05060b'); phone(290, 900, -0.08, 'NBA EXEC', '“TOO SMART”', clamp(u / 0.25)); cur(780, 1880, 0.85, LOOK.jbs, null, 'neu', { flip: true }); g.restore();
    for (let i = 0; i < 5; i++) { const a = T * 1.6 + i * 1.26; st1('?', 780 + Math.cos(a) * 250, 1000 + Math.sin(a) * 120, 80, '#ffd23f', { a: clamp((u - 0.3 - i * 0.12) / 0.2) }); }
    pop('NBA EXECUTIVE:', 540, 230, 96, '#c9d1e0', u - 0.05); if (u > tS - 0.2) pop('"TOO SMART"', 540, 380, 150, '#ffd23f', u - tS + 0.2, { rot: -0.03 }); },
  // 2 "In 2017, his best friend Trevin died by suicide." (no faces, no details — empty driveway court at night)
  (u, d) => { const tF = WT(/^friend$/, 2) ?? d * 0.4, tT = WT(/^trevin$/, 2) ?? d * 0.55; g.save(); cam(zoomIn(u, 1.0, 1.06, d + 2), 540, 1000); nightCourt(u); ball(600, 1690, 40, 0); g.restore();
    st1('2017', 540, 240, 100, '#ffffff', { a: clamp(u / 0.4) }); if (u > tF) st1('HIS BEST FRIEND', 540, 380, 96, '#c9d1e0', { a: clamp((u - tF) / 0.4) }); if (u > tT) st1('TREVIN', 540, 520, 150, '#ffffff', { a: clamp((u - tT) / 0.5) }); },
  // 3 "The next night, he played anyway… and scored twenty-two. Trevin's age."
  (u, d) => { const tS = WT(/^scored$/, 3) ?? d * 0.55, tA = WT(/^trevin/, 3) ?? d * 0.8; if (u < tA) { g.save(); cam(zoomIn(u, 1.05, 1.12, d), 600, 1150); celArena(u, { jump: 0.9, flash: 0.9 }); shootLoop(u, LOOK.jb, 1.0, { def: LOOK.gsw }); g.restore();
      pop('THE NEXT NIGHT', 540, 250, 110, '#ffffff', u - 0.05); if (u > tS) { const n = Math.min(22, Math.floor((u - tS) / 0.04)); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(300, 330, 480, 260); pop(String(n), 540, 440, 200, '#ffd23f', 1); st1('POINTS', 540, 555, 50, '#ffffff'); } return; }
    const v = u - tA; navyBg('#0a0d16', '#020306'); glow(540, 900, 520, '255,214,150', 0.22); sneaker(540, 900, 1.25 + 0.05 * clamp(v / 2), 'RIP TLS'); pop('22', 540, 300, 220, '#ffd23f', v - 0.05); pop("TREVIN'S AGE", 540, 1260, 100, '#ffffff', v - 0.3); },
  // 4 "Then Boston gave him the biggest contract in NBA history… and everyone said: overpaid."
  (u, d) => { const tB = WT(/^biggest$/, 4) ?? d * 0.25, tO = WT(/^overpaid/, 4) ?? d * 0.85, k = clamp((u - tB) / 1.4); g.save(); cam(zoomIn(u, 1.08, 1.0, d), 540, 1200); navyBg('#06301a', '#021008'); bills(u); glow(540, 1400, 520, '255,240,180', 0.18); cur(540, 1880, 0.88, LOOK.jb, u > tB ? P.flex : null, u > tO ? 'neu' : 'hap'); g.restore();
    pop('2023', 540, 220, 80, '#ffffff', u - 0.05); if (u > tB) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(70, 290, 940, 190); st1(money(304000000 * ease(k)), 540, 380, 130, '#ffd23f', { maxW: 900 }); st1('BIGGEST CONTRACT AT THE TIME', 540, 540, 60, '#ffffff', { a: clamp((u - tB - 0.4) / 0.3) }); }
    if (u > tO) { stamp(540, 700, 'OVERPAID', u - tO, 130); thumbDown(180, 900, 1.2); thumbDown(900, 900, 1.2); } },
  // 5 "One year later, he guarded Luka Dončić for five games… and won Finals MVP."
  (u, d) => { const tF = WT(/^five$/, 5) ?? d * 0.45, tM = WT(/^finals$/, 5) ?? d * 0.75; if (u < tM) { const sx = 450 + Math.sin(u * 5) * 60; g.save(); cam(zoomIn(u, 1.1, 1.0, tM), 560, 1250); celArena(u, { jump: 0.8, flash: 0.9 }); cur(sx, 1780, 0.95, LOOK.mavs, Math.floor(u * 7) % 2 ? P.dribA : P.dribB, 'neu', { ball: true }); cur(sx + 300, 1790, 0.97, LOOK.jb, P.hesi, 'neu', { flip: true }); g.restore();
      pop('2024 FINALS', 540, 240, 110, '#ffffff', u - 0.05); st1('VS LUKA', 540, 370, 80, '#7fb8ff', { a: clamp((u - 0.4) / 0.3) }); if (u > tF) stamp(540, 520, '5 GAMES', u - tF, 110, '#ffd23f'); return; }
    const v = u - tM; g.save(); cam(zoomIn(v, 1.12, 1.0, 2), 540, 1200); celArena(v, { jump: 1.8, flash: 1.8 }); confetti(v, 90); cur(540, 1880, 0.86, LOOK.jb, P.flex, 'hap'); g.restore(); if (v < 0.1) { g.fillStyle = `rgba(255,255,255,${0.7 * (1 - v / 0.1)})`; g.fillRect(0, 0, W, H); }
    trophy(540, lerp(-200, 760, back(clamp(v / 0.45))), 1.3, ''); pop('FINALS MVP', 540, 250, 150, '#ffd23f', v - 0.1, { rot: -0.03 }); },
  // 6 "They even said he had the worst hairline ever." live-TV roast, light moment
  (u, d) => { const tH = WT(/^hairline$/, 6) ?? d * 0.6, tR = WT(/^ever$/, 6) ?? d * 0.8; navyBg('#14203a', '#060a14'); g.save(); cam(zoomIn(u, 1.0, 1.1, d), 540, 900);
    g.fillStyle = '#0b0f19'; g.beginPath(); g.roundRect(110, 520, 860, 640, 30); g.fill(); g.strokeStyle = '#c9d1e0'; g.lineWidth = 10; g.stroke(); g.save(); g.beginPath(); g.roundRect(120, 530, 840, 620, 24); g.clip(); g.fillStyle = '#1b3b2a'; g.fillRect(120, 530, 840, 620); face('JB', u > tR ? 'sad' : 'neu', 540, 880, 360);
    if (u > tH) { g.strokeStyle = '#ff3b3b'; g.lineWidth = 9; g.setLineDash([22, 16]); g.beginPath(); g.ellipse(540, 690, 190, 70, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.setLineDash([]); } g.restore();
    g.fillStyle = '#e8253a'; g.beginPath(); g.roundRect(150, 560, 150, 60, 10); g.fill(); st1('LIVE', 225, 592, 44, '#ffffff'); g.fillStyle = '#e8253a'; g.fillRect(120, 1060, 840, 90); st1('CELTICS BROADCAST', 540, 1107, 50, '#ffffff'); g.restore();
    for (let i = 0; i < 2; i++) { const k = u - 0.3 - i * 0.3; if (k > 0) bubble(i % 2 ? 860 : 220, 1410, 190, 90, 'LOL', 52, k); }
    pop('THE WORST', 540, 230, 120, '#ffffff', u - 0.05); if (u > tH - 0.15) pop('HAIRLINE EVER', 540, 370, 110, '#ffd23f', u - tH + 0.15); if (u > tR) stamp(540, 1335, 'ROASTED', u - tR, 110); },
  // 7 "But the worst disrespect came after that." re-hook: hard cut to black
  (u, d) => { const tW = WT(/^worst$/, 7) ?? d * 0.3; g.fillStyle = '#020308'; g.fillRect(0, 0, W, H); g.save(); if (u < 0.4) shake(14 * (1 - u / 0.4)); cam(lerp(1.2, 1.05, ease(clamp(u / d))), 540, 1300); const q = g.createRadialGradient(540, 1500, 40, 540, 1500, 480); q.addColorStop(0, 'rgba(200,210,255,0.3)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 600, W, 1400); cur(540, 1800, 1.0, LOOK.jb, null, 'sad'); g.restore();
    pop('WAIT.', 540, 300, 190, '#ffffff', u - 0.02); if (u > tW) { pop('THE WORST', 540, 500, 120, '#ff5a5a', u - tW); pop('WAS STILL COMING', 540, 630, 80, '#ffffff', u - tW - 0.25); } },
  // 8 "Team USA needed one more player for the Olympics… and picked his own teammate instead."
  (u, d) => { const tT = WT(/^teammate$/, 8) ?? d * 0.8; navyBg('#0b1430', '#04070f'); g.fillStyle = '#b22234'; g.fillRect(0, 170, W, 12); g.fillStyle = '#3c3b6e'; g.fillRect(0, 186, W, 12); st1('TEAM USA 2024', 540, 250, 96, '#ffffff');
    for (let i = 0; i < 12; i++) { const c = i % 2, r = Math.floor(i / 2), x = c ? 770 : 310, y = 350 + r * 78, last = i === 11; g.fillStyle = last ? (u > tT ? '#ffd23f' : 'rgba(255,255,255,0.12)') : 'rgba(255,255,255,0.08)'; g.fillRect(x - 210, y - 32, 420, 64); st1(last ? (u > tT ? 'D. WHITE' : (Math.floor(T * 4) % 2 ? '???' : '')) : ROSTER[i], x, y, 42, last && u > tT ? '#0b1430' : '#c9d1e0', { maxW: 380 }); }
    g.save(); cam(1.0, 540, 1200); cur(300, 1900, 0.8, LOOK.jb, null, u > tT ? 'sad' : 'neu'); if (u > tT) cur(800, 1900, 0.8, LOOK.dw, P.flex, 'hap', { flip: true }); g.restore();
    if (u > tT) { pop('HIS OWN TEAMMATE', 540, 880, 90, '#ffd23f', u - tT); stamp(300, 1020, 'SNUBBED', u - tT - 0.5, 90); } },
  // 9 "Then Jayson Tatum went down, and everyone said Boston was done."
  (u, d) => { const tD = WT(/^down/, 9) ?? d * 0.3, tN = WT(/^done/, 9) ?? d * 0.85; navyBg('#121722', '#05070c'); glow(540, 820, 520, '255,90,90', u > tD ? 0.18 : 0.08); face('JT', u > tD ? 'sad' : 'neu', 540, 760, 340);
    pop('JAYSON TATUM', 540, 230, 110, '#ffffff', u - 0.05); if (u > tD) stamp(540, 1130, 'TORN ACHILLES', u - tD, 100);
    if (u > tN) { card(300, 1330, -0.07, 'BOSTON IS DONE', clamp((u - tN) / 0.2)); card(780, 1360, 0.06, 'SEASON OVER?', clamp((u - tN - 0.15) / 0.2)); } },
  // 10 "So he scored almost twenty-nine a night, the most of his career."
  (u, d) => { const tN = WT(/^twenty-nine$|^29$/, 10) ?? d * 0.4, tM = WT(/^most$/, 10) ?? d * 0.7; dunkPlay(u % 1.7, LOOK.jb, { def: LOOK.nets }); if (u % 1.7 < 0.06) { g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, 0, W, H); }
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 150, W, 430); if (u > tN - 0.2) pop('28.7 PPG', 540, 290, 170, '#ffd23f', u - tN + 0.2); if (u > tM) pop('CAREER HIGH', 540, 460, 100, '#ffffff', u - tM); },
  // 11 'Booed. "Too smart." Heartbroken. "Overpaid." Snubbed.' the five slam in on their word
  (u, d) => { const RE = [/^booed/, /^too$/, /^heartbroken/, /^overpaid/, /^snubbed/]; g.save(); cam(1.04, 540, 1200); celArena(u, { jump: 0.2, flash: 0.3 }); cur(540, 1990, 0.82, LOOK.jb, null, 'neu'); g.restore(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, W, H);
    CARDS.forEach(([h, x, y, r], i) => { const t0 = WT(RE[i], 11) ?? i * d / 5; if (u > t0) { g.save(); if (u - t0 < 0.15) shake(10); card(x, y, r, h, 1); g.restore(); } }); },
  // 12 "And every single time… Jaylen Brown answered." stamps, then his name
  (u, d) => { const tE = WT(/^every$/, 12) ?? d * 0.1, tJ = WT(/^jaylen$/, 12) ?? d * 0.6; g.save(); cam(zoomIn(u, 1.04, 1.0, d), 540, 1200); celArena(u, { jump: u > tJ ? 1.8 : 0.4, flash: u > tJ ? 1.6 : 0.4 }); if (u > tJ) confetti(u - tJ, 90); cur(540, 1990, 0.82, LOOK.jb, u > tJ ? P.flex : null, u > tJ ? 'hap' : 'neu'); g.restore();
    if (u < tJ) { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, W, H); CARDS.forEach(([h, x, y, r], i) => { card(x, y, r, h, 1); stamp(x, y + 10, 'ANSWERED', u - tE - i * 0.18, 70, '#2ecc71'); }); return; }
    pop('JAYLEN BROWN', 540, 280, 150, '#ffffff', u - tJ); pop('ANSWERED.', 540, 440, 120, '#2ecc71', u - tJ - 0.35); },
  // 13 "Send this to your best friend."
  (u, d) => { g.save(); cam(1.0, 540, 1200); celArena(u + 3, { jump: 1.5, flash: 1.2 }); confetti(u + 2, 90); cur(540, 1900, 0.85, LOOK.jb, P.flex, 'hap'); g.restore();
    pop('SEND THIS TO', 540, 280, 110, '#ffffff', u - 0.02); pop('YOUR BEST FRIEND', 540, 430, 130, '#ffd23f', u - 0.3); },
];
// no 1-word captions (every shot has its own big text)
const NOCAP = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
const SH = (i) => (LINES[i] && LINES[i].shot != null ? LINES[i].shot : i);
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
const SC = cv.width / W;
window.renderFrame = (f) => { const t = f / 30; T = t; g.setTransform(SC, 0, 0, SC, 0, 0); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); { const uu = t - s0, pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; g.translate(W / 2 + Math.sin(t * 0.8) * 5, H / 2 + Math.cos(t * 0.65) * 5); g.scale(pk * 1.012, pk * 1.012); g.translate(-W / 2, -H / 2); } S[SH(i)](t - s0, d); g.restore(); g.setTransform(SC, 0, 0, SC, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  const u = t - s0; if (u < 0.08 && i > 0) { g.fillStyle = `rgba(255,255,255,${0.12 * (1 - u / 0.08)})`; g.fillRect(0, 0, W, H); }
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
// HD heads: Tatum + Derrick White (tatum-teacher cut, EDSR x4); Jaylen's own sheet (owner, Gemini) -> jb_* when it arrives
const SPRK = { JT: 'jt_neu', JT_SM: 'jt_hap', JT_SD: 'jt_sad', DW: 'dw_neu', DW_SM: 'dw_hap', DW_SD: 'dw_sad', JB: 'jb_neu', JB_SM: 'jb_hap', JB_SD: 'jb_sad', LK: 'lk_neu', LK_SM: 'lk_hap', LK_SD: 'lk_sad' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + MONT; window.ready = true; });
