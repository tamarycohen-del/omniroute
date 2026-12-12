// ---------- Durant: The Real MVP (shots anchored to narration lines) ----------
let LINES = [];
const OR = '#ef3b24', TB = '#007ac1';
const anton = (s) => `${s}px Anton, Impact, sans-serif`;
// style-1 on-screen text: Anton + hard drop shadow
const st1 = (s, x, y, size, col = '#ffffff', o = {}) => { if (!s) return; g.save(); g.font = anton(size); g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = size; while (g.measureText(s).width > (o.maxW || 960) && fs > 20) { fs -= 4; g.font = anton(fs); }
  g.globalAlpha = o.a ?? 1; g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillText(s, x + fs * 0.06, y + fs * 0.07); g.lineJoin = 'round'; g.lineWidth = fs * 0.09; g.strokeStyle = '#000'; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); };
const pop = (s, x, y, size, col, u, o = {}) => { if (u <= 0) return; const k = back(clamp(u / 0.22)); g.save(); g.translate(x, y); g.scale(lerp(1.8, 1, k), lerp(1.8, 1, k)); st1(s, 0, 0, size, col, { ...o, a: clamp(u / 0.1) }); g.restore(); };
const L0 = (i) => LINES[i] ? LINES[i].s : 0;
const zoomIn = (u, a = 1, b = 1.08, d = 4) => lerp(a, b, clamp(u / d));

// ---- backgrounds ----
const stage = (u, warm = 0) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#071328'); q.addColorStop(1, '#02060f'); g.fillStyle = q; g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(0,90,145,0.22)' : 'rgba(0,60,110,0.22)'; g.fillRect(i * 130 - 40, 0, 120, 1300); }
  glow(540, 520, 900, warm ? '255,190,120' : '120,190,255', 0.28); g.fillStyle = 'rgba(255,255,255,0.05)'; g.beginPath(); g.moveTo(420, -50); g.lineTo(660, -50); g.lineTo(980, 1500); g.lineTo(100, 1500); g.closePath(); g.fill();
  g.fillStyle = '#0b1220'; g.fillRect(-400, 1480, W + 800, 900); g.fillStyle = OR; g.fillRect(-400, 1480, W + 800, 10); };
const banner = (x, y) => { g.save(); g.fillStyle = TB; g.fillRect(x - 230, y, 460, 110); g.fillStyle = OR; g.fillRect(x - 230, y + 98, 460, 12); g.restore(); st1('2013-14 MVP', x, y + 52, 70, '#ffffff'); };
const podium = (x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); const q = g.createLinearGradient(-240, 0, 240, 0); q.addColorStop(0, '#3b2414'); q.addColorStop(0.5, '#6b4426'); q.addColorStop(1, '#2e1b0e'); g.fillStyle = q;
  g.beginPath(); g.moveTo(-260, 0); g.lineTo(260, 0); g.lineTo(220, 700); g.lineTo(-220, 700); g.closePath(); g.fill(); g.fillStyle = '#7a5130'; g.fillRect(-280, -24, 560, 34); g.fillStyle = TB; g.fillRect(-150, 380, 300, 110); g.fillStyle = OR; g.fillRect(-150, 478, 300, 12);
  g.restore(); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#222'; g.lineWidth = 8; g.beginPath(); g.moveTo(-60, -20); g.quadraticCurveTo(-70, -120, -20, -170); g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.ellipse(-14, -178, 16, 24, 0.5, 0, 7); g.fill(); g.restore(); };
const crowd = (y, n = 14, a = 1, lit = 0) => { g.save(); g.globalAlpha = a; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const x = (i + (r % 2) * 0.5) * (W / (n - 1)) - 20, yy = y + r * 70, s = 1 + r * 0.25; g.fillStyle = lit ? `rgba(${40 + r * 10},${50 + r * 10},${70 + r * 10},1)` : `rgb(${12 + r * 6},${16 + r * 6},${26 + r * 6})`; g.beginPath(); g.arc(x, yy, 34 * s, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, yy + 80 * s, 62 * s, 50 * s, 0, Math.PI, 0); g.fill(); g.fillRect(x - 62 * s, yy + 80 * s, 124 * s, 60); } g.restore(); };
// mom: always from behind / silhouette, never a face
const momBack = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); const c = o.col || '#1b1424'; g.fillStyle = c;
  g.beginPath(); g.moveTo(-120, 0); g.quadraticCurveTo(-130, -260, -95, -330); g.quadraticCurveTo(0, -380, 95, -330); g.quadraticCurveTo(130, -260, 120, 0); g.closePath(); g.fill();
  const arm = o.arm || 0; g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = 46; g.beginPath(); g.moveTo(90, -310); g.lineTo(90 + 60 * Math.sin(arm), -310 + 200 * Math.cos(arm)); g.stroke(); g.beginPath(); g.moveTo(-90, -310); g.lineTo(-90 - 60 * Math.sin(o.arm2 || 0), -310 + 200 * Math.cos(o.arm2 || 0)); g.stroke();
  g.fillRect(-28, -400, 56, 60); g.beginPath(); g.arc(0, -455, 72, 0, 7); g.fill(); g.beginPath(); g.arc(0, -520, 40, 0, 7); g.fill();
  g.strokeStyle = o.rim || 'rgba(255,200,140,0.55)'; g.lineWidth = 5; g.beginPath(); g.arc(0, -455, 74, -2.6, -0.5); g.stroke(); g.beginPath(); g.moveTo(96, -328); g.quadraticCurveTo(128, -260, 120, -20); g.stroke(); g.restore(); };
const kid = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); const c = o.col || '#152034'; g.fillStyle = c; g.beginPath(); g.ellipse(0, -150, 62, 110, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -300, 56, 0, 7); g.fill(); g.fillRect(-48, -60, 34, 60); g.fillRect(14, -60, 34, 60); g.restore(); };
// y of the hill curve (quadratic -50,1500 / 500,1300 / 1130,900) at screen x, so kid KD's feet stay on it
const hillY = (x) => { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2, bx = (1 - m) * (1 - m) * -50 + 2 * (1 - m) * m * 500 + m * m * 1130; if (bx < x) lo = m; else hi = m; } const m = lo; return (1 - m) * (1 - m) * 1500 + 2 * (1 - m) * m * 1300 + m * m * 900; };
const tear = (x, y, u, s = 1) => { const yy = y + (u % 1.2) * 90 * s; g.save(); g.fillStyle = 'rgba(170,225,255,0.95)'; g.beginPath(); g.moveTo(x, yy - 14 * s); g.quadraticCurveTo(x + 9 * s, yy, x, yy + 9 * s); g.quadraticCurveTo(x - 9 * s, yy, x, yy - 14 * s); g.fill(); g.restore(); };
const clockBig = (x, y, mm, size = 150) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(x - 230, y - 100, 460, 200); g.strokeStyle = OR; g.lineWidth = 8; g.strokeRect(x - 230, y - 100, 460, 200); g.restore(); st1(`${String(Math.floor(mm)).padStart(2, '0')}:${String(Math.floor((mm % 1) * 60)).padStart(2, '0')}`, x, y + 6, size, '#ffffff'); };
const card = (x, y, rot, name, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.fillStyle = '#f6f1e6'; g.fillRect(-170, -100, 340, 200); g.strokeStyle = OR; g.lineWidth = 8; g.strokeRect(-160, -90, 320, 180); g.restore(); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); st1('THANK YOU', 0, -38, 40, TB, { maxW: 290 }); st1(name, 0, 30, 54, '#1a1a1a', { maxW: 290 }); g.restore(); };
// KD = our animated player rig in the purple MVP-speech suit with the owner's Gemini head (neu / hap / sad / cry). Returns [eyeX, eyeY, size] for tears.
const SPR = {};
const kdS = (x, y, s, mood = 'neu', o = {}) => { const flip = o.flip ?? true; player(x, y, s, o.pose || P.stand, { look: mood === 'cry' ? LOOK.kdc : LOOK.kds, smile: mood === 'hap', sad: mood === 'sad', flip, noBall: true, noShadow: o.noShadow });
  return [x + (flip ? -1 : 1) * 4 * s, y - 858 * s, 150 * s]; };
// his mom Wanda = the same rig with the owner's Wanda head (faces right, toward KD, unless flip)
const wanda = (x, y, s, mood = 'neu', o = {}) => player(x, y, s, o.pose || P.stand, { look: LOOK.wanda, smile: mood === 'hap', sad: mood === 'sad', flip: o.flip ?? false, noBall: true, noShadow: o.noShadow });
// KD at the podium (behind it)
const kdPodium = (u, o = {}) => { const e = kdS(o.x ?? 600, o.y ?? 1560, o.s ?? 1.25, o.mood || 'neu'); podium(o.px ?? 600, o.py ?? 1190, o.ps ?? 1); return e; };
const tears2 = (e, u, s = 1) => { tear(e[0] - e[2] * 0.2, e[1] + e[2] * 0.1, u, s); tear(e[0] + e[2] * 0.2, e[1] + e[2] * 0.1, u - 0.5, s); };

// ---- shots (one per narration line) ----
const S = [
  // 0 hook: timer racing, he stops, turns, eyes fill
  (u, d) => { g.save(); const br = clamp((u - 4.95) / 0.5); cam(lerp(zoomIn(u, 1, 1.12, d), 1.9, ease(br)), lerp(560, 600, br), lerp(1000, 560, br)); stage(u); crowd(1640, 14, 0.9); const e = kdPodium(u, { mood: u > 4.95 ? 'cry' : u > 3.2 ? 'neu' : 'hap' }); if (u > 5.15) tears2(e, u - 5.15, 0.8); g.restore();
    if (u < 5.1) { g.save(); g.globalAlpha = clamp((5.1 - u) / 0.3); clockBig(540, 190, Math.min(23, u * 7.5), 130); g.restore(); } if (u > 4.0) { g.save(); g.globalAlpha = clamp((u - 4.0) / 0.4); glow(180, 1500, 380, '255,200,140', 0.45); momBack(180, 1960, 1.15, { rim: 'rgba(255,215,160,0.9)' }); /* hook: still a mystery woman (silhouette); her face is revealed at 'His mom, Wanda' */ g.restore(); } pop('WHO IS SHE?', 540, 1270, 130, '#ffd23f', u - 5.5); },
  // 1 the world cries: screens + phones
  (u) => { g.fillStyle = '#05070d'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { const x = 190 + (i % 2) * 700 * 0.0 + (i % 3) * 350, y = 420 + Math.floor(i / 3) * 620 + Math.sin(T * 2 + i) * 8; g.save(); g.translate(x, y); g.rotate((hash(i) - 0.5) * 0.12); g.fillStyle = '#111'; g.fillRect(-150, -260, 300, 520); g.fillStyle = TB; g.fillRect(-135, -240, 270, 480); g.beginPath(); g.rect(-135, -240, 270, 480); g.clip(); const e = kdS(0, 600, 0.85, 'cry', { noShadow: true }); if (u > 0.3 + i * 0.25) tears2(e, u + i, 0.5); g.restore(); }
    pop('THE WHOLE WORLD', 540, 1600, 110, '#ffffff', u - 0.1); pop('CRIED', 540, 1740, 150, '#ffd23f', u - 0.6); },
  // 2 May 2014: MVP trophy + counters
  (u, d) => { g.save(); cam(zoomIn(u, 1.05, 1, d), 540, 960); stage(u); g.restore(); banner(540, 190); kd(330, 1480, 1.05, u > 2.5 ? P.shoot : P.dribA, { smile: u > 2.5, holdBall: u > 2.5, jump: u > 2.5 ? 60 * Math.sin(clamp((u - 2.5) / 0.6) * Math.PI) : 0 });
    g.save(); g.translate(800, 1000 + 400 * (1 - back(clamp(u / 0.5)))); g.fillStyle = '#d9b44a'; g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.lineTo(40, -60); g.lineTo(-40, -60); g.closePath(); g.fill(); g.fillStyle = '#f2d36b'; g.beginPath(); g.ellipse(0, -160, 70, 100, 0, 0, 7); g.fill(); g.fillStyle = '#c99a2e'; g.fillRect(-90, 0, 180, 40); g.restore(); st1('MVP', 800, 1060, 60, '#1a1a1a');
    pop('MAY 2014', 540, 420, 90, '#ffffff', u); const k1 = clamp((u - 2.2) / 1.2), k2 = clamp((u - 4.6) / 1.6); if (u > 2.2) pop((32 * ease(k1)).toFixed(1) + ' PPG', 760, 1290, 92, '#ffd23f', u - 2.2); if (u > 4.6) pop(Math.round(41 * ease(k2)) + ' GAMES IN A ROW', 540, 1690, 90, '#ffffff', u - 4.6); if (u > 4.6) st1('25+ POINTS EVERY NIGHT', 540, 1800, 56, '#9fd3ff'); },
  // 3 thanking people: cards fly
  (u) => { g.save(); cam(1.05, 540, 1000); stage(u); kdPodium(u); g.restore(); const names = ['COACH', 'RUSS', 'SERGE', 'NICK', 'KENDRICK', 'REGGIE', 'STEVEN', 'DEREK', 'PERK', 'CALEB', 'JEREMY', 'HASHEEM']; for (let i = 0; i < names.length; i++) { const t0 = 0.8 + i * 0.42, k = u - t0; if (k < 0) continue; const fly = ease(clamp(k / 0.7)); g.save(); g.translate(lerp(560, 140 + (i % 4) * 267, fly), lerp(1150, 1610 + Math.floor(i / 4) * 125, fly)); g.scale(0.78, 0.78); card(0, 0, (hash(i) - 0.5) * 0.5, names[i], 1); g.restore(); } },
  // 4 ten, fifteen, twenty minutes
  (u, d) => { g.save(); cam(zoomIn(u, 1.1, 1.2, d), 580, 900); stage(u); kdPodium(u); g.restore(); const mm = u < d * 0.33 ? 10 : u < d * 0.66 ? 15 : 20; clockBig(540, 420, mm + (u % (d / 3)) * 1.5, 170); for (let i = 0; i < 6; i++) card(120 + i * 170, 1700 + Math.sin(T * 6 + i) * 20, (hash(i + 9) - 0.5) * 0.7, '...', 0.8); },
  // 5 re-hook: hard cut, music drops
  (u) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = 0.35; cam(1.4, 600, 600); kdS(600, 1560, 1.25, 'sad'); g.restore(); pop('WAIT.', 540, 820, 230, '#ffffff', u); pop('THAT WASN\'T WHY', 540, 1120, 90, '#ffd23f', u - 0.5); pop('PEOPLE CRIED', 540, 1240, 90, '#ffd23f', u - 0.9); },
  // 6 front row: mom silhouette, voice breaks
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.25, d), 420, 1100); stage(u, 1); crowd(1500, 12, 1, 1); glow(250, 1300, 420, '255,210,150', 0.35); wanda(250, 1880, 0.9, u > 3.8 ? 'sad' : 'hap'); const e = kdS(745, 1640, 1.05, u > 3.8 ? 'cry' : 'sad'); if (u > 4.0) tears2(e, u - 4.0, 0.7); g.restore(); pop('HIS MOM, WANDA', 540, 330, 100, '#ffd23f', u - 1.6); },
  // 7 first apartment: no bed, no furniture, hugging
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.1, d), 540, 1100); g.fillStyle = '#c9b89a'; g.fillRect(-200, -200, W + 400, 1500); g.fillStyle = '#8a6a48'; g.fillRect(-200, 1300, W + 400, 900); g.fillStyle = '#5b4632'; g.fillRect(-200, 1290, W + 400, 20);
    g.fillStyle = '#20314f'; g.fillRect(640, 380, 300, 400); g.strokeStyle = '#efe6d2'; g.lineWidth = 18; g.strokeRect(640, 380, 300, 400); g.beginPath(); g.moveTo(790, 380); g.lineTo(790, 780); g.moveTo(640, 580); g.lineTo(940, 580); g.stroke(); glow(790, 580, 360, '255,240,200', 0.18);
    const hug = clamp((u - 4.5) / 1.2); wanda(500, 1640, 0.85, 'hap', { flip: hug < 0.5 }); kd(lerp(220, 330, hug), 1640, 0.52, P.stand, { noBall: true, rigHead: true, smile: true, noShadow: true }); kd(lerp(790, 680, hug), 1640, 0.6, P.stand, { look: LOOK.bro, flip: true, noBall: true, noShadow: true, smile: true }); g.restore();
    pop('NO BED.', 540, 300, 120, '#ffffff', u - 1.4); pop('NO FURNITURE.', 540, 450, 110, '#ffffff', u - 2.3); if (u > 6.8) pop('"WE MADE IT"', 540, 1820, 96, '#ffd23f', u - 6.8); },
  // 8 summer nights: hill run + mom cheering
  (u, d) => { if (u < d * 0.55) { g.save(); cam(1, 540, 960); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#060a1c'); q.addColorStop(1, '#1b2340'); g.fillStyle = q; g.fillRect(0, 0, W, H); for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i)})`; g.fillRect(hash(i + 3) * W, hash(i + 5) * 900, 3, 3); } g.fillStyle = '#e8e6d8'; g.beginPath(); g.arc(860, 300, 70, 0, 7); g.fill();
      g.fillStyle = '#0d1a14'; g.beginPath(); g.moveTo(-50, 1920); g.lineTo(-50, 1500); g.quadraticCurveTo(500, 1300, 1130, 900); g.lineTo(1130, 1920); g.closePath(); g.fill(); const k = clamp(u / (d * 0.55)); const x = lerp(200, 820, k), y = hillY(x) + 40; g.save(); g.translate(x, y); g.rotate(0.12); kd(0, 0, 0.62, mixP(P.drive, P.dribA, 0.5 + 0.5 * Math.sin(T * 12)), { noBall: true, rigHead: true, noShadow: true }); g.restore(); g.restore(); pop('SUMMER NIGHTS', 540, 300, 100, '#ffffff', u - 0.2); pop('RUN THE HILL', 540, 430, 100, '#ffd23f', u - 0.8); }
    else { const v = u - d * 0.55; g.fillStyle = '#0a1220'; g.fillRect(0, 0, W, H); g.fillStyle = '#9b6234'; g.fillRect(0, 1250, W, 700); crowd(1100, 12, 1, 1); wanda(540, 1880, 1.15, 'hap', { pose: mixP(P.flex, P.stand, 0.25 + 0.25 * Math.sin(T * 14)), noShadow: true }); pop('EVERY GAME', 540, 330, 120, '#ffd23f', v); } },
  // 9 one plate, she goes to bed hungry
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.15, d), 540, 1000); g.fillStyle = '#2a1d14'; g.fillRect(0, 0, W, H); glow(540, 600, 700, '255,200,130', 0.35); g.fillStyle = '#6b4a2e'; g.fillRect(-100, 1150, W + 200, 900); kid(330, 1180, 0.9); kid(750, 1180, 1.0);
    const push = clamp((u - 1.0) / 1.0); g.fillStyle = '#efefe8'; g.beginPath(); g.ellipse(540 + lerp(0, -40, push), 1260, 150, 46, 0, 0, 7); g.fill(); g.fillStyle = '#c98f45'; g.beginPath(); g.ellipse(540 + lerp(0, -40, push), 1250, 80, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#1b1424'; g.lineCap = 'round'; g.strokeStyle = '#1b1424'; g.lineWidth = 70; g.beginPath(); g.moveTo(560, 1960); g.lineTo(540 + lerp(80, -10, push), lerp(1600, 1340, push)); g.stroke(); g.beginPath(); g.ellipse(540 + lerp(80, -10, push), lerp(1585, 1325, push), 46, 34, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,210,150,0.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(596, 1960); g.lineTo(576 + lerp(80, -10, push), lerp(1610, 1350, push)); g.stroke(); g.restore();
    pop('ONE PLATE', 540, 330, 120, '#ffffff', u - 0.3); if (u > 1.8) pop('SHE WENT TO BED HUNGRY', 540, 1700, 84, '#ffd23f', u - 1.8); },
  // 10 four words: silence, close-up
  (u, d) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); cam(lerp(1.6, 2.1, clamp(u / d)), 600, 600); stage(u, 1); const e = kdPodium(u, { mood: 'sad' }); tears2(e, u, 0.6); g.restore(); if (u > 1.2) { g.save(); g.globalAlpha = clamp((u - 1.2) / 0.4); for (let i = 0; i < 4; i++) { g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(390 + i * 100, 1700, 22, 0, 7); g.fill(); } g.restore(); } },
  // 11 YOU'RE THE REAL MVP: mom stands, crowd stands
  (u, d) => { g.save(); cam(zoomIn(u, 1.05, 1, 1.5), 540, 1000); stage(u, 1); crowd(1500 - 40 * clamp(u / 0.8), 12, 1, 1); glow(330, 1300, 520, '255,210,150', 0.4 + 0.2 * Math.sin(T * 3)); wanda(320, 1880, 0.92, 'sad'); const e = kdS(745, 1640, 1.05, 'cry'); tears2(e, u, 0.7); g.restore();
    pop("YOU'RE THE", 540, 330, 120, '#ffffff', u); pop('REAL MVP', 540, 500, 190, '#ffd23f', u - 0.35); if (u > LINES[11].e - LINES[11].s + 0.45) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, 1640, W, 220); st1('SEND THIS TO THE PERSON', 540, 1710, 62, '#ffffff'); st1('WHO SACRIFICED FOR YOU ❤', 540, 1800, 62, '#ffd23f'); } },
];
// 1-word captions (Duncan DNA), lines with big on-screen text skip captions
const NOCAP = new Set([2, 5, 11]);
const KEY = /^(EVERYONE|BROKE|WORLD|CRY|MVP|DURANT|MOM|WANDA|HUNGRY|BED|FURNITURE|HILL|FOOD|FOUR|REAL|BREAKS|CRIED|ONE|TWENTY-THREE)$/;
const caption = (t) => { const i = WORDS.findIndex((w, k) => t >= w.s - 0.03 && t < (WORDS[k + 1] ? Math.min(WORDS[k + 1].s, w.e + 0.35) : w.e + 0.35)); if (i < 0) return; const w = WORDS[i].w.toUpperCase(); const p = 1 + 0.16 * clamp(1 - (t - WORDS[i].s) / 0.1); g.save(); g.translate(540, 1460); g.scale(p, p); st1(w, 0, 0, 120, KEY.test(w) ? '#ffd23f' : '#ffffff'); g.restore(); };
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
window.renderFrame = (f) => { const t = f / 30; T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); S[i](t - s0, d); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 500; k++) { g.fillStyle = hash(k + f * 3.1) > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'; g.fillRect(hash(k * 1.3 + f) * W, hash(k * 2.7 + f * 3) * H, 2, 2); }
  if (!NOCAP.has(i)) caption(t);
  const u = t - s0; if (u < 0.08 && i > 0) { g.fillStyle = `rgba(255,255,255,${0.12 * (1 - u / 0.08)})`; g.fillRect(0, 0, W, H); }
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
const SPRK = { KDS: 's_neu', KDS_SM: 's_hap', KDS_SD: 's_sad', KDC: 'cry_g', KDJ: 'j_neu', KDJ_SM: 'j_hap', KDJ_SD: 'j_sad', KDK: 'k_neu', KDK_SM: 'k_hap', KDK_SD: 'k_sad', WAN: 'w_neu', WAN_SM: 'w_hap', WAN_SD: 'w_sad' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + 2.4; window.ready = true; });
