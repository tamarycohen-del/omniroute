// Wemby Doomsday — 13 shots, one per voice line (voice.py). Wemby wears the green hooded cloak for the whole video (Doom-style homage, no mask, no logos).
// Opening = the owner's trailer dialogue (music removed) + Wemby's real "Yeah. Absolutely." Then the free narration.
// Owner rules: action + big text from frame 1, something new every second, no end card, text above y 1500 and off the right rail.
const VER = +(new URLSearchParams(location.search).get('v') || 1);
const HOOK = new URLSearchParams(location.search).get('hook') || '';
// Trial Reels (owner, Dec 21): ?cap=red|green|yellow|blue|orange paints ALL on-screen text in one glowing neon colour (style of the owner's reference reel)
const NEON = { red: ['#ff5a5a', '255,30,30'], green: ['#5cff7e', '40,255,90'], yellow: ['#ffe45c', '255,205,0'], blue: ['#5ce4ff', '0,190,255'], orange: ['#ffa94d', '255,130,0'], pink: ['#ff6ee0', '255,30,200'], gold: ['#ffd54a', '255,190,40'] }[new URLSearchParams(location.search).get('cap')] || null;
// ?cap=gold is three-tone: big text gold, mid text white, small labels grey (the white/gold throne look)
const GOLDMODE = new URLSearchParams(location.search).get('cap') === 'gold';
// every ?cap= colour: captions glow only in the opening (hook + YEAH. ABSOLUTELY., first 8.5 s); after that every caption is a plain bold colour (no halo)
const GLOWTXT = () => !NEON || T < 8.5;
const tone = (size) => !GOLDMODE ? NEON : size >= 100 ? NEON : size >= 56 ? ['#ffffff', '255,240,200'] : ['#c9ccd3', '190,195,210'];
const st1 = (s, x, y, size, col = '#ffffff', o = {}) => { if (!NEON || !s) return st1_base(s, x, y, size, col, o);
  if (!GLOWTXT()) return st1_base(s, x, y, size, tone(size)[0], o);
  const a = o.a == null ? 1 : o.a; g.save(); g.globalAlpha = a; let fs = size; g.font = anton(fs); while (g.measureText(s).width > (o.maxW || 860) && fs > 20) { fs -= 4; g.font = anton(fs); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; const tn = tone(size); g.fillStyle = tn[0]; g.shadowColor = `rgba(${tn[1]},1)`; for (const b of [130, 80, 42, 18]) { g.shadowBlur = b * fs / 130; g.fillText(s, x, y); } g.restore();
  st1_base(s, x, y, size, tone(size)[0], o); };
const board = (y, l, r, ls, rs, tag, a = 1, hi = '') => { if (!NEON) return board_base(y, l, r, ls, rs, tag, a, hi);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,10,20,0.9)'; g.beginPath(); g.roundRect(120, y - 120, 840, 240, 26); g.fill(); g.shadowColor = `rgba(${NEON[1]},1)`; g.shadowBlur = GLOWTXT() ? 24 : 0; g.strokeStyle = NEON[0]; g.lineWidth = 6; g.stroke(); g.restore();
  st1(tag, 540, y - 70, 44, '#fff', { a }); st1(l, 300, y - 5, 54, '#fff', { a }); st1(r, 780, y - 5, 54, '#fff', { a }); st1(String(ls), 300, y + 70, 90, '#fff', { a }); st1(String(rs), 780, y + 70, 90, '#fff', { a }); st1('—', 540, y + 70, 70, '#fff', { a }); };
const stamp = (x, y, txt0, u, size = 120, col = RED) => stamp_base(x, y, txt0, u, size, NEON ? tone(size)[0] : col);
const CLEAN = new URLSearchParams(location.search).has('clean'); // ?clean = no text at all (first frames for the Agnes test clip) // 1 = comeback story, 2 = "always second"
const GRN = '#39ff7a', GRN_RGB = '57,255,122', SIL = '#c4ced4';
LOOK.wb = Object.assign({}, LOOK.sas, { spriteKey: 'WB', headK: 1.0, skin: '#c47f4f', skinD: '#8f5a36', jc: '#c4ced4', jc2: '#a7b1b8', trim: '#111111', side: '#111111', name: 'SPURS', num: '1', numc: '#111111', numo: '#ffffff', shoeCol: '#111111', shoeBack: '#e8e8e8' });
LOOK.sga = { spriteKey: 'SG', headK: 1.0, skin: '#a35e38', skinD: '#74402a', name: '', num: '', numc: '#2147a0', numo: '#2147a0', jc: '#2147a0', jc2: '#183578', trim: '#0d0f14', side: '#0d0f14', sole: '#111111', shoeCol: '#111111', shoeBack: '#111111', longSleeve: true, glove: '#111111', pants: true, pantsCol: '#1c3d8a', noV: true, beard: false, band: null, hair: false };
LOOK.doc = Object.assign({}, LOOK.sga, { spriteKey: null, skin: '#e0b89a', skinD: '#b88f72', jc: '#f4f6fa', jc2: '#dde2ea', pantsCol: '#6f7d96', glove: null, hair: true, shoeCol: '#333333', shoeBack: '#333333' });
LOOK.okc = Object.assign({}, LOOK.sas, { spriteKey: null, num: '', skin: '#8d5a3a', skinD: '#633e27', jc: '#007ac1', jc2: '#005f96', trim: '#ef3b24', side: '#ef3b24', name: 'OKC', numc: '#ffffff', numo: '#ef3b24', shoeCol: '#007ac1', shoeBack: '#ef3b24' });
LOOK.okc2 = Object.assign({}, LOOK.okc, { skin: '#c68258', skinD: '#86583b' });
LOOK.nyk = Object.assign({}, LOOK.okc, { jc: '#006bb6', jc2: '#00559a', trim: '#f58426', side: '#f58426', name: 'KNICKS', numo: '#f58426', shoeBack: '#f58426' });
LOOK.nyk2 = Object.assign({}, LOOK.nyk, { skin: '#c68258', skinD: '#86583b' });
// green-glow title (Anton + drop shadow from st1); shrinks like st1 so the glow matches the text
const gT = (t, x, y, sz, col = '#ffffff', u = 0, glc = `rgba(${GRN_RGB},1)`, a = 1) => { if (!t || a <= 0) return; g.save(); g.globalAlpha = a; let fs = sz; g.font = anton(fs); while (g.measureText(t).width > 860 && fs > 20) { fs -= 4; g.font = anton(fs); }
  if (NEON) { const tn = tone(sz); col = tn[0]; glc = `rgba(${tn[1]},1)`; }
  if (NEON && !GLOWTXT()) { g.restore(); st1(t, x, y, fs, col, { a }); return; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.shadowColor = glc; for (const b of [90, 55, 30, 14]) { g.shadowBlur = b * (0.85 + 0.15 * Math.sin(u * 5)); g.fillText(t, x, y); } g.restore(); st1(t, x, y, fs, col, { a }); };
const gPop = (t, x, y, sz, col, u, au = 0) => { if (u <= 0) return; const k = back(clamp(u / 0.22)); g.save(); g.translate(x, y); g.scale(lerp(1.7, 1, k), lerp(1.7, 1, k)); gT(t, 0, 0, sz, col, au, undefined, clamp(u / 0.1)); g.restore(); };
const bolt = (x0, y0, x1, y1, seed, a = 1, wd = 6) => { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0, y0); const n = 9;
  for (let k = 1; k <= n; k++) { const t = k / n, j = k < n ? (hash(seed * 31 + k) - 0.5) * 110 : 0; g.lineTo(lerp(x0, x1, t) + j, lerp(y0, y1, t) + (k < n ? (hash(seed * 17 + k) - 0.5) * 40 : 0)); }
  g.shadowColor = GRN; g.shadowBlur = 30; g.strokeStyle = `rgba(110,255,150,${a})`; g.lineWidth = wd; g.stroke(); g.shadowBlur = 0; g.strokeStyle = `rgba(235,255,240,${a})`; g.lineWidth = wd * 0.35; g.stroke(); g.restore(); };
// green energy around Wemby: soft glow + short bolts that flicker 12x a second
const aura = (x, y, s, a = 1, n = 3) => { if (a <= 0) return; glow(x, y - 520 * s, 560 * s, GRN_RGB, 0.32 * a);
  for (let k = 0; k < n; k++) { const sd = Math.floor(T * 12) * 7 + k * 13; if (hash(sd) > 0.35) { const side = k % 2 ? 1 : -1; bolt(x + side * (150 + hash(sd + 1) * 170) * s, y - (1000 - hash(sd + 4) * 150) * s, x + side * (90 + hash(sd + 2) * 140) * s, y - (420 + hash(sd + 5) * 300) * s, sd, a * 0.95, 5); } } };
// the floor-length cloak, drawn behind the body (the hood is part of the face sprite); flare = wind (0..1)
const cloak = (x, y, s, o = {}) => { const fl = o.flare || 0, w = T * 2.4 + x * 0.013, jp = (o.jumpH || 0) * s; g.save(); g.translate(x, y - jp); g.scale(s, s);
  const sw = Math.sin(w) * 16 + fl * 70, top = -760, L = -200 - fl * 190 + sw, R = 200 + fl * 120 + sw * 0.6;
  const gr = g.createLinearGradient(0, top, 0, -20); gr.addColorStop(0, o.c1 || '#1d6040'); gr.addColorStop(1, o.c2 || '#0b2a1b'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(-105, top); g.quadraticCurveTo(-165 - fl * 90, -400, L, -36 + Math.sin(w * 1.3) * 10);
  for (let k = 1; k <= 6; k++) { const xx = lerp(L, R, k / 6); g.quadraticCurveTo(xx - (R - L) / 12, -26 + (k % 2 ? 22 : -8) + Math.sin(w * 1.7 + k) * 9, xx, -36 + Math.sin(w * 1.3 + k) * 10); }
  g.quadraticCurveTo(165 + fl * 60, -400, 105, top); g.closePath(); g.fill(); g.strokeStyle = 'rgba(212,175,55,0.6)'; g.lineWidth = 5; g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 10; for (const fx of [-0.45, 0, 0.45]) { g.beginPath(); g.moveTo(fx * 120, top + 120); g.quadraticCurveTo(fx * 170 + sw * 0.5, -360, fx * 210 + sw, -60); g.stroke(); } g.restore(); };
// shoulder drape + silver medallions + chain, drawn over the body
const capeFront = (x, y, s, o = {}) => { const jp = (o.jumpH || 0) * s; g.save(); g.translate(x, y - jp); g.scale(s, s);
  for (const sd of [-1, 1]) { g.fillStyle = '#1b5a3c'; g.beginPath(); g.ellipse(sd * 74, -722, 62, 30, sd * 0.25, 0, 7); g.fill(); g.strokeStyle = 'rgba(212,175,55,0.6)'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#d8dde2'; g.beginPath(); g.arc(sd * 62, -700, 20, 0, 7); g.fill(); g.strokeStyle = '#8a939b'; g.lineWidth = 4; g.stroke(); }
  g.strokeStyle = '#b9c0c7'; g.lineWidth = 5; g.setLineDash([9, 6]); g.beginPath(); g.moveTo(-50, -694); g.quadraticCurveTo(0, -650, 50, -694); g.stroke(); g.setLineDash([]); g.restore(); };
const wemby = (x, y, s, pose, mood = 'neu', o = {}) => { cloak(x, y, s, o); const r = curF(x, y, s, LOOK.wb, pose, mood, o); if (!o.noFront) capeFront(x, y, s, o); return r; };
// SGA's stretching arm (Mister-Fantastic-style homage): a blue tube from his hand to the target, black glove at the end
const stretch = (hx, hy, tx, ty, k, s = 1) => { if (k <= 0) return; const ex = lerp(hx, tx, k), ey = lerp(hy, ty, k), mx = (hx + ex) / 2, my = (hy + ey) / 2 - 60 * Math.sin(k * Math.PI) - 18 * Math.sin(T * 9);
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#183578'; g.lineWidth = 46 * s; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.strokeStyle = '#2a56b8'; g.lineWidth = 30 * s; g.stroke();
  g.fillStyle = '#111111'; g.beginPath(); g.arc(ex, ey, 34 * s, 0, 7); g.fill(); g.restore(); };
const doomBg = (u, o = {}) => { navyBg('#0d2419', '#020604'); glow(540, 650, 950, GRN_RGB, 0.1 + 0.04 * Math.sin(u * 3));
  g.fillStyle = 'rgba(5,14,10,0.9)'; g.beginPath(); g.moveTo(-400, 1080); for (let k = 0; k <= 12; k++) g.lineTo(-400 + k * 157, 1000 - hash(k * 4.3) * 260 - (k % 3 === 0 ? 120 : 0)); g.lineTo(W + 400, 1500); g.lineTo(-400, 1500); g.fill();
  for (let k = 0; k < 46; k++) { const sx = hash(k * 3.1) * 1080, sp = 60 + hash(k * 7.7) * 140, yy = 1900 - ((u * sp + hash(k * 5.3) * 1900) % 2100); g.fillStyle = `rgba(140,255,170,${0.25 + 0.45 * hash(k)})`; g.fillRect(sx + Math.sin(u + k) * 20, yy, 5, 5); }
  const fl = g.createLinearGradient(0, 1480, 0, 1920); fl.addColorStop(0, '#12291e'); fl.addColorStop(1, '#030806'); g.fillStyle = fl; g.fillRect(-400, 1480, W + 800, 900); g.strokeStyle = `rgba(${GRN_RGB},0.3)`; g.lineWidth = 4; g.beginPath(); g.moveTo(-400, 1480); g.lineTo(W + 400, 1480); g.stroke();
  if (o.storm) { const q = u * 2.6, sd = Math.floor(q); if (hash(sd * 9.1) > 0.4 && q % 1 < 0.16) { g.fillStyle = 'rgba(170,255,195,0.16)'; g.fillRect(-400, -400, W + 800, H + 800); bolt(hash(sd) * 1080, -80, hash(sd + 3) * 1080, 900, sd, 0.9, 8); } } };
const hospBg = () => { navyBg('#25415a', '#0e1a28'); g.fillStyle = '#1a2d40'; g.fillRect(-400, 1480, W + 800, 900); g.fillStyle = 'rgba(255,255,255,0.06)'; for (let k = 0; k < 9; k++) g.fillRect(-400 + k * 220, 1480, 6, 900); };
// X-ray light box: chest + right shoulder bones, a red clot that pulses
const xray = (x, y, s, u, clot) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#0a1622'; g.beginPath(); g.roundRect(-330, -260, 660, 520, 24); g.fill(); g.strokeStyle = '#8fb6d9'; g.lineWidth = 8; g.stroke();
  glow(0, 0, 420, '120,180,255', 0.18); g.strokeStyle = 'rgba(230,240,255,0.9)'; g.lineCap = 'round'; g.lineWidth = 16; g.beginPath(); g.moveTo(-40, -220); g.lineTo(-40, 240); g.stroke();
  for (let k = 0; k < 5; k++) { g.lineWidth = 11; g.beginPath(); g.moveTo(-40, -150 + k * 75); g.quadraticCurveTo(-200, -170 + k * 75, -250, -60 + k * 75); g.stroke(); g.beginPath(); g.moveTo(-40, -150 + k * 75); g.quadraticCurveTo(110, -170 + k * 75, 160, -60 + k * 75); g.stroke(); }
  g.lineWidth = 18; g.beginPath(); g.moveTo(-40, -200); g.lineTo(180, -195); g.stroke(); g.beginPath(); g.arc(215, -170, 42, 0, 7); g.stroke(); g.beginPath(); g.moveTo(230, -130); g.lineTo(270, 230); g.stroke();
  if (clot > 0) { const p = 1 + 0.25 * Math.sin(u * 12); glow(190, -150, 150 * p, '255,40,40', 0.6 * clot); g.fillStyle = `rgba(255,50,50,${clot})`; g.beginPath(); g.arc(190, -150, 26 * p, 0, 7); g.fill(); g.strokeStyle = `rgba(255,80,80,${clot})`; g.lineWidth = 6; g.beginPath(); g.arc(190, -150, 70 + 30 * ((u * 2) % 1), 0, 7); g.stroke(); }
  g.restore(); };
const spursArena = (u, o = {}) => { arena(u, o); g.fillStyle = '#0d0d0f'; g.fillRect(-400, 1320, W + 800, 70); g.fillStyle = SIL; g.fillRect(-400, 1384, W + 800, 10); };
const okcArena = (u, o = {}) => { arena(u, o); g.fillStyle = '#007ac1'; g.fillRect(-400, 1320, W + 800, 70); g.fillStyle = '#ef3b24'; g.fillRect(-400, 1384, W + 800, 10); };
// ---- owner refs (Dec 20): our own drawn versions of the film's looks, no frames copied ----
// 1) battlefield: smoky ruined field, broken statue on a pedestal, wreckage, golden light breaking through dark clouds. o.court = cracked court + rim (the game is played here)
const battleBg = (u, o = {}) => { const sk = g.createLinearGradient(0, 0, 0, 1200); sk.addColorStop(0, '#15181d'); sk.addColorStop(0.6, '#2c2c2a'); sk.addColorStop(1, '#3d3a33'); g.fillStyle = sk; g.fillRect(-400, -400, W + 800, 1700);
  glow(230, 560, 520, '255,185,90', 0.42); glow(880, 360, 460, '255,200,110', 0.32); glow(560, 980, 700, '255,170,80', 0.12);
  if (o.inc) o.inc(0);   // far-away layer in the sky (behind the clouds, the horizon and the statue)
  for (let k = 0; k < 14; k++) { const cx = ((hash(k * 1.7) * 1500 + u * (8 + hash(k) * 14)) % 1700) - 300, cy = 120 + hash(k * 3.9) * 820, r = 180 + hash(k * 2.3) * 260; const cg = g.createRadialGradient(cx, cy, 0, cx, cy, r); cg.addColorStop(0, `rgba(12,13,16,${0.55 + 0.3 * hash(k * 5)})`); cg.addColorStop(1, 'rgba(12,13,16,0)'); g.fillStyle = cg; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  // horizon wreckage
  g.fillStyle = '#1a1b1c'; g.beginPath(); g.moveTo(-400, 1220); for (let k = 0; k <= 16; k++) { const x = -400 + k * 118; g.lineTo(x, 1150 - hash(k * 7.1) * (k % 4 === 1 ? 190 : 70)); g.lineTo(x + 50, 1170 - hash(k * 3.3) * 60); } g.lineTo(W + 400, 1240); g.lineTo(-400, 1240); g.fill();
  g.strokeStyle = '#2a2b2c'; g.lineWidth = 10; for (let k = 0; k < 6; k++) { const x = 60 + hash(k * 9.2) * 960, y = 1120 + hash(k * 4.4) * 60; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70 * (hash(k) - 0.5) * 2, y - 90 - hash(k * 2) * 60); g.stroke(); }
  // ruined statue on its pedestal (legs and cape only, the top broken off)
  g.save(); g.translate(330, 0); g.fillStyle = '#4a4a46'; g.fillRect(-90, 820, 180, 360); g.fillStyle = '#56564f'; g.fillRect(-110, 800, 220, 40); g.fillStyle = '#5e5d56'; g.beginPath(); g.moveTo(-60, 800); g.lineTo(-50, 520); g.lineTo(-10, 520); g.lineTo(-5, 800); g.fill(); g.beginPath(); g.moveTo(10, 800); g.lineTo(20, 520); g.lineTo(60, 520); g.lineTo(60, 800); g.fill();
  g.beginPath(); g.moveTo(-70, 530); g.lineTo(80, 530); g.lineTo(95, 430); g.lineTo(40, 410); g.lineTo(0, 445); g.lineTo(-50, 400); g.lineTo(-85, 440); g.fill(); g.fillStyle = 'rgba(255,190,110,0.18)'; g.fillRect(-90, 820, 30, 360); g.restore();
  if (o.inc) o.inc(1);   // the burning crack + chunks, in front of the statue
  const gr = g.createLinearGradient(0, 1180, 0, 1920); gr.addColorStop(0, '#2b2924'); gr.addColorStop(1, '#0e0d0b'); g.fillStyle = gr; g.fillRect(-400, 1180, W + 800, 1100);
  for (let k = 0; k < 40; k++) { const x = hash(k * 2.9) * 1300 - 110, y = 1220 + hash(k * 6.1) * 700, r = 6 + hash(k) * 16; g.fillStyle = `rgba(${20 + hash(k * 3) * 30},${18 + hash(k * 3) * 26},16,0.9)`; g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0, 0, 7); g.fill(); }
  if (o.court) { g.save(); g.strokeStyle = 'rgba(225,210,180,0.35)'; g.lineWidth = 8; g.beginPath(); g.moveTo(-200, 1420); g.lineTo(1280, 1420); g.stroke(); g.beginPath(); g.moveTo(540, 1420); g.lineTo(540, 1980); g.stroke(); g.beginPath(); g.ellipse(540, 1700, 260, 90, 0, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(10,9,8,0.8)'; g.lineWidth = 5; for (let k = 0; k < 5; k++) { let x = 100 + k * 220, y = 1430; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += (hash(k * 9 + j) - 0.5) * 90; y += 90; g.lineTo(x, y); } g.stroke(); } g.restore(); if (o.rim !== false) rimAt(950, 1000, 0.85); }
  for (let k = 0; k < 4; k++) { const y = 1250 + k * 170, a = 0.16 + 0.06 * Math.sin(u * 0.7 + k), x0 = ((u * (25 + k * 9)) % 600) - 600; const fg = g.createLinearGradient(0, y - 120, 0, y + 120); fg.addColorStop(0, 'rgba(150,145,135,0)'); fg.addColorStop(0.5, `rgba(150,145,135,${a})`); fg.addColorStop(1, 'rgba(150,145,135,0)'); g.fillStyle = fg; g.fillRect(-400 + x0 * 0, y - 120, W + 800, 240); }
  for (let k = 0; k < 40; k++) { const sx = hash(k * 3.1) * 1080, sp = 40 + hash(k * 7.7) * 90, yy = 1900 - ((u * sp + hash(k * 5.3) * 1900) % 2100); g.fillStyle = k % 3 ? `rgba(255,170,80,${0.3 + 0.4 * hash(k)})` : 'rgba(200,200,200,0.35)'; g.fillRect(sx + Math.sin(u + k) * 24, yy, 4, 4); }
  if (o.storm) { const q = u * 2.6, sd = Math.floor(q); if (hash(sd * 9.1) > 0.45 && q % 1 < 0.14) { g.fillStyle = 'rgba(190,255,210,0.14)'; g.fillRect(-400, -400, W + 800, H + 800); bolt(hash(sd) * 1080, -80, hash(sd + 3) * 1080, 900, sd, 0.85, 8); } } };
// 2) his castle: the great hall, tall stained-glass windows, light shafts, stairs up to the throne, green glowing pools on the floor
const throneBg = (u, o = {}) => { navyBg('#07130e', '#020604');
  for (let k = 0; k < 5; k++) { const x = 70 + k * 235, w = 120, top = 140, bot = 1180; g.fillStyle = '#0a1410'; g.fillRect(x - 85, -400, 50, 1700);
    const wg = g.createLinearGradient(x, top, x + w, bot); wg.addColorStop(0, '#d6b54a'); wg.addColorStop(0.35, '#3fa37a'); wg.addColorStop(0.7, '#1d6f74'); wg.addColorStop(1, '#c79a3a'); g.fillStyle = wg; g.globalAlpha = 0.55 + 0.1 * Math.sin(u * 2 + k); g.beginPath(); g.moveTo(x, bot); g.lineTo(x, top + 60); g.quadraticCurveTo(x + w / 2, top - 40, x + w, top + 60); g.lineTo(x + w, bot); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = '#0a1410'; g.lineWidth = 8; for (let j = 1; j < 7; j++) { g.beginPath(); g.moveTo(x, top + j * 150); g.lineTo(x + w, top + j * 150); g.stroke(); } g.beginPath(); g.moveTo(x + w / 2, top); g.lineTo(x + w / 2, bot); g.stroke(); }
  g.save(); g.globalCompositeOperation = 'screen'; for (let k = 0; k < 4; k++) { const x = 160 + k * 260, a = 0.07 + 0.03 * Math.sin(u * 1.3 + k); g.fillStyle = `rgba(150,255,190,${a})`; g.beginPath(); g.moveTo(x, 200); g.lineTo(x + 90, 200); g.lineTo(x + 420, 1700); g.lineTo(x + 150, 1700); g.fill(); } g.restore();
  // stairs + throne
  for (let k = 0; k < 7; k++) { const y = 1080 + k * 48, hw = 200 + k * 55; g.fillStyle = k % 2 ? '#13231b' : '#182c22'; g.fillRect(540 - hw, y, hw * 2, 48); g.fillStyle = 'rgba(200,255,220,0.08)'; g.fillRect(540 - hw, y, hw * 2, 5); }
  g.fillStyle = '#0c1612'; g.beginPath(); g.moveTo(450, 1080); g.lineTo(450, 820); g.lineTo(480, 760); g.lineTo(540, 720); g.lineTo(600, 760); g.lineTo(630, 820); g.lineTo(630, 1080); g.fill(); g.fillStyle = '#c9a43a'; g.beginPath(); g.arc(540, 790, 16, 0, 7); g.fill(); g.fillStyle = '#0f1d17'; g.fillRect(420, 960, 240, 30); glow(540, 820, 260, '255,210,120', 0.18);
  const fl = g.createLinearGradient(0, 1400, 0, 1920); fl.addColorStop(0, '#0e1b15'); fl.addColorStop(1, '#030806'); g.fillStyle = fl; g.fillRect(-400, 1416, W + 800, 900);
  for (let k = 0; k < 16; k++) { const x = hash(k * 4.7) * 1200 - 60, y = 1460 + hash(k * 8.3) * 420, rw = 50 + hash(k) * 110; glow(x, y, rw * 1.4, GRN_RGB, 0.25 + 0.1 * Math.sin(u * 3 + k)); g.fillStyle = 'rgba(80,255,140,0.55)'; g.beginPath(); g.ellipse(x, y, rw, rw * 0.22, 0, 0, 7); g.fill(); } };
// 3) incursion: two Earths pressed together in space with a burning seam (o.boom = the contact explodes into debris)
const earth = (x, y, r, u, sd) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const eg = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); eg.addColorStop(0, '#6aa8e8'); eg.addColorStop(0.6, '#2a5d9a'); eg.addColorStop(1, '#0b1a30'); g.fillStyle = eg; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.fillStyle = 'rgba(60,90,55,0.7)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + (hash(sd + k) - 0.5) * r * 1.3, y + (hash(sd + k * 3) - 0.5) * r * 1.3, r * (0.12 + hash(sd + k * 5) * 0.2), r * (0.08 + hash(sd + k * 7) * 0.14), hash(k) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(240,245,255,0.45)'; g.lineCap = 'round'; for (let k = 0; k < 16; k++) { const cy = y + (hash(sd * 2 + k) - 0.5) * r * 1.8, cx = x + (hash(sd * 5 + k) - 0.5) * r * 1.6 + u * 6; g.lineWidth = 6 + hash(k) * 14; g.beginPath(); g.moveTo(cx - r * 0.25, cy); g.quadraticCurveTo(cx, cy - 18, cx + r * 0.3, cy + 6); g.stroke(); }
  const sh = g.createRadialGradient(x - r * 0.5, y - r * 0.5, r * 0.4, x, y, r * 1.1); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
// a basketball that is also an Earth: oceans + continents + clouds under black basketball seams, orange leather rim
const ballEarth = (x, y, r, u, sd) => { earth(x, y, r, u, sd); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const og = g.createRadialGradient(x, y, r * 0.55, x, y, r); og.addColorStop(0, 'rgba(230,120,40,0)'); og.addColorStop(1, 'rgba(230,110,30,0.75)'); g.fillStyle = og; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.strokeStyle = '#141414'; g.lineWidth = r * 0.045; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); g.moveTo(x, y - r); g.lineTo(x, y + r); g.stroke(); g.beginPath(); g.ellipse(x - r * 1.05, y, r * 0.62, r * 1.05, 0, -1.2, 1.2); g.stroke(); g.beginPath(); g.ellipse(x + r * 1.05, y, r * 0.62, r * 1.05, 0, Math.PI - 1.2, Math.PI + 1.2); g.stroke(); g.restore();
  g.strokeStyle = '#1a0d05'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
const incursionBg = (u, o = {}) => { g.save(); g.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0); /* drawn without the shot's zoom so both Earths and the seam stay in frame */ g.fillStyle = '#010103'; g.fillRect(-400, -400, W + 800, H + 800); for (let k = 0; k < 120; k++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * hash(k * 1.3)})`; g.fillRect(hash(k * 7.7) * 1400 - 160, hash(k * 3.1) * 2100 - 90, 2.5, 2.5); }
  const R = 300, push = 8 * Math.sin(u * 2), cy = 720; earth(540 - 300 + push, cy, R, u, 3); earth(540 + 300 - push, cy, R, u, 11);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(540, cy, 260, '255,110,40', 0.55 + 0.15 * Math.sin(u * 9)); g.strokeStyle = 'rgba(255,140,60,0.95)'; g.shadowColor = '#ff5a1a'; g.shadowBlur = 30; g.lineWidth = 9; g.beginPath(); g.moveTo(540, cy - 300); for (let k = 1; k <= 12; k++) g.lineTo(540 + (hash(k * 3.3) - 0.5) * 26, cy - 300 + k * 50); g.stroke();
  g.lineWidth = 4; for (let k = 0; k < 3; k++) { const y0 = cy - 120 + k * 110; g.beginPath(); g.moveTo(540, y0); g.lineTo(540 + (k % 2 ? 1 : -1) * (60 + 30 * k), y0 + 20); g.stroke(); }
  if (o.boom > 0) { const b = o.boom; for (let k = 0; k < 140; k++) { const a = hash(k * 2.1) * Math.PI * 2, sp = 200 + hash(k * 4.3) * 700, d = sp * b, x = 540 + Math.cos(a) * d * 1.4, y = cy + Math.sin(a) * d * 0.45; g.fillStyle = `rgba(255,${120 + hash(k) * 110},50,${clamp(1 - b * 0.7)})`; g.fillRect(x, y, 6 + hash(k * 9) * 12, 6 + hash(k * 9) * 12); } glow(540, cy, 500 * b + 100, '255,150,60', 0.6 * clamp(1 - b * 0.6)); }
  g.restore(); g.restore(); };

const shk = (v, amp = 14, len = 0.35) => { if (v >= 0 && v < len) { const k = 1 - v / len; g.translate((hash(Math.floor(T * 60)) - 0.5) * amp * 2 * k, (hash(Math.floor(T * 60) + 9) - 0.5) * amp * 2 * k); } };
const check = (x, y, u, s = 1) => { if (u <= 0) return; const k = clamp(u / 0.25); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = GRN; g.shadowColor = GRN; g.shadowBlur = 30; g.lineWidth = 34; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-110, 0); if (k < 0.4) g.lineTo(-110 + 70 * k / 0.4, 70 * k / 0.4); else { g.lineTo(-40, 70); g.lineTo(-40 + 170 * (k - 0.4) / 0.6, 70 - 200 * (k - 0.4) / 0.6); } g.stroke(); g.restore(); };
const qMarks = (u, n = 7) => { for (let k = 0; k < n; k++) { const t0 = 0.25 + k * 0.28; if (u < t0) continue; const x = 120 + hash(k * 3.3) * 840, y = 1000 + hash(k * 5.1) * 380 - (u - t0) * 40, p = back(clamp((u - t0) / 0.2)); g.save(); g.translate(x, y); g.scale(p, p); g.rotate((hash(k) - 0.5) * 0.5); st1('?', 0, 0, 110, k % 2 ? '#ffffff' : '#ffd23f'); g.restore(); } };
const UP = { lean: -0.05, sh: [-0.2, 3.05], el: [0.1, 0.0], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: -0.35 };
const KNEEL_POINT = { lean: 0.08, sh: [-0.3, 1.75], el: [0.4, 0.05], hip: [0.05, -0.12], kn: [-1.6, -1.5], head: -0.2 };   // owner: Luka on his knees, like Reed in the trailer
const POINT = { lean: 0.02, sh: [-0.12, 1.5], el: [0.12, 0.05], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: 0.02 };
const BACKSTEP = { lean: -0.12, sh: [-0.6, 0.7], el: [-0.9, 0.9], hip: [-0.25, 0.3], kn: [-0.3, -0.1], head: -0.08 };
LOOK.wbStare = Object.assign({}, LOOK.wb, { spriteKey: 'WBS' });   // owner's face (Dec 20): calm stare at Luka during the question
const THUMB = { lean: 0.02, sh: [-0.12, 1.2], el: [0.12, 1.4], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: 0.05 };

// plain Earth (no basketball seams) + far-away sky incursion: two hazy Earths overlap, a burning crack where they meet, chunks breaking off (owner's photo + clip, Dec 20)
const plainEarth = (x, y, r, u, sd) => { const tex = earthTex(sd); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const sc = (2.3 * r) / tex.height, span = tex.width * sc - 2 * r, off = (hash(sd * 1.7) * 0.7 + 0.1) * span + 0.04 * r * Math.sin(u * 0.4);   // one piece of the map, no wrap seam, no polar bands (owner: a regular Earth)
  g.drawImage(tex, x - r - off, y - 1.15 * r, tex.width * sc, 2.3 * r);
  const sh = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.25, x, y, r * 1.05); sh.addColorStop(0, 'rgba(255,255,255,0.15)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.65)'); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  g.save(); const at = g.createRadialGradient(x, y, r * 0.92, x, y, r * 1.12); at.addColorStop(0, 'rgba(120,180,255,0)'); at.addColorStop(0.45, 'rgba(120,180,255,0.45)'); at.addColorStop(1, 'rgba(120,180,255,0)'); g.fillStyle = at; g.beginPath(); g.arc(x, y, r * 1.12, 0, 7); g.fill(); g.restore(); };
const skyIncursion = (u, d, cx, cy, layer = 0) => { const k = clamp(u / d), R1 = 340, R2 = 280, x1 = cx - 230, y1 = cy, x2 = cx + 330 - 60 * k, y2 = cy + 80;
  if (!layer) { g.save(); g.globalAlpha = 0.5; plainEarth(x1, y1, R1, u, 2); plainEarth(x2, y2, R2, u, 13); g.restore();
  g.save(); g.fillStyle = 'rgba(120,118,110,0.35)'; g.beginPath(); g.arc(x1, y1, R1 + 3, 0, 7); g.fill(); g.beginPath(); g.arc(x2, y2, R2 + 3, 0, 7); g.fill(); g.restore(); }   // haze: far away
  const dx = x2 - x1, dy = y2 - y1, dd = Math.hypot(dx, dy), a = (dd * dd + R1 * R1 - R2 * R2) / (2 * dd), h = Math.sqrt(Math.max(0, R1 * R1 - a * a)), ux = dx / dd, uy = dy / dd, mx = x1 + ux * a, my = y1 + uy * a;
  const pA = [mx - uy * h, my + ux * h], pB = [mx + uy * h, my - ux * h], fr = Math.floor(u * 12); if (!layer) return;
  g.save(); g.globalCompositeOperation = 'lighter'; glow(mx, my, 200 + 30 * Math.sin(u * 7), '255,110,40', 0.6); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [w, c] of [[34, 'rgba(255,80,30,0.35)'], [16, 'rgba(255,150,60,0.8)'], [6, 'rgba(255,240,200,1)']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let j = 0; j <= 14; j++) { const q = j / 14, jit = (hash(j * 3.7 + fr) - 0.5) * 26 * Math.sin(Math.PI * q); g.lineTo(lerp(pA[0], pB[0], q) + ux * jit, lerp(pA[1], pB[1], q) + uy * jit); } g.stroke(); }
  g.restore();
  for (let i = 0; i < 22; i++) { const t0 = i * 0.14, age = u - t0; if (age <= 0) continue; const q = hash(i * 5.1), sx = lerp(pA[0], pB[0], q), sy = lerp(pA[1], pB[1], q), side = hash(i * 2.3) < 0.5 ? -1 : 1, sp = 60 + 120 * hash(i * 7.7), vx = (side * ux * 0.8 + (hash(i * 9.3) - 0.5)) * sp, vy = (side * uy * 0.8 + (hash(i * 4.1) - 0.6)) * sp, px = sx + vx * age, py = sy + vy * age + 20 * age * age, rr = 5 + 12 * hash(i * 1.9);
    g.save(); g.globalAlpha = clamp(1.6 - age * 0.35) * 0.9; g.translate(px, py); g.rotate(age * (hash(i) - 0.5) * 4); g.fillStyle = '#2a211c'; g.beginPath(); for (let v = 0; v < 6; v++) { const an = v / 6 * 6.283, rv = rr * (0.7 + 0.5 * hash(i * 11 + v)); g.lineTo(Math.cos(an) * rv, Math.sin(an) * rv); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,140,50,0.9)'; g.lineWidth = 2.5; g.stroke(); g.restore(); }
  for (let b = 0; b < 3; b++) { const sd = fr * 7 + b * 31; if (hash(sd + 5) < 0.55) { const an = hash(sd) * 6.283, L = 160 + 180 * hash(sd + 3); bolt(mx, my, mx + Math.cos(an) * L, my + Math.sin(an) * L * 0.6, sd, 0.6, 5); } } };
const S_A = [
  // 0 trailer: "Victor, did you do this? Answer me, Victor! Did you do this?"  (SGA, stretching arm, asks; Wemby silent in the cloak)
  (u, d) => { const t2 = WT(/^Answer/, 0) ?? 1.45, t3 = WT(/^Did/, 0) ?? 2.9, sh = u < t2 - 0.08 ? 0 : u < t3 - 0.08 ? 1 : 2, sgx = 270, sgy = 1800, wx = 790, wy = 1815;
    g.save(); if (sh === 0) cam(zoomIn(u, 1.04, 1.12, t2), 540, 1200); else if (sh === 1) cam(1.7 + 0.08 * (u - t2), 320, 1020); else cam(1.65 + 0.1 * (u - t3), 760, 1010);
    shk(u - t2 + 0.08, 10); battleBg(u, { storm: true, inc: VER >= 3 ? (ly) => { g.save(); g.setTransform(SC, 0, 0, SC, 0, 0); skyIncursion(u, d, 520, 420, ly); g.restore(); } : null });   // owner: the incursion far away in the sky with lightning while Luka asks
    cloak(wx, wy, 1.12, { flare: 0.15 }); aura(wx, wy, 1.12, 0.45); curF(wx, wy, 1.12, VER >= 2 ? LOOK.wbStare : LOOK.wb, null, 'neu', { flip: true }); capeFront(wx, wy, 1.12);
    const r = curF(sgx, sgy, 0.98, VER >= 2 ? LOOK.luka : LOOK.sga, VER >= 2 ? KNEEL_POINT : POINT, VER >= 2 && sh === 0 ? 'sad' : 'hap');   // owner: 1st "did you do this" = hurt, from "Answer me" on = angry if (VER >= 2) mark(sgx, sgy, 0.98, 'fant', r.jp / 0.98); stretch(r.hand[0], r.hand[1], wx - 70, wy - 760, ease(clamp((u - 0.15) / 0.7)) * (0.82 + 0.05 * Math.sin(u * 6)), 0.98);
    g.restore(); flash(u - t2 + 0.08, 0.35); flash(u - t3 + 0.08, 0.35);
    if (HOOK) { const [h1, h2] = HOOK.split('|'); gT(h1, 540, 215, 140, '#ffffff', u, 'rgba(255,59,48,1)'); if (h2) gT(h2, 540, 370, 120, '#ffd23f', u, 'rgba(255,59,48,1)'); }   // Trial Reels: same video, only the text hook changes (owner's reels, learning_log Dec 18)
    else if (VER >= 2) gT('ALWAYS 2ND', 540, 225, 150, '#ffffff', u, 'rgba(255,59,48,1)'); else gT("WEMBY'S DOOMSDAY", 540, 225, 128, '#ffffff', u); },
  // 1 "Yeah. Absolutely."  (Wemby's real clips) -> on "Absolutely" the shout face, lightning, cloak flares
  (u, d) => { const tA = WT(/^Absolutely/, 1) ?? 0.95, on = u >= tA - 0.04, v = u - tA + 0.04; const inc = on && VER === 1, wy = inc ? 1900 : 1820, ws = inc ? 0.85 : 1.15; g.save(); cam(inc ? 1.0 + 0.04 * clamp(v / 1.2) : on ? 1.32 + 0.12 * clamp(v / 1.2) : 1.22 + 0.06 * u, 540, 1080); shk(v, 22, 0.5);
    if (on && VER === 1) incursionBg(u, { boom: clamp(v / 1.0) }); else if (VER >= 2) battleBg(u, { storm: true }); else throneBg(u); if (on) { shock(540, 1060, v, 900, '120,255,160'); aura(540, wy, ws, 1, 5); }
    wemby(540, wy, ws, on ? P.flex : null, on ? 'sad' : 'neu', { flare: on ? 0.9 : 0.1 });
    if (!on) { const r = curF(150, 1880, 0.8, VER >= 2 ? LOOK.luka : LOOK.sga, null, 'sad'); if (VER >= 2) mark(150, 1880, 0.8, 'fant', r.jp / 0.8); }
    g.restore(); flash(v, 0.8, 0.16);
    if (!on) gPop('YEAH.', 540, 290, 150, VER >= 3 ? GRN : '#ffffff', u - 0.02, u); else gPop('ABSOLUTELY.', 540, 290, 170, GRN, v, u); },
  // 2 "February 2025. Doctors find a blood clot in his shoulder."
  (u, d) => { const tD = WT(/^Doctors/, 2) ?? 1.3, tC = WT(/^clot/, 2) ?? 2.6, xr = ease(clamp((u - tD + 0.1) / 0.35)); g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1200); hospBg();
    if (xr > 0) { g.globalAlpha = xr; xray(540, 640, 0.95, u, clamp((u - tC + 0.1) / 0.2)); g.globalAlpha = 1; }
    curF(230, 1830, 0.86, LOOK.doc, u > tD ? POINT : null, 'neu'); wemby(720, 1830, 0.95, null, 'neu', { flip: true });
    g.restore(); if (u < tD - 0.1) gPop('FEB 2025', 540, 640, 190, '#ffffff', u + 0.25, u); else gT('FEB 2025', 540, 240, 96, '#ffffff', u);
    if (u > tC - 0.1) stamp(540, 1040, 'BLOOD CLOT', u - tC + 0.1, 120, RED); },
  // 3 "Season over. Just like that."
  (u, d) => { const tO = WT(/^over/, 3) ?? 0.55, tJ = WT(/^Just/, 3) ?? 1.1; g.save(); cam(zoomIn(u, 1.08, 1.0, d), 540, 1250); spursArena(u); crowd(1120, 14, 1, 0);
    wemby(540, 1840, 1.0, null, 'neu'); const lights = clamp(Math.floor((u - tJ) / 0.3 + 1) / 4); dimAll(0.25 + 0.6 * (u > tJ ? lights : 0)); if (u > tJ) spot(540, 0.5 * (1 - lights * 0.5));
    g.restore(); pop('SEASON', 540, 300, 170, '#ffffff', u + 0.2); if (u > tO - 0.05) stamp(540, 480, 'OVER', u - tO + 0.05, 160, RED);
    if (u > tJ) xMark(540, 1000, u - tJ, 1.4); },
  // 4 "People asked if the seven-foot-four kid would ever be the same."
  (u, d) => { const t7 = WT(/^seven/, 4) ?? 0.9, tS = WT(/^same/, 4) ?? 2.4; g.save(); cam(zoomIn(u, 1.0, 1.07, d), 540, 1200); navyBg('#1b2236', '#06080f');
    wemby(560, 1830, 1.0, null, 'neu'); if (u > t7 - 0.1) ruler(860, 1830, 1.0, "7'4\"", u - t7 + 0.1); crowd(1640, 14, 0.95, 1); qMarks(u);
    g.restore(); pop('PEOPLE ASKED', 540, 240, 110, '#ffffff', u + 0.1); if (u > tS - 0.15) gPop('EVER THE SAME?', 540, 400, 120, '#ffd23f', u - tS + 0.15, u); },
  // 5 "July. The doctors clear him."
  (u, d) => { const tC = WT(/^clear/, 5) ?? 1.4; g.save(); cam(zoomIn(u, 1.06, 1.0, d), 540, 1200); hospBg(); if (u > tC) glow(540, 900, 700, GRN_RGB, 0.25);
    curF(250, 1830, 0.86, LOOK.doc, u > tC - 0.2 ? THUMB : null, u > tC ? 'hap' : 'neu'); wemby(720, 1830, 0.95, u > tC ? P.flex : null, u > tC ? 'hap' : 'neu', { flip: true });
    g.restore(); gPop('JULY 2025', 540, 250, 130, '#ffffff', u + 0.05, u); if (u > tC - 0.1) { check(540, 640, u - tC + 0.1, 1.6); stamp(540, 900, 'CLEARED', u - tC + 0.05, 130, GRN); } },
  // 6 "And he comes back angrier."
  (u, d) => { const tA = WT(/^angrier/, 6) ?? 0.8, v = u - tA + 0.05; g.save(); cam(1.12 + 0.18 * clamp(u / d), 540, 1150); shk(v, 24, 0.45); throneBg(u);
    if (v > 0) { shock(540, 1500, v, 1000, '120,255,160'); crack(540, 1500, v, 700); } aura(540, 1840, 1.1, v > 0 ? 1 : 0.5, v > 0 ? 6 : 2); wemby(540, 1840, 1.1, v > 0 ? P.flex : null, v > 0 ? 'sad' : 'neu', { flare: v > 0 ? 1 : 0.3 });
    g.restore(); flash(v, 0.7, 0.15); pop('HE COMES BACK', 540, 240, 110, '#ffffff', u + 0.15); if (v > 0) gPop('ANGRIER', 540, 420, 220, GRN, v, u); },
  // 7 "He leads the league in blocks. Again."
  (u, d) => { const tB = WT(/^blocks/, 7) ?? 1.0, tG = WT(/^Again/, 7) ?? 1.9, k = clamp(u / Math.max(0.6, tB)), hit = u >= tB; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); battleBg(u, { court: true, rim: false });
    curF(330, 1830, 0.92, LOOK.okc, hit ? P.follow : P.shoot, hit ? 'sad' : 'neu', { jumpH: hit ? 0 : 120 * Math.sin(Math.PI * k) });
    const jh = 320 * Math.sin(Math.PI * clamp((u - tB + 0.45) / 0.9)); cloak(700, 1830, 1.0, { flip: true, jumpH: jh, flare: 0.6 }); const r = curF(700, 1830, 1.0, LOOK.wb, UP, hit ? 'sad' : 'neu', { flip: true, live: true, jumpH: jh }); capeFront(700, 1830, 1.0, { jumpH: jh });
    const bh = [r.hand[0], r.hand[1] - 20]; if (!hit) { const [bx, by] = arcPt(390, 1050, bh[0], bh[1], 160, k); ball(bx, by, 30, u * 8); } else { const q = (u - tB) / 0.55; if (q < 1) ball(lerp(bh[0], -150, q), lerp(bh[1], bh[1] + 500, q * q), 30, u * 20); burst(bh[0], bh[1], u - tB, 40, '57,255,122', 600); }
    g.restore(); flash(u - tB, 0.5); pop('#1 IN BLOCKS', 540, 240, 130, '#ffffff', u + 0.1); if (hit) gPop('3.1 PER GAME', 540, 400, 100, GRN, u - tB, u); if (u > tG - 0.05) stamp(290, 640, 'AGAIN', u - tG + 0.05, 140, GRN); },
  // 8 "The first player ever voted Defensive Player of the Year by every single voter."
  (u, d) => { const tF = WT(/^first/, 8) ?? 0.2, tD = WT(/^Defensive/, 8) ?? 1.2, tE = WT(/^every/, 8) ?? 2.6; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1150); navyBg('#14301f', '#040a06'); glow(540, 900, 700, GRN_RGB, 0.18);
    const nV = Math.round(100 * clamp((u - tD + 0.2) / Math.max(0.5, tE - tD + 0.6))); for (let k = 0; k < Math.min(18, nV / 5.5); k++) { const fx = 80 + hash(k * 2.7) * 920, fy = 980 + hash(k * 4.9) * 420; card(fx, fy, (hash(k) - 0.5) * 0.7, 'DPOY ✓', 0.9); }
    wemby(560, 1840, 1.0, u > tE ? P.flex : null, u > tD ? 'hap' : 'neu'); if (u > tD) trophy(860, 1500, 0.95 * back(clamp((u - tD) / 0.3)), 'DPOY');
    g.restore(); pop('FIRST EVER', 540, 230, 130, '#ffffff', u - tF + 0.2); if (u > tD - 0.2) gT(`${nV} / 100 VOTES`, 540, 400, 110, nV >= 100 ? GRN : '#ffffff', u); if (u > tE) stamp(540, 560, 'UNANIMOUS', u - tE, 120, GRN); },
  // 9 "He beats the champs in a Game 7, on their floor."  (Spurs 111, OKC 103, May 30 2026, at OKC)
  (u, d) => { const tC = WT(/^champs/, 9) ?? 0.6, t7 = WT(/^7/, 9) ?? 1.3, tF = WT(/^floor/, 9) ?? 2.1, sc = clamp((u - t7) / 0.8); g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); battleBg(u, { court: true, rim: false, storm: u > tF });
    curF(170, 1830, 0.86, LOOK.okc, null, 'sad'); curF(920, 1830, 0.86, LOOK.okc2, null, 'sad', { flip: true }); aura(540, 1840, 1.0, u > tF ? 1 : 0.4); wemby(540, 1840, 1.0, u > tF ? P.flex : null, u > tF ? 'sad' : 'neu', { flare: u > tF ? 0.8 : 0.2 });
    g.restore(); pop('THE CHAMPS', 540, 230, 120, '#ffffff', u - tC + 0.2); if (u > t7 - 0.1) board(560, 'SPURS', 'OKC', Math.round(lerp(90, 111, sc)), Math.round(lerp(90, 103, sc)), 'GAME 7', clamp((u - t7 + 0.1) / 0.2), sc >= 1 ? 'l' : '');
    if (u > tF - 0.05) stamp(540, 1150, 'IN OKC', u - tF + 0.05, 110, GRN); },
  // 10 "All the way to the NBA Finals."
  (u, d) => { const tF = WT(/^Finals/, 10) ?? 1.2, steps = ['ROUND 1', 'ROUND 2', 'WEST FINALS']; g.save(); cam(zoomIn(u, 1.0, 1.08, d), 540, 1250); battleBg(u, { court: true, rim: false }); speedLines(540, 1000, 0.35, 60, GRN_RGB);
    wemby(540, 1840, 1.0, { drib: 1 }, 'neu', { ball: true, flare: 0.7 }); g.restore();
    steps.forEach((s, k) => { const t0 = 0.05 + k * Math.max(0.2, (tF - 0.15) / 3); if (u > t0) { st1(s, 540, 760 - k * 150, 80, '#9aa3b8', { a: clamp((u - t0) / 0.1) }); if (u > t0 + 0.12) st1('✓', 860, 760 - k * 150, 70, GRN); } });
    if (u > tF - 0.1) { glowT('NBA FINALS', 250, 170, '#ffd23f', u); pop('NBA FINALS', 540, 250, 170, '#ffd23f', u - tF + 0.1); } },
  // 11 "He lost to the Knicks. Now he wants it back."  (Knicks won the 2026 Finals 4-1)
  (u, d) => { const tK = WT(/^Knicks/, 11) ?? 0.6, tN = WT(/^Now/, 11) ?? 1.4, tB = WT(/^back/, 11) ?? 2.3, two = u >= tN - 0.06; g.save();
    if (!two) { cam(zoomIn(u, 1.0, 1.05, tN), 540, 1250); battleBg(u, { court: true, rim: false }); confetti(u, 50); curF(200, 1830, 0.86, LOOK.nyk, P.flex, 'neu'); curF(900, 1830, 0.86, LOOK.nyk2, P.flex, 'neu', { flip: true }); wemby(560, 1840, 0.98, null, 'neu', { noFront: false }); dimAll(0.15); }
    else { const v = u - tN + 0.06; cam(1.45 + 0.25 * clamp(v / 1.4), 540, 1000); throneBg(u); aura(540, 1840, 1.1, 0.8); wemby(540, 1840, 1.1, null, u > tB - 0.1 ? 'sad' : 'neu', { flare: 0.5 }); }
    g.restore(); if (!two) { if (u > tK - 0.1) board(520, 'KNICKS', 'SPURS', 4, 1, '2026 NBA FINALS', clamp((u - tK + 0.1) / 0.2), 'l'); pop('HE LOST', 540, 230, 130, '#ffffff', u + 0.15); }
    else { flash(u - tN + 0.06, 0.5); gPop('NOW HE WANTS', 540, 240, 120, '#ffffff', u - tN + 0.06, u); if (u > tB - 0.1) gPop('IT BACK', 540, 400, 190, GRN, u - tB + 0.1, u); } },
  // 12 "So... who's stopping Victor now?"  (SGA steps back, shocked; Wemby roars; no end card)
  (u, d) => { const tW = WT(/^who/, 12) ?? 0.6, tV = WT(/^Victor/, 12) ?? 1.1, on = u > tV - 0.05; g.save(); cam(1.0 + 0.04 * clamp(u / d), 540, 1200); shk(u - tV + 0.05, 20, 0.5); incursionBg(u, { boom: on ? clamp((u - tV + 0.05) / 1.2) : 0 });
    if (on) shock(700, 1500, u - tV + 0.05, 1000, '120,255,160'); aura(700, 1900, 0.85, on ? 1 : 0.5, on ? 6 : 3); wemby(700, 1900, 0.85, on ? P.flex : null, on ? 'sad' : 'neu', { flip: true, flare: on ? 1 : 0.4 });
    curF(300 - 40 * clamp(u / 0.8), 1900, 0.78, LOOK.sga, BACKSTEP, 'sad');
    g.restore(); flash(u - tV + 0.05, 0.6, 0.15); pop("WHO'S STOPPING", 540, 240, 130, '#ffffff', u - tW + 0.1); if (on) gPop('VICTOR NOW?', 540, 420, 190, GRN, u - tV + 0.05, u); },
];
// version 2, "always second": lines 2-11 new, 0/1/12 shared
const LOOK_FRA = () => Object.assign({}, LOOK.wb, { jc: '#1d3f8f', jc2: '#16306d', trim: '#ffffff', side: '#e4002b', name: 'FRANCE', num: '32', numc: '#ffffff', numo: '#e4002b' });
const red2 = (x, y, u, sz = 200) => { if (u <= 0) return; const k = back(clamp(u / 0.22)); g.save(); g.translate(x, y); g.rotate(-0.12); g.scale(lerp(2, 1, k), lerp(2, 1, k)); gT('2ND', 0, 0, sz, '#ff3b30', u, 'rgba(255,59,48,1)', clamp(u / 0.08)); g.restore(); };
const medal = (x, y, s, col, u) => { g.save(); g.translate(x, y + Math.sin(u * 3) * 6); g.scale(s, s); g.fillStyle = '#1d3f8f'; g.fillRect(-26, -170, 22, 120); g.fillStyle = '#e4002b'; g.fillRect(4, -170, 22, 120); glow(0, 0, 160, '220,225,235', 0.35); g.fillStyle = col; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 52, 0, 7); g.stroke(); st1('2', 0, 4, 70, '#6b7280'); g.restore(); };
// Chet Holmgren as a thunder-god warrior (owner, Dec 20): dark armor vest with six silver discs, red cape, hammer on the belt. Face 'CH' when the owner's sheet arrives; until then the rig's default head.
LOOK.thor = { spriteKey: 'CH', headK: 1.0, skin: '#e8c4a6', skinD: '#b8937a', hair: true, beard: false, band: null, jc: '#2b2d33', jc2: '#1f2126', trim: '#8a8f99', side: '#1f2126', name: '', num: '', numc: '#2b2d33', numo: '#2b2d33', sole: '#111111', shoeCol: '#111111', shoeBack: '#111111', pants: true, pantsCol: '#3a3c42', noV: true, wide: 0.92 };
LOOK.bos = Object.assign({}, LOOK.okc, { jc: '#007a33', jc2: '#005c26', trim: '#ffffff', side: '#ba9653', name: 'CELTICS', numo: '#ba9653', shoeCol: '#007a33', shoeBack: '#ffffff' });
LOOK.bos2 = Object.assign({}, LOOK.bos, { skin: '#c68258', skinD: '#86583b' });
// the teams that beat him, as Marvel-team homages (colours + generic pieces only: no logos, no emblems)
LOOK.nykAv = Object.assign({}, LOOK.nyk, { jc: '#1d3a8a', jc2: '#152c6b', trim: '#f58426', side: '#f58426', longSleeve: true, glove: '#f58426', pants: true, pantsCol: '#152c6b', noV: true, name: '', num: '', shoeCol: '#f58426', shoeBack: '#152c6b' });   // "the Mighty New York Knicks" (Avengers)
LOOK.nykAv2 = Object.assign({}, LOOK.nykAv, { skin: '#c68258', skinD: '#86583b' });
LOOK.bosHk = Object.assign({}, LOOK.bos, { skin: '#7d9460', skinD: '#55693f', jc: '#7d9460', jc2: '#6d8453', trim: '#55693f', side: '#55693f', name: '', num: '', numc: '#3f4f2c', numo: '#3f4f2c', pants: true, pantsCol: '#6b4a2e', noV: true, wide: 1.4, shoeCol: '#55693f', shoeBack: '#55693f' });   // Hulk: grey-green skin, brown torn trousers
LOOK.bosHk.spriteKey = 'JTG'; LOOK.bosHk2 = Object.assign({}, LOOK.bosHk, { spriteKey: null, skin: '#56993a', skinD: '#386f25' });
LOOK.usaCap = Object.assign({}, LOOK.okc, { spriteKey: 'C18', headK: 1.0, skin: '#8d5a3a', skinD: '#633e27', jc: '#1d2b4f', jc2: '#16213d', trim: '#16213d', side: '#16213d', name: '', num: '', numc: '#ffffff', numo: '#9b2230', longSleeve: true, glove: '#6b4423', pants: true, pantsCol: '#1d2b4f', noV: true, shoeCol: '#6b4423', shoeBack: '#16213d' });   // Captain: navy suit, brown gloves
// owner (Dec 20): each player in his hero's own colours, with the hero's mark kept small (not pushed)
LOOK.iron = Object.assign({}, LOOK.nyk, { jc: '#b3121b', jc2: '#8e0e15', trim: '#e0b23a', side: '#e0b23a', longSleeve: true, glove: '#e0b23a', pants: true, pantsCol: '#8e0e15', noV: true, name: '', num: '', shoeCol: '#e0b23a', shoeBack: '#b3121b' });   // Brunson
LOOK.spidey = Object.assign({}, LOOK.nyk2, { jc: '#c8161d', jc2: '#a31218', trim: '#1b3f9c', side: '#1b3f9c', longSleeve: true, glove: '#c8161d', pants: true, pantsCol: '#1b3f9c', noV: true, name: '', num: '', shoeCol: '#c8161d', shoeBack: '#1b3f9c' , spriteKey: 'DM', headK: 1.0, skin: '#8d5a3a', skinD: '#633e27' });   // Towns
LOOK.bosRed = Object.assign({}, LOOK.bosHk2, { spriteKey: 'JBR', skin: '#c83a2c', skinD: '#8f2419', jc: '#c83a2c', jc2: '#a8301f', trim: '#8f2419', side: '#8f2419', pantsCol: '#1a1a1a', shoeCol: '#8f2419', shoeBack: '#8f2419' });   // Brown (Red Hulk)
LOOK.luka = Object.assign({}, LOOK.sga, { jc: '#eceae4', jc2: '#d2d0c9', pantsCol: '#41618f', side: '#41618f', trim: '#41618f', glove: '#eceae4', shoeCol: '#d9dde2', shoeBack: '#9aa3ad', spriteKey: 'LK2', skin: '#f1bb99', skinD: '#c99878' });   // Mister Fantastic (owner's still): white jacket over a blue ribbed suit, silver boots
LOOK.sgaThor = Object.assign({}, LOOK.thor, { spriteKey: 'SG', skin: LOOK.sga.skin, skinD: LOOK.sga.skinD, hair: false, jc: '#1a1a1c', jc2: '#111113', trim: '#2a2a2e', side: '#111113', pantsCol: '#1a1a1c', glove: '#111111', wide: 1.08 });   // Thor: black sleeveless armour, bare arms
LOOK.cyc = Object.assign({}, LOOK.nyk, { jc: '#1f5577', jc2: '#183f59', trim: '#163b53', side: '#163b53', longSleeve: true, glove: '#111111', pants: true, pantsCol: '#1f5577', noV: true, name: '', num: '', shoeCol: '#111111', shoeBack: '#163b53' , spriteKey: 'JBN', headK: 1.0, skin: '#8d5a3a', skinD: '#633e27' });   // Cyclops: teal-blue suit, black gloves
const mark = (x, y, s, kind, jp = 0) => { g.save(); g.translate(x, y - jp * s); g.scale(s, s);
  const star = (cx, cy, r, c) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.42 : r; g.lineTo(cx + rr * Math.cos(an), cy + rr * Math.sin(an)); } g.fill(); };
  if (kind === 'cyc') { g.fillStyle = '#111'; g.fillRect(-22, -712, 44, 26); g.strokeStyle = '#e0b440'; g.lineWidth = 16; g.lineCap = 'butt'; g.beginPath(); g.moveTo(-62, -700); g.lineTo(0, -610); g.lineTo(62, -700); g.moveTo(0, -610); g.lineTo(0, -470); g.stroke();
    g.fillStyle = '#b9bec6'; g.beginPath(); g.arc(0, -610, 26, 0, 7); g.fill(); g.fillStyle = '#2a2d33'; g.beginPath(); g.arc(0, -610, 18, 0, 7); g.fill(); g.strokeStyle = '#c0242c'; g.lineWidth = 7; g.beginPath(); g.moveTo(-10, -620); g.lineTo(10, -600); g.moveTo(10, -620); g.lineTo(-10, -600); g.stroke(); }
  if (kind === 'fant') { // teal suit underneath, open off-white jacket on top (teal collar, side panels, hem band, zip pocket)
    g.fillStyle = '#41618f'; g.fillRect(-28, -716, 56, 246); g.fillStyle = '#344f76'; g.fillRect(-20, -716, 40, 22);
    g.fillStyle = '#c9d6ea'; g.beginPath(); g.arc(0, -640, 22, 0, 7); g.fill(); g.strokeStyle = '#344f76'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#41618f'; g.font = anton(30); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4', 0, -638);
    g.fillStyle = '#41618f'; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 28, -712); g.lineTo(sd * 62, -706); g.lineTo(sd * 50, -668); g.lineTo(sd * 28, -676); g.fill(); g.fillRect(sd * 66 - (sd > 0 ? 14 : 0), -660, 14, 186); }
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-28, -676); g.lineTo(-28, -474); g.moveTo(28, -676); g.lineTo(28, -474); g.stroke();
    g.strokeStyle = '#6b7078'; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, -600); g.lineTo(-40, -560); g.stroke(); g.fillStyle = '#9aa0a8'; g.fillRect(-52, -604, 6, 10);
    g.fillStyle = '#41618f'; g.fillRect(-70, -474, 42, 18); g.fillRect(28, -474, 42, 18); g.fillRect(-72, -442, 144, 22);
    g.fillStyle = '#b8bcc2'; g.fillRect(-72, -456, 144, 14); g.fillStyle = '#1a1a1a'; g.fillRect(-12, -459, 24, 20); g.fillStyle = 'rgba(0,0,0,0.14)'; for (let k = 0; k < 6; k++) g.fillRect(-26 + k * 9, -700, 2, 220); }
  if (kind === 'cap') { const tg = g.createLinearGradient(-66, 0, 66, 0); tg.addColorStop(0, 'rgba(0,0,0,0.28)'); tg.addColorStop(0.5, 'rgba(255,255,255,0.06)'); tg.addColorStop(1, 'rgba(0,0,0,0.28)'); g.fillStyle = tg; g.fillRect(-66, -712, 132, 240);
    g.fillStyle = '#8e1f2b'; g.beginPath(); g.moveTo(-66, -700); g.lineTo(-24, -690); g.lineTo(-30, -660); g.lineTo(-66, -650); g.fill(); g.beginPath(); g.moveTo(66, -700); g.lineTo(24, -690); g.lineTo(30, -660); g.lineTo(66, -650); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-60, -655); g.quadraticCurveTo(0, -615, 60, -655); g.stroke();
    const sg = g.createLinearGradient(0, -668, 0, -594); sg.addColorStop(0, '#f1f3f5'); sg.addColorStop(1, '#9aa1a9'); star(0, -630, 36, sg); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 2; g.stroke();
    for (let k = 0; k < 6; k++) { const sx = -60 + k * 20; g.fillStyle = k % 2 ? '#c3c8ce' : '#8e1f2b'; g.fillRect(sx, -578, 20, 88); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(sx + 16, -578, 4, 88); }
    g.strokeStyle = '#5e3b1f'; g.lineWidth = 10; g.beginPath(); g.moveTo(-50, -702); g.lineTo(-46, -600); g.moveTo(50, -702); g.lineTo(46, -600); g.stroke(); g.fillStyle = '#c9ced6'; g.fillRect(-57, -664, 20, 12); g.fillRect(37, -664, 20, 12);
    g.fillStyle = '#5e3b1f'; g.fillRect(-66, -490, 132, 20); g.fillStyle = '#b8bec6'; g.fillRect(-12, -492, 24, 24); }
  if (kind === 'hulk') { g.strokeStyle = 'rgba(40,55,28,0.55)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, -670); g.quadraticCurveTo(-35, -600, 0, -645); g.quadraticCurveTo(35, -600, 70, -670); g.moveTo(0, -645); g.lineTo(0, -500); for (let k = 0; k < 3; k++) { g.moveTo(-34, -580 + k * 30); g.lineTo(34, -580 + k * 30); } g.stroke();
    g.fillStyle = '#5a3d25'; g.fillRect(-70, -492, 140, 18); g.fillStyle = 'rgba(125,148,96,0.9)'; for (let k = 0; k < 7; k++) g.fillRect(-60 + k * 20, -300 + (k % 3) * 40, 10, 6); }
  if (kind === 'thor') { g.strokeStyle = '#2e2e33'; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, -700); g.lineTo(0, -560); g.lineTo(60, -700); g.moveTo(0, -560); g.lineTo(0, -480); g.stroke();
    for (const sd of [-1, 1]) { const dg = g.createRadialGradient(sd * 36 - 6, -646, 3, sd * 36, -640, 28); dg.addColorStop(0, '#e6c77a'); dg.addColorStop(1, '#7a5f2a'); g.fillStyle = dg; g.beginPath(); g.arc(sd * 36, -640, 26, 0, 7); g.fill(); } g.fillStyle = '#8a1b1b'; g.fillRect(-70, -712, 18, 26); g.fillRect(52, -712, 18, 26); }
  if (kind === 'iron') { glow(0, -600, 60, '170,230,255', 0.8); g.fillStyle = '#dff6ff'; g.beginPath(); g.arc(0, -600, 16, 0, 7); g.fill(); }
  if (kind === 'spidey') { g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 22, -690); g.lineTo(k * 34, -520); g.stroke(); } for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-70, -660 + k * 40); g.quadraticCurveTo(0, -650 + k * 40, 70, -660 + k * 40); g.stroke(); }
    g.fillStyle = '#111'; g.beginPath(); g.ellipse(0, -612, 9, 17, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -634, 7, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 4; for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, -618 + k * 6); g.lineTo(sd * 18, -632 + k * 12); g.lineTo(sd * 22, -622 + k * 14); g.stroke(); } }
  g.restore(); };
const shield = (x, y, r) => { g.save(); g.translate(x, y); g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.arc(6, 8, r, 0, 7); g.fill();
  const ring = (k, c0, c1) => { const gr = g.createLinearGradient(-r * k, -r * k, r * k, r * k); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.fill(); };
  ring(1, '#b8343f', '#5e121b'); ring(0.8, '#eef1f4', '#8f979f'); ring(0.6, '#b8343f', '#5e121b'); ring(0.42, '#2c4f96', '#142a57');
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = r * 0.04; [1, 0.8, 0.6, 0.42].forEach((k) => { g.beginPath(); g.arc(0, 0, r * k - r * 0.02, Math.PI * 1.05, Math.PI * 1.6); g.stroke(); });
  const sg = g.createLinearGradient(0, -r * 0.4, 0, r * 0.4); sg.addColorStop(0, '#ffffff'); sg.addColorStop(1, '#a9b0b8'); g.fillStyle = sg; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = r * (k % 2 ? 0.16 : 0.38); g.lineTo(rr * Math.cos(a), rr * Math.sin(a)); } g.fill();
  const sh = g.createLinearGradient(-r, -r, r * 0.2, r * 0.2); sh.addColorStop(0, 'rgba(255,255,255,0.28)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore(); };
const thor = (x, y, s, pose, mood, o = {}) => { cloak(x, y, s, Object.assign({ c1: '#8f1d1d', c2: '#4a0b0b' }, o)); const r = curF(x, y, s, o.look || LOOK.thor, pose, mood, o); mark(x, y, s, 'thor', (o.jumpH || 0) - 0);
  const hx = r.hand[0], hy = r.hand[1]; g.save(); g.translate(hx, hy); g.scale(s, s); g.fillStyle = '#4a3322'; g.fillRect(-6, 0, 12, 70); g.fillStyle = '#9ea4ab'; g.fillRect(-38, 62, 76, 46); g.fillStyle = '#c6ccd2'; g.fillRect(-38, 62, 76, 10); g.restore(); return r; };
// a final: battlefield court, the winners celebrate, scoreboard, then the red 2ND on "Second"
const finalShot = (u, d, i, o) => { const tW = WT(o.wre, i) ?? 1.2, tS = WT(/^Second/, i) ?? d - 0.7; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1250); battleBg(u, { court: true, rim: false }); if (u > tW) confetti(u - tW, 50);
  const rr = curF(300, 1840, 0.95, o.l1, u > tW ? P.flex : null, u > tW ? 'hap' : 'neu'); if (o.m1) mark(300, 1840, 0.95, o.m1, rr.jp / 0.95); wemby(760, 1880, 0.95, null, u > tS ? 'sad' : 'neu', { flip: true }); dimAll(u > tS ? 0.3 : 0.1);
  g.restore(); gPop(o.when, 540, 220, 130, '#ffffff', u + 0.2, u); if (u < tS - 0.05) pop(o.what, 540, 360, 90, '#ffd23f', u - (WT(o.whatre, i) ?? 0.6) + 0.1);
  if (u > tW - 0.1) board(600, o.a, 'SPURS', o.as, o.bs, o.tag, clamp((u - tW + 0.1) / 0.2), 'l'); red2(540, 370, u - tS + 0.05, 170); };
// the NBA incursion: two courts pressed together with a burning seam, team names cracking off
const TEAMS = ['KNICKS', 'CELTICS', 'OKC', 'LAKERS', 'NUGGETS', 'WARRIORS', 'HEAT', 'BUCKS', 'SUNS', 'CAVS'];
const nbaIncursion = (u, br) => { g.fillStyle = '#010103'; g.fillRect(-400, -400, W + 800, H + 800); for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * hash(k * 1.3)})`; g.fillRect(hash(k * 7.7) * 1400 - 160, hash(k * 3.1) * 2100 - 90, 2.5, 2.5); }
  // owner (Dec 20): two basketball-Earths collide and break apart (approach -> hit on "NBA" -> wedges fly off)
  const R = 240, cy = 760, app = br > 0 ? 1 : ease(clamp(u / 0.9)), gap = R * (1 - app) * 1.6 + 6 * Math.sin(u * 2.4) * (br > 0 ? 0 : 1);
  for (const sd of [-1, 1]) { const bx = 540 + sd * (R + gap - 10); if (br <= 0) { ballEarth(bx, cy, R, u, sd > 0 ? 11 : 3); continue; }
    for (let w = 0; w < 7; w++) { const a0 = (w / 7) * Math.PI * 2 + sd, a1 = ((w + 1) / 7) * Math.PI * 2 + sd, am = (a0 + a1) / 2, dist = br * (260 + 260 * hash(w * 3 + sd)), dx = Math.cos(am) * dist + sd * br * 180, dy = Math.sin(am) * dist + br * br * 300;
      g.save(); g.translate(bx + dx, cy + dy); g.rotate(br * (hash(w * 7 + sd) - 0.5) * 2.4); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R + 2, a0, a1); g.closePath(); g.clip(); ballEarth(0, 0, R, u, sd > 0 ? 11 : 3);
      g.strokeStyle = 'rgba(255,150,60,' + clamp(1 - br) + ')'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a0) * R, Math.sin(a0) * R); g.moveTo(0, 0); g.lineTo(Math.cos(a1) * R, Math.sin(a1) * R); g.stroke(); g.restore(); } }
  g.save(); g.globalCompositeOperation = 'lighter'; if (br <= 0 && app > 0.95) { glow(540, cy, 220, '255,110,40', 0.5 + 0.15 * Math.sin(u * 9)); g.strokeStyle = 'rgba(255,140,60,0.95)'; g.shadowColor = '#ff5a1a'; g.shadowBlur = 30; g.lineWidth = 9; g.beginPath(); g.moveTo(540, cy - 200); for (let k = 1; k <= 8; k++) g.lineTo(540 + (hash(k * 3.3) - 0.5) * 26, cy - 200 + k * 50); g.stroke(); }
  if (br > 0) { glow(540, cy, 300 + 500 * br, '255,150,60', 0.9 * clamp(1 - br * 0.8)); for (let k = 0; k < 120; k++) { const a = hash(k * 2.1) * Math.PI * 2, d = (200 + hash(k * 4.3) * 800) * br, x = 540 + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.8; g.fillStyle = 'rgba(255,' + (120 + hash(k) * 110 | 0) + ',50,' + clamp(1 - br * 0.8) + ')'; g.fillRect(x, y, 6 + hash(k * 9) * 12, 6 + hash(k * 9) * 12); } }
  g.restore();
  if (false) TEAMS.forEach((t, k) => { const x = 170 + (k % 2) * 740, y = 360 + Math.floor(k / 2) * 170, b = clamp((br - k * 0.06) / 0.3), fall = b * b * 900; g.save(); g.translate(x + (k % 2 ? 1 : -1) * b * 80, y + fall); g.rotate((k % 2 ? 1 : -1) * b * 0.6); st1(t, 0, 0, 58, '#ffffff', { a: 1 - b * 0.6 }); if (b > 0) { g.strokeStyle = `rgba(255,140,60,${1 - b})`; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, -20); g.lineTo(0, 10); g.lineTo(50, -15); g.stroke(); } g.restore(); }); };
const S_B = [
  S_A[0], S_A[1],
  // 2 "Victor Wembanyama has played four finals. He lost all four."  (four blank trophies, a red X on each)
  (u, d) => { const tF = WT(/^four/, 2) ?? 1.0, tL = WT(/^lost/, 2) ?? 1.9; g.save(); cam(zoomIn(u, 1.0, 1.07, d), 540, 1250); battleBg(u); dimAll(0.3); wemby(540, 1960, 1.0, null, u > tL ? 'sad' : 'neu', { flare: 0.3 }); g.restore();
    for (let k = 0; k < 4; k++) { const t0 = tF - 0.1 + k * 0.1, x = 160 + k * 253; if (u > t0) { g.save(); g.globalAlpha = clamp((u - t0) / 0.15); trophy(x, 660, 0.55, ''); g.restore(); } xMark(x, 590, u - tL - 0.15 - k * 0.14, 0.75); }
    if (u > tF - 0.1) gPop('4 FINALS', 540, 230, 150, '#ffffff', u - tF + 0.1, u); if (u > tL - 0.05) gPop('LOST ALL 4', 540, 395, 110, '#ff3b30', u - tL + 0.05, u); },
  // 2 "Paris, 2024. The Olympic final. Silver."  (Paris 2024 final: USA beat France; Wemby wore 32 for France)
  (u, d) => { const tF = WT(/^Olympic/, 3) ?? 1.0, tSi = WT(/^Silver/, 3) ?? 2.4; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1200); battleBg(u);
    g.fillStyle = '#3a3833'; g.fillRect(140, 1640, 280, 260); g.fillStyle = '#48453f'; g.fillRect(400, 1560, 280, 340); g.fillStyle = '#3a3833'; g.fillRect(660, 1700, 280, 200); st1('2', 280, 1740, 110, '#c4ced4'); st1('1', 540, 1680, 120, '#ffd23f'); st1('3', 800, 1790, 100, '#cd7f32');
    { const r1 = curF(540, 1560, 0.78, LOOK.usaCap, P.flex, 'neu'); mark(540, 1560, 0.78, 'cap', r1.jp / 0.78); shield(r1.hand[0] - 10, r1.hand[1] + 40, 95); } cloak(280, 1640, 0.82); curF(280, 1640, 0.82, LOOK_FRA(), null, 'neu'); capeFront(280, 1640, 0.82); if (u > tSi - 0.1) medal(280, 1190, 0.55, '#d9dee6', u);
    g.restore(); gPop('PARIS 2024', 540, 220, 140, '#ffffff', u + 0.2, u); if (u > tF - 0.1) pop('OLYMPIC FINAL', 540, 370, 90, '#ffd23f', u - tF + 0.1); if (u > tSi - 0.1) gPop('SILVER', 830, 900, 140, '#d9dee6', u - tSi + 0.1, u); red2(830, 1090, u - tSi - 0.35, 150); },
  // 3 "December 2025. The NBA Cup final. The Knicks come back in the fourth. Second."  (Dec 16 2025: Knicks 124, Spurs 113; Knicks won the 4th 35-19)
  (u, d) => finalShot(u, d, 4, { wre: /^Knicks/, whatre: /^NBA/, when: 'DEC 2025', what: 'NBA CUP FINAL', l1: LOOK.cyc, m1: 'cyc', a: 'KNICKS', as: 124, bs: 113, tag: 'NBA CUP' }),
  // 4 "June 2026. The NBA Finals. The Knicks again. Second."  (Knicks won the 2026 Finals 4-1)
  (u, d) => finalShot(u, d, 5, { wre: /^Knicks/, whatre: /^NBA/, when: 'JUNE 2026', what: 'NBA FINALS', l1: LOOK.cyc, m1: 'cyc', a: 'KNICKS', as: 4, bs: 1, tag: 'NBA FINALS' }),
  // 5 "This December. Another NBA Cup final. The Celtics. Second."  (Dec 11 2026: Celtics 94, Spurs 84)
  (u, d) => finalShot(u, d, 6, { wre: /^Celtics/, whatre: /^Cup/, when: 'DEC 11, 2026', what: 'NBA CUP FINAL', l1: LOOK.bosHk, m1: 'hulk', a: 'CELTICS', as: 94, bs: 84, tag: 'NBA CUP' }),
  // 6 "Four finals. Four times second."
  (u, d) => { const tT = WT(/^times/, 7) ?? 1.0; g.save(); cam(zoomIn(u, 1.05, 1.0, d), 540, 1250); battleBg(u); dimAll(0.35); wemby(540, 1840, 1.0, null, 'neu', { flare: 0.2 }); g.restore();
    const L4 = ['PARIS 24', 'CUP 25', 'FINALS 26', 'CUP 26']; L4.forEach((t, k) => { const t0 = 0.1 + k * Math.max(0.15, (tT - 0.1) / 4), x = 160 + k * 253; if (u > t0) { red2(x, 560, u - t0, 110); st1(t, x, 680, 46, '#ffffff', { a: clamp((u - t0) / 0.15) }); } });
    gPop('4 FINALS', 540, 230, 150, '#ffffff', u + 0.2, u); if (u > tT - 0.1) gPop('4 TIMES 2ND', 540, 380, 110, '#ff3b30', u - tT + 0.1, u); },
  // 7 "So Victor stopped playing by their rules."  (his castle)
  (u, d) => { const tR = WT(/^it/, 8) ?? 0.8, on = u > tR - 0.05; g.save(); cam(1.0 + 0.12 * clamp(u / d), 540, 1250); shk(u - tR + 0.05, 16, 0.35); throneBg(u); aura(540, 1840, 1.0, on ? 1 : 0.4, on ? 5 : 2); wemby(540, 1840, 1.0, on ? P.flex : null, on ? 'sad' : 'neu', { flare: on ? 0.9 : 0.2 }); g.restore();
    pop('SO VICTOR', 540, 230, 120, '#ffffff', u + 0.1); if (on) gPop('DID IT.', 540, 400, 170, GRN, u - tR + 0.05, u); },
  // 8 "When Doom's worlds collided, he built his own from the pieces."
  (u, d) => { const tC = WT(/^collided/, 9) ?? 0.8, tB = WT(/^rebuilt/, 9) ?? 1.5; incursionBg(u, { boom: u > tC ? clamp((u - tC) / 1.6) : 0 }); g.save(); g.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0); if (u > tB) { glow(540, 1500, 500, GRN_RGB, 0.3 * clamp((u - tB) / 0.4)); wemby(540, 1900, 0.72, null, 'neu', { flare: 0.5 }); } g.restore();
    if (u > tC - 0.1) gPop('WORLDS COLLIDED', 540, 230, 120, '#ffffff', u - tC + 0.1, u); if (u > tB - 0.05) gPop('IN HIS NAME', 540, 1300, 110, GRN, u - tB + 0.05, u); },
  // 9 "Now Victor wants to break the NBA... and rebuild it in his name."  (the NBA incursion)
  (u, d) => { const tB = WT(/^NBA/, 10) ?? 1.0; g.save(); cam(1.0 + 0.04 * clamp(u / d), 540, 1000); shk(u - tB, 14, 0.4); nbaIncursion(u, u > tB ? (u - tB) / 1.2 : 0); { const fl = u > tB ? clamp((u - tB) / 0.9) : 0; g.save(); g.translate(250 - 200 * fl, 1700 + 500 * fl * fl); g.rotate(-1.2 * fl); curF(0, 0, 0.7, LOOK.spidey, fl > 0 ? P.flex : null, fl > 0 ? 'sad' : 'neu'); mark(0, 0, 0.7, 'spidey'); g.restore(); } aura(540, 1900, 0.8, 0.9, 4); wemby(540, 1900, 0.8, u > tB ? P.flex : null, u > tB ? 'sad' : 'neu', { flare: 0.8 }); g.restore();
    pop('NOW:', 540, 210, 100, '#ffffff', u + 0.1); if (u > tB - 0.1) gPop('THE NBA', 540, 350, 150, GRN, u - tB + 0.1, u); },
  // 10 "32 points a night. 12 rebounds."  (2026-27 through Dec 18: 32.0 PPG, 12.6 RPG — ESPN / Basketball-Reference) + he blocks Chet (thunder-god look)
  (u, d) => { const tR = WT(/^12/, 11) ?? 1.4, tB = Math.max(0.6, tR - 0.35), k = clamp(u / tB), hit = u >= tB, k1 = clamp(u / 0.8), k2 = clamp((u - tR + 0.1) / 0.6); g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1250); battleBg(u, { court: true, rim: false, storm: hit });
    thor(330, 1830, 0.92, hit ? P.follow : P.shoot, hit ? 'sad' : 'neu', { look: LOOK.sgaThor, jumpH: hit ? 0 : 120 * Math.sin(Math.PI * k) });
    const jh = 320 * Math.sin(Math.PI * clamp((u - tB + 0.45) / 0.9)); cloak(700, 1830, 1.0, { jumpH: jh, flare: 0.6 }); const r = curF(700, 1830, 1.0, LOOK.wb, UP, hit ? 'sad' : 'neu', { flip: true, live: true, jumpH: jh }); capeFront(700, 1830, 1.0, { jumpH: jh });
    const bh = [r.hand[0], r.hand[1] - 20]; if (!hit) { const [bx, by] = arcPt(390, 1050, bh[0], bh[1], 160, k); ball(bx, by, 30, u * 8); } else { const q = (u - tB) / 0.55; if (q < 1) ball(lerp(bh[0], -150, q), lerp(bh[1], bh[1] + 500, q * q), 30, u * 20); burst(bh[0], bh[1], u - tB, 40, '57,255,122', 600); }
    g.restore(); flash(u - tB, 0.5); gT(String(Math.round(32 * k1)), 300, 300, 200, GRN, u); st1('POINTS', 300, 430, 60, '#ffffff'); if (u > tR - 0.1) { gT((12.6 * k2).toFixed(1), 780, 300, 200, '#ffffff', u); st1('REBOUNDS', 780, 430, 60, '#ffffff'); } st1('PER GAME', 540, 520, 52, '#c9d1e0'); },
  // 12 "Second in the league in scoring... for now."  (ESPN, Dec 18: 2nd in PPG)
  (u, d) => { const tS = WT(/^scoring/, 12) ?? 1.0, tN = WT(/^now/, 12) ?? 1.8, on = u > tN - 0.05; g.save(); cam(on ? 1.3 + 0.08 * clamp((u - tN) / 0.8) : 1.12 + 0.05 * u, 540, 1150); shk(u - tN + 0.05, 18, 0.4); throneBg(u); aura(540, 1840, 1.05, on ? 1 : 0.4, on ? 5 : 2); wemby(540, 1840, 1.05, null, on ? 'sad' : 'neu', { flare: on ? 0.9 : 0.3 }); g.restore();
    gPop('#2 IN SCORING', 540, 230, 120, '#ffffff', u + 0.15, u); if (u > tS - 0.1 && !on) red2(540, 420, u - tS + 0.1, 150); if (on) gPop('FOR NOW.', 540, 420, 190, GRN, u - tN + 0.05, u); },
  // 13 "The Knicks. The Celtics. He remembers every one."  (his castle: the two cards get a green X)
  (u, d) => { const tK = WT(/^Knicks/, 13) ?? 0.2, tC = WT(/^Celtics/, 13) ?? 0.9, tR = WT(/^remembers/, 13) ?? 1.7; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); throneBg(u); wemby(540, 1840, 1.0, null, u > tR ? 'sad' : 'neu', { flare: 0.3 }); g.restore();
    const cardT = (x, t, c, t0, sc) => { if (u < t0) return; const a = clamp((u - t0) / 0.15); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,10,20,0.92)'; g.beginPath(); g.roundRect(x - 210, 290, 420, 300, 24); g.fill(); g.strokeStyle = c; g.lineWidth = 8; g.stroke(); g.restore(); st1(t, x, 390, 90, c, { a }); st1(sc, x, 500, 60, '#ffffff', { a });
      if (u > tR) { g.save(); g.translate(x, 440); g.strokeStyle = GRN; g.shadowColor = GRN; g.shadowBlur = 30; g.lineWidth = 22; g.lineCap = 'round'; const q = clamp((u - tR) / 0.25); g.beginPath(); g.moveTo(-150, -110); g.lineTo(-150 + 300 * q, -110 + 220 * q); if (q > 0.5) { g.moveTo(150, -110); g.lineTo(150 - 300 * (q - 0.5) * 2, -110 + 220 * (q - 0.5) * 2); } g.stroke(); g.restore(); } };
    cardT(300, 'KNICKS', '#f58426', tK - 0.1, 'x2'); cardT(780, 'CELTICS', '#2fbf5f', tC - 0.1, 'x1'); if (u > tR - 0.1) gPop('HE REMEMBERS', 540, 760, 120, GRN, u - tR + 0.1, u); },
  // 12 "And he's coming back for them."  (battlefield storm, no end card)
  (u, d) => { const tB = WT(/^second/, 14) ?? 1.2, tT = WT(/^time/, 14) ?? 0.3, on = u > tB - 0.05; g.save(); cam(1.04 + 0.1 * clamp(u / Math.max(0.6, d)), 540, 1150); shk(u - tB + 0.05, 22, 0.5); battleBg(u, { storm: true }); if (on) { shock(540, 1500, u - tB + 0.05, 1000, '120,255,160'); crack(540, 1500, u - tB + 0.05, 700); }
    aura(540, 1840, 1.1, on ? 1 : 0.6, on ? 6 : 3); wemby(540, 1840, 1.1, on ? P.flex : null, on ? 'sad' : 'neu', { flare: on ? 1 : 0.5 }); g.restore(); flash(u - tB + 0.05, 0.6, 0.15);
    pop('THIS TIME', 540, 230, 120, '#ffffff', u - tT + 0.15); if (on) gPop('NO 2ND.', 540, 410, 220, GRN, u - tB + 0.05, u); },
];
// ===================== VERSION 3 (owner, Dec 20): story rewrite =====================
// promise -> 4 finals -> decision -> Earth-basketballs collide -> basketball Battleworld -> both ends -> MVP #1 -> twist: Luka #1 in scoring -> white throne
// Earth-basketball (owner's reference: an Earth-print ball with navy seams): oceans, continents, clouds, pebble grain, navy channels
const EARTH_TEX = {};
const earthTex = (sd) => { if (EARTH_TEX[sd]) return EARTH_TEX[sd]; const N = 512, c = document.createElement('canvas'); c.width = 2 * N; c.height = N; const x2 = c.getContext('2d'), im = x2.createImageData(2 * N, N), D = im.data;
  const vn = (x, y, s) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, h = (a, b) => hash(((a % 64) + 64) % 64 * 131 + b * 17 + s), sm = (t) => t * t * (3 - 2 * t); const a = h(xi, yi), b = h(xi + 1, yi), c1 = h(xi, yi + 1), d = h(xi + 1, yi + 1); return lerp(lerp(a, b, sm(xf)), lerp(c1, d, sm(xf)), sm(yf)); };
  const fbm = (x, y, s) => { let v = 0, a = 0.5, f = 1; for (let o = 0; o < 5; o++) { v += a * vn(x * f, y * f, s + o * 7); a *= 0.5; f *= 2; } return v; };
  for (let y = 0; y < N; y++) for (let x = 0; x < 2 * N; x++) { const u = x / N * 4, v = y / N * 4, land = fbm(u, v, sd), cl = fbm(u * 1.6 + 9, v * 2.4, sd + 50), i = (y * 2 * N + x) * 4; let r, g2, b;
    if (land > 0.52) { const t = clamp((land - 0.52) / 0.2), dry = fbm(u * 2, v * 2, sd + 90); r = lerp(110, 205, dry) * (0.85 + 0.15 * t); g2 = lerp(140, 170, 1 - dry) * (0.9 + 0.1 * t); b = lerp(70, 115, dry); if (Math.abs(y / N - 0.5) > 0.4) { r = g2 = b = 235; } }
    else { const dp = clamp((0.52 - land) / 0.25); r = lerp(70, 18, dp); g2 = lerp(150, 70, dp); b = lerp(215, 150, dp); }
    const cw = clamp((cl - 0.55) / 0.15) * 0.9; r = lerp(r, 248, cw); g2 = lerp(g2, 250, cw); b = lerp(b, 252, cw); const pb = (hash(x * 0.37 + y * 1.91) - 0.5) * 18; D[i] = r + pb; D[i + 1] = g2 + pb; D[i + 2] = b + pb; D[i + 3] = 255; }
  x2.putImageData(im, 0, 0); return (EARTH_TEX[sd] = c); };
const earthBall = (x, y, r, u, sd) => { const tex = earthTex(sd); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const sc = (2 * r) / tex.height, off = ((u * 18 + sd * 97) % (tex.width * sc));
  g.drawImage(tex, x - r - off, y - r, tex.width * sc, 2 * r); g.drawImage(tex, x - r - off + tex.width * sc, y - r, tex.width * sc, 2 * r);
  g.strokeStyle = '#13285a'; g.lineWidth = r * 0.04; g.beginPath(); g.moveTo(x - r, y + r * 0.04); g.quadraticCurveTo(x, y + r * 0.1, x + r, y + r * 0.04); g.stroke();
  g.beginPath(); g.ellipse(x, y - r * 0.15, r * 1.02, r * 0.62, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.beginPath(); g.ellipse(x, y + r * 0.95, r * 1.1, r * 0.35, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  const sh = g.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.25, x, y, r * 1.05); sh.addColorStop(0, 'rgba(255,255,255,0.18)'); sh.addColorStop(0.55, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, r * 1.25, '90,160,255', 0.16); g.restore(); };
// basketball Battleworld: one patchwork planet-ball of stitched "domains" (hardwood, street asphalt, Paris blue, sand, ice), hoops sticking out, green energy seams
const DOMAINS = [['#c98d4f', '#a86f36', 'wood'], ['#3a3d44', '#2a2c31', 'street'], ['#2b4fa0', '#1c3570', 'paris'], ['#d8c08a', '#b89a62', 'sand'], ['#cfe3ee', '#9fbccc', 'ice'], ['#2f6b46', '#1f4a31', 'grass'], ['#7a2a2a', '#561c1c', 'clay']];
const battleBall = (x, y, r, u, k = 1) => { g.save(); g.translate(x, y); g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); const sp = u * 0.08;
  for (let i = 0; i < 9; i++) { const a0 = (i / 9) * Math.PI * 2 + sp, a1 = ((i + 1) / 9) * Math.PI * 2 + sp, D = DOMAINS[i % DOMAINS.length];
    g.beginPath(); g.moveTo((hash(i) - 0.5) * r * 0.3, (hash(i * 3) - 0.5) * r * 0.3); for (let q = 0; q <= 8; q++) { const a = lerp(a0, a1, q / 8); g.lineTo(Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.2); } g.closePath();
    const gg = g.createLinearGradient(-r, -r, r, r); gg.addColorStop(0, D[0]); gg.addColorStop(1, D[1]); g.fillStyle = gg; g.fill();
    g.save(); g.clip(); g.strokeStyle = D[2] === 'wood' ? 'rgba(90,50,20,0.35)' : D[2] === 'street' ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.18)'; g.lineWidth = D[2] === 'wood' ? 4 : 6;
    for (let q = -6; q <= 6; q++) { g.beginPath(); g.moveTo(-r, q * r * 0.16); g.lineTo(r, q * r * 0.16 + (D[2] === 'wood' ? 0 : r * 0.2)); g.stroke(); }
    const ma = (a0 + a1) / 2, mx = Math.cos(ma) * r * 0.55, my = Math.sin(ma) * r * 0.55; g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; g.beginPath(); g.arc(mx, my, r * 0.12, 0, 7); g.stroke(); g.restore(); }
  g.strokeStyle = '#0e0e10'; g.lineWidth = r * 0.04; g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.moveTo(0, -r); g.lineTo(0, r); g.stroke(); g.beginPath(); g.ellipse(-r * 1.05, 0, r * 0.62, r * 1.05, 0, -1.2, 1.2); g.stroke(); g.beginPath(); g.ellipse(r * 1.05, 0, r * 0.62, r * 1.05, 0, Math.PI - 1.2, Math.PI + 1.2); g.stroke();
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(110,255,150,${0.5 + 0.3 * Math.sin(u * 7)})`; g.shadowColor = GRN; g.shadowBlur = 25; g.lineWidth = 4; for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + sp; g.beginPath(); g.moveTo(0, 0); for (let q = 1; q <= 6; q++) g.lineTo(Math.cos(a) * r * q / 6 + (hash(i * 7 + q) - 0.5) * 18, Math.sin(a) * r * q / 6 + (hash(i * 5 + q) - 0.5) * 18); g.stroke(); } g.restore();
  const sh = g.createRadialGradient(-r * 0.45, -r * 0.5, r * 0.3, 0, 0, r * 1.05); sh.addColorStop(0, 'rgba(255,255,255,0.14)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.65)'); g.fillStyle = sh; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.55 + Math.sin(u * 0.3) * 0.05, px = Math.cos(a) * r, py = Math.sin(a) * r, s = clamp((k - i * 0.08) / 0.3); if (s <= 0) continue; g.save(); g.translate(px, py); g.rotate(a + Math.PI / 2); g.scale(s, s);
    g.fillStyle = '#9aa1a8'; g.fillRect(-4, -70, 8, 70); g.fillStyle = '#f2f2f2'; g.fillRect(-26, -96, 52, 34); g.strokeStyle = '#c0392b'; g.lineWidth = 3; g.strokeRect(-12, -84, 24, 16); g.strokeStyle = '#ff6a1a'; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -60, 14, 4, 0, 0, 7); g.stroke(); g.restore(); }
  g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y, r * 1.3, GRN_RGB, 0.22); g.restore(); };
const starBg = (n = 110) => { g.fillStyle = '#010103'; g.fillRect(-400, -400, W + 800, H + 800); for (let k = 0; k < n; k++) { g.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * hash(k * 1.3)})`; g.fillRect(hash(k * 7.7) * 1400 - 160, hash(k * 3.1) * 2100 - 90, 2.5, 2.5); } };
// two Earth-balls approach (k 0..1), press with a burning seam, then shatter (br 0..1)
const ballIncursion = (u, k, br) => { const R = 250, cy = 820, gap = R * (1 - ease(k)) * 1.7;
  for (const sd of [-1, 1]) { const bx = 540 + sd * (R + gap - 8); if (br <= 0) { plainEarth(bx, cy, R, u, sd > 0 ? 11 : 3); continue; }
    for (let w = 0; w < 7; w++) { const a0 = (w / 7) * Math.PI * 2 + sd, a1 = ((w + 1) / 7) * Math.PI * 2 + sd, am = (a0 + a1) / 2, dist = br * (260 + 260 * hash(w * 3 + sd)), dx = Math.cos(am) * dist + sd * br * 180, dy = Math.sin(am) * dist + br * br * 300;
      g.save(); g.globalAlpha = clamp(1.4 - br); g.translate(bx + dx, cy + dy); g.rotate(br * (hash(w * 7 + sd) - 0.5) * 2.4); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R + 2, a0, a1); g.closePath(); g.clip(); plainEarth(0, 0, R, u, sd > 0 ? 11 : 3); g.restore(); } }
  g.save(); g.globalCompositeOperation = 'lighter'; if (br <= 0 && k > 0.97) { glow(540, cy, 230, '255,110,40', 0.55 + 0.15 * Math.sin(u * 9)); g.strokeStyle = 'rgba(255,140,60,0.95)'; g.shadowColor = '#ff5a1a'; g.shadowBlur = 30; g.lineWidth = 9; g.beginPath(); g.moveTo(540, cy - 210); for (let q = 1; q <= 8; q++) g.lineTo(540 + (hash(q * 3.3) - 0.5) * 26, cy - 210 + q * 52); g.stroke(); }
  if (br > 0) { glow(540, cy, 300 + 500 * br, '255,150,60', 0.9 * clamp(1 - br * 0.8)); for (let q = 0; q < 120; q++) { const a = hash(q * 2.1) * Math.PI * 2, d = (200 + hash(q * 4.3) * 800) * br, xx = 540 + Math.cos(a) * d, yy = cy + Math.sin(a) * d * 0.8; g.fillStyle = 'rgba(255,' + (120 + hash(q) * 110 | 0) + ',50,' + clamp(1 - br * 0.8) + ')'; g.fillRect(xx, yy, 6 + hash(q * 9) * 12, 6 + hash(q * 9) * 12); } } g.restore(); };
// white Doom look: white armour suit with SPURS 1, white hood face (wbw_*), white fur-trimmed cape
LOOK.wbWhite = Object.assign({}, LOOK.wb, { spriteKey: 'WBW', longSleeve: true, glove: '#e6e8eb', jc: '#eef0f2', jc2: '#cfd4d9', trim: '#b9975a', side: '#b9975a', pantsCol: '#e4e7ea', shoeCol: '#e9ecef', shoeBack: '#aeb4ba', numc: '#b9975a' });
const whiteCloak = (x, y, s, o = {}) => cloak(x, y, s, Object.assign({ c1: '#f4f5f6', c2: '#b9bfc6' }, o));
const whiteFront = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); for (const sd of [-1, 1]) { g.fillStyle = '#f7f7f5'; g.beginPath(); g.ellipse(sd * 74, -722, 66, 32, sd * 0.25, 0, 7); g.fill(); g.strokeStyle = 'rgba(185,151,90,0.8)'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#d4b26a'; g.beginPath(); g.arc(sd * 62, -700, 20, 0, 7); g.fill(); g.strokeStyle = '#8a6d32'; g.lineWidth = 4; g.stroke(); }
  g.strokeStyle = 'rgba(150,155,160,0.55)'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-58, -600 + k * 34); g.lineTo(58, -600 + k * 34); g.stroke(); }
  g.fillStyle = '#d4b26a'; g.beginPath(); g.arc(0, -440, 16, 0, 7); g.fill(); g.restore(); };
const THRONE = { lean: 0.0, sh: [-0.75, 0.75], el: [0.6, -0.6], hip: [-0.15, 0.15], kn: [-0.05, -0.05], head: 0.04 };
const whiteThroneBg = (u) => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f3efe6'); bg.addColorStop(1, '#cfc7b8'); g.fillStyle = bg; g.fillRect(-400, -400, W + 800, H + 800);
  g.strokeStyle = 'rgba(120,120,125,0.25)'; g.lineWidth = 3; for (let k = 0; k < 30; k++) { const x0 = hash(k * 3.1) * 1300 - 100, y0 = hash(k * 5.3) * 2000; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 80, y0 + 60, x0 + 40 + hash(k) * 200, y0 + 160); g.stroke(); }
  for (const sd of [-1, 1]) { g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.moveTo(540 + sd * 560, -100); g.quadraticCurveTo(540 + sd * 400, 700, 540 + sd * 520, 1900); g.lineTo(540 + sd * 700, 1900); g.lineTo(540 + sd * 700, -100); g.fill(); }
  const cg = g.createLinearGradient(440, 0, 640, 0); cg.addColorStop(0, '#8a6a2a'); cg.addColorStop(0.5, '#f0d47e'); cg.addColorStop(1, '#8a6a2a'); g.fillStyle = cg; g.fillRect(470, 0, 140, 1300);
  g.strokeStyle = '#6b5020'; g.lineWidth = 4; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(540, 60 + k * 140); g.lineTo(600, 130 + k * 140); g.lineTo(540, 200 + k * 140); g.lineTo(480, 130 + k * 140); g.closePath(); g.stroke(); }
  for (const sd of [-1, 1]) { g.fillStyle = '#e9e6df'; g.beginPath(); g.moveTo(540 + sd * 90, 300); g.lineTo(540 + sd * 330, 520); g.lineTo(540 + sd * 330, 1500); g.lineTo(540 + sd * 90, 1500); g.fill(); g.strokeStyle = 'rgba(120,120,125,0.35)'; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = '#ddd8cf'; g.fillRect(250, 1460, 580, 90); g.fillStyle = '#c9a85a'; g.fillRect(250, 1460, 580, 10); for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? '#e6e1d8' : '#d8d2c7'; g.fillRect(140 - k * 40, 1840 + k * 60, 800 + k * 80, 60); }
  g.save(); g.globalCompositeOperation = 'screen'; glow(540, 600, 700, '255,236,190', 0.35); g.restore(); };
// a ranked list card (MVP ladder / scoring)
const rankCard = (u, title, rows, o = {}) => { const x0 = 140, w = 800, y0 = o.y || 520; g.save(); g.fillStyle = 'rgba(8,10,20,0.88)'; g.beginPath(); g.roundRect(x0, y0 - 130, w, 110 + rows.length * 150, 26); g.fill(); g.strokeStyle = o.c || GRN; g.lineWidth = 6; g.stroke(); g.restore(); st1(title, 540, y0 - 70, 70, o.c || GRN);
  rows.forEach((r, k) => { const t0 = (o.t0 || 0.1) + k * 0.12; if (u < t0) return; const a = clamp((u - t0) / 0.15), y = y0 + 40 + k * 150, hi = r[3]; g.save(); g.globalAlpha = a; g.fillStyle = hi ? 'rgba(57,255,122,0.18)' : 'rgba(255,255,255,0.06)'; g.fillRect(x0 + 24, y - 60, w - 48, 120); g.restore();
    st1(r[0], x0 + 90, y, 80, hi ? GRN : '#ffffff', { a }); st1(r[1], x0 + 400, y, 62, '#ffffff', { a }); st1(r[2], x0 + w - 120, y, 62, '#ffd23f', { a }); }); };
// many incursions at once: pairs of Earth-balls all over space crash and shatter one after another (k = 0..1 over the line)
const PAIRS = [[540, 820, 150, 0.0], [230, 420, 90, 0.15], [850, 460, 100, 0.3], [250, 1180, 105, 0.45], [840, 1200, 95, 0.6], [540, 300, 70, 0.72], [130, 800, 60, 0.82], [960, 850, 65, 0.9]];
// owner's clip (Dec 20): the worlds don't shatter like glass — where they meet they crumble into a burning band of glowing rock, then fall apart into a debris field
const pairInc = (cx, cy, R, u, k, br, sd) => { const gap = R * (1 - ease(k)) * 1.7, x1 = cx - R - gap + 4 + R * 0.12 * br, x2 = cx + R + gap - 4 - R * 0.12 * br, ux = 1, uy = 0, tx = 0, ty = 1, Lh = R * 0.95;
  g.save(); g.globalAlpha = clamp(1 - br * 1.25); plainEarth(x1, cy, R, u, sd + 3); plainEarth(x2, cy, R, u, sd + 11); g.restore();
  const heat = k > 0.92 ? clamp((k - 0.92) / 0.08) : 0, e = Math.max(heat * 0.35, br); if (e <= 0) return; const bw = R * (0.25 + 1.1 * br);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let j = 0; j < 5; j++) { const s0 = (j / 4 * 2 - 1) * Lh * 0.8; glow(cx + tx * s0, cy + ty * s0, bw + R * 0.45, '255,95,25', 0.55 * e * (1 - 0.4 * br)); } glow(cx, cy, R * (0.5 + 1.2 * br), '255,170,80', 0.6 * e * (1 - 0.7 * br));
  const n = 300; for (let i = 0; i < n; i++) { const h1 = hash(i * 3.1 + sd), s = (h1 * 2 - 1) * Lh * Math.sqrt(1 - (h1 * 2 - 1) ** 2 * 0.6), c = (hash(i * 5.7 + sd) + hash(i * 8.3 + sd) - 1) * bw * 0.6, dir = hash(i * 2.2 + sd) < 0.5 ? -1 : 1, fly = br * R * (0.4 + 1.6 * hash(i * 4.4 + sd)), hot = clamp(1 - br * (0.5 + hash(i * 6.1)));
    const px = cx + tx * s * (1 + br * 0.8) + ux * (c + dir * fly), py = cy + ty * s * (1 + br * 0.8) + uy * (c + dir * fly) + 0.3 * fly * (hash(i * 9.1 + sd) - 0.5), r = R * (hash(i * 9.9) < 0.15 ? 0.05 + 0.04 * hash(i) : 0.015 + 0.025 * hash(i * 7.1));
    g.fillStyle = `rgba(255,${Math.round(60 + 170 * hot * hash(i * 1.1))},${Math.round(40 * hot * hot)},${(e * (0.3 + 0.7 * hot)).toFixed(2)})`; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); }
  g.restore(); if (br <= 0) return;
  for (let i = 0; i < 34; i++) { const side = i % 2 ? 1 : -1, pcx = side < 0 ? x1 : x2, ox = -side * R * (0.05 + 0.85 * hash(i * 1.3 + sd)), oy = (hash(i * 2.9 + sd) * 2 - 1) * R * 0.75, an = Math.atan2(oy, -side * R * 0.6), fly = br * R * (0.3 + 1.4 * hash(i * 3.7 + sd)) * (1 + 0.6 * (1 - Math.abs(ox) / R)), rr = R * (0.12 + 0.16 * hash(i * 5.3 + sd));   // pieces of the planet itself: cut from its own surface, burning edges
    g.save(); g.globalAlpha = clamp(1.4 - br * 1.2); g.translate(pcx + ox + Math.cos(an) * fly * side * -1 * -1, cy + oy + Math.sin(an) * fly); g.rotate(br * (hash(i * 7.7) - 0.5) * 2.5); const pp = new Path2D(); for (let v = 0; v < 7; v++) { const a2 = v / 7 * 6.283, rv = rr * (0.65 + 0.5 * hash(i * 11 + v + sd)); pp.lineTo(Math.cos(a2) * rv, Math.sin(a2) * rv); } pp.closePath();
    g.save(); g.clip(pp); plainEarth(-ox, -oy, R, u, sd + (side < 0 ? 3 : 11)); g.restore(); g.strokeStyle = 'rgba(255,110,30,0.95)'; g.lineWidth = Math.max(2, rr * 0.1); g.shadowColor = '#ff6a1a'; g.shadowBlur = rr * 0.5; g.stroke(pp); g.restore(); } };
const multiIncursion = (u, k) => { PAIRS.forEach(([cx, cy, R, t0], i) => { const kk = clamp((k - t0) / 0.18), br = clamp((k - t0 - 0.18) / 0.35); if (br < 1) pairInc(cx, cy, R, u, kk, br, i * 5); }); };
const throneShot = (u, d, tB, look) => { const on = u > tB - 0.05; g.save(); cam(1.12 - 0.1 * clamp(u / d), 540, 1250); shk(u - tB + 0.05, 14, 0.4); whiteThroneBg(u);
    const sy = 1900; whiteCloak(540, sy, 1.15, { flare: 0.9 }); g.save(); g.translate(540, sy); g.fillStyle = '#e4dfd6'; g.fillRect(-300, -500, 600, 70); for (const sd of [-1, 1]) { g.fillStyle = '#efebe4'; g.fillRect(sd * 300 - 45, -620, 90, 200); g.fillStyle = '#c9a85a'; g.fillRect(sd * 300 - 50, -630, 100, 22); } g.restore(); curF(540, sy, 1.0, look, THRONE, on ? 'sad' : 'neu'); whiteFront(540, sy, 1.0);
    g.save(); g.translate(540, sy); const wg = (y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#fbfbfa'); q.addColorStop(1, '#c3c9cf'); return q; };
    g.fillStyle = wg(-480, -380); g.beginPath(); g.roundRect(-200, -480, 400, 110, 40); g.fill();   // lap
    for (const sd of [-1, 1]) { g.fillStyle = wg(-400, -40); g.beginPath(); g.roundRect(sd * 105 - 58, -400, 116, 360, 30); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(sd * 105, -395, 74, 52, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,125,130,0.45)'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#b9975a'; g.fillRect(sd * 105 - 58, -140, 116, 14); g.fillStyle = '#e9ecef'; g.beginPath(); g.ellipse(sd * 112, -30, 70, 30, 0, 0, 7); g.fill(); g.strokeStyle = '#9aa1a8'; g.lineWidth = 3; g.stroke(); }
    g.fillStyle = wg(-400, -40); g.fillRect(-60, -400, 120, 340);
    g.fillStyle = wg(-470, -60); g.beginPath(); g.moveTo(-38, -470); g.lineTo(38, -470); g.lineTo(30, -70); g.lineTo(-30, -70); g.closePath(); g.fill(); g.strokeStyle = '#b9975a'; g.lineWidth = 4; g.stroke();
    for (let k = 0; k < 5; k++) { g.fillStyle = '#b9975a'; g.fillRect(-26, -420 + k * 70, 52, 8); } g.fillStyle = '#b9975a'; g.fillRect(-200, -478, 400, 20); g.fillStyle = '#d4b26a'; g.beginPath(); g.arc(0, -468, 20, 0, 7); g.fill();
    g.restore(); g.restore(); flash(u - tB + 0.05, 0.5, 0.12); };
const S_C = [
  S_A[0], S_A[1],
  // 2 "Victor Wembanyama has played four finals in his career. And what happened made him decide to do something no one expected him to do."  (promise; the losses are NOT revealed yet)
  (u, d) => { const tF = WT(/^four/, 2) ?? 0.9, tH = WT(/^happened/, 2) ?? 2.6, tE = WT(/^expected/, 2) ?? 4.8, push = clamp((u - tH) / Math.max(0.5, d - tH)); g.save(); cam(1.0 + 0.35 * ease(push), 540, 1150 + 120 * push); battleBg(u, { storm: u > tE }); dimAll(0.25 + 0.25 * push);
    for (let k = 0; k < 4; k++) { const t0 = tF - 0.1 + k * 0.1, x = 160 + k * 253; if (u > t0) { g.save(); g.globalAlpha = clamp((u - t0) / 0.15) * (1 - 0.6 * push); trophy(x, 660, 0.55, ''); g.restore(); } }
    aura(540, 1840, 1.0, 0.3 + 0.7 * push, 2 + 4 * push); wemby(540, 1840, 1.0, u > tE ? P.flex : null, u > tE ? 'sad' : 'neu', { flare: 0.2 + 0.7 * push }); g.restore(); flash(u - tE, 0.4, 0.12);
    if (u > tF - 0.1) gPop('4 FINALS', 540, 230, 150, '#ffffff', u - tF + 0.1, u); if (u > tE - 0.1) gPop('NO ONE EXPECTED IT', 540, 395, 96, GRN, u - tE + 0.1, u); },
  S_B[3], S_B[4], S_B[5], S_B[6],
  // 7 "Four finals. Four times second. So here's what no one expected:"
  (u, d) => { const tT = WT(/^times/, 7) ?? 1.0, tE = WT(/^expected/, 7) ?? 2.6, on = u > tE - 0.05; g.save(); cam(zoomIn(u, 1.05, 1.0, d), 540, 1250); battleBg(u); dimAll(on ? 0.6 : 0.35); aura(540, 1840, 1.0, on ? 1 : 0.2, on ? 6 : 1); wemby(540, 1840, 1.0, null, on ? 'sad' : 'neu', { flare: on ? 0.9 : 0.2 }); g.restore();
    const L4 = ['PARIS 24', 'CUP 25', 'FINALS 26', 'CUP 26']; if (!on) L4.forEach((t, k) => { const t0 = 0.1 + k * Math.max(0.15, (tT - 0.1) / 4), x = 160 + k * 253; if (u > t0) { red2(x, 560, u - t0, 110); st1(t, x, 680, 46, '#ffffff', { a: clamp((u - t0) / 0.15) }); } });
    if (!on) { gPop('4 FINALS', 540, 230, 150, '#ffffff', u + 0.2, u); if (u > tT - 0.1) gPop('4 TIMES 2ND', 540, 380, 110, '#ff3b30', u - tT + 0.1, u); } else gPop('WHAT NO ONE EXPECTED', 540, 300, 92, GRN, u - tE + 0.05, u); },
  // 8 "If he can't win their finals... he'll take their whole league."  (the two Earth-balls drift together)
  (u, d) => { const tT = WT(/^take/, 8) ?? 1.4; g.save(); cam(1.0 + 0.06 * clamp(u / d), 540, 1000); starBg(); ballIncursion(u, clamp(u / d) * 0.98, 0); g.restore();
    pop("CAN'T WIN THEIR FINALS?", 540, 220, 84, '#ffffff', u + 0.1); if (u > tT - 0.1) gPop('TAKE THE LEAGUE.', 540, 1350, 120, GRN, u - tT + 0.1, u); },
  // 9 "So he caused the incursions. Every NBA world, in every universe, crashing into each other... until only one was left. His."  (all the worlds crash; the basketball Battleworld is left)
  (u, d) => { const tI = WT(/^incursions/, 9) ?? 0.6, tU = WT(/^until/, 9) ?? 3.6, tH = WT(/^His/, 9) ?? d - 0.6, k = clamp((u - tI + 0.3) / Math.max(0.8, tU - tI + 0.3)); g.save(); cam(1.0 + 0.05 * clamp(u / d), 540, 1000); if (u < tU) shk((u * 3) % 1, 8, 0.3); starBg();
    if (u < tU) multiIncursion(u, k); else { const kb = clamp((u - tU) / 0.6); g.save(); g.globalAlpha = kb; battleBall(540, 820, 260 * (0.6 + 0.4 * ease(kb)), u, kb); g.restore(); }
    if (u > tH - 0.05) { aura(540, 1900, 0.72, 1, 5); wemby(540, 1900, 0.72, P.flex, 'sad', { flare: 0.8 }); } g.restore();
    if (u > tI - 0.1) gPop('INCURSION', 540, 220, 140, '#ff8a3a', u - tI + 0.1, u); if (u > tU - 0.1) pop('ONLY ONE LEFT', 540, 380, 100, '#ffffff', u - tU + 0.1); if (u > tH - 0.05) gPop('HIS.', 540, 1190, 160, GRN, u - tH + 0.05, u); },
  // 10 "Now he blocks almost four shots a game."  (2026-27: 3.7 BPG, Basketball-Reference Dec 18) + the block on Thor (SGA)
  (u, d) => { const tB = Math.max(0.6, (WT(/^blocks/, 10) ?? 0.5) + 0.15), k = clamp(u / tB), hit = u >= tB, k1 = clamp((u - tB) / 0.7); g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1250); battleBg(u, { court: true, rim: false, storm: hit });
    thor(330, 1830, 0.92, hit ? P.follow : P.shoot, hit ? 'sad' : 'neu', { look: LOOK.sgaThor, jumpH: hit ? 0 : 120 * Math.sin(Math.PI * k) });
    const jh = 320 * Math.sin(Math.PI * clamp((u - tB + 0.45) / 0.9)); cloak(700, 1830, 1.0, { jumpH: jh, flare: 0.6 }); const r = curF(700, 1830, 1.0, LOOK.wb, UP, hit ? 'sad' : 'neu', { flip: true, live: true, jumpH: jh }); capeFront(700, 1830, 1.0, { jumpH: jh });
    const bh = [r.hand[0], r.hand[1] - 20]; if (!hit) { const [bx, by] = arcPt(390, 1050, bh[0], bh[1], 160, k); ball(bx, by, 30, u * 8); } else { const q = (u - tB) / 0.55; if (q < 1) ball(lerp(bh[0], -150, q), lerp(bh[1], bh[1] + 500, q * q), 30, u * 20); burst(bh[0], bh[1], u - tB, 40, '57,255,122', 600); }
    g.restore(); flash(u - tB, 0.5); if (hit) { gT((3.7 * k1).toFixed(1), 540, 300, 230, GRN, u); st1('BLOCKS PER GAME', 540, 450, 66, '#ffffff'); } },
  // 11 "Grabs 13 rebounds. Scores 32. Both ends of the floor."  (12.6 RPG, 32.0 PPG — Basketball-Reference / ESPN, Dec 18)
  (u, d) => { const tR = WT(/^rebounds/, 11) ?? 0.5, tS = WT(/^Scores/, 11) ?? 1.3, tB = WT(/^Both/, 11) ?? 2.2, k2 = clamp((u - tR + 0.3) / 0.6), k3 = clamp((u - tS) / 0.6), on = u > tB - 0.05; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); battleBg(u, { court: true, rim: false, storm: on });
    if (on) { g.save(); g.globalCompositeOperation = 'lighter'; glow(250, 1500, 420, '80,150,255', 0.3); glow(830, 1500, 420, GRN_RGB, 0.3); g.restore(); }
    const jh = u < tS ? 260 * Math.sin(Math.PI * clamp(u / 0.9)) : 0; aura(540, 1840, 1.0, on ? 1 : 0.5, on ? 6 : 2); cloak(540, 1840, 1.0, { jumpH: jh, flare: 0.5 }); const r = curF(540, 1840, 1.0, LOOK.wb, u < tS ? UP : P.flex, on ? 'sad' : 'neu', { live: u < tS, jumpH: jh }); capeFront(540, 1840, 1.0, { jumpH: jh }); if (u < tS) ball(r.hand[0], r.hand[1] - 30, 32, u * 4);
    g.restore(); gT((12.6 * k2).toFixed(1), 300, 300, 180, '#ffffff', u); st1('REBOUNDS', 300, 420, 56, '#ffffff'); if (u > tS - 0.1) { gT((32 * k3).toFixed(1), 780, 300, 180, GRN, u); st1('POINTS', 780, 420, 56, '#ffffff'); } if (on) { st1('DEFENSE', 250, 1300, 70, '#8fb8ff'); st1('OFFENSE', 830, 1300, 70, GRN); } },
  // 12 "Number one on the MVP ladder."  (NBA.com Kia MVP Ladder, Dec 4 2026: 1 Wembanyama, 2 Doncic, 3 Antetokounmpo)
  (u, d) => { const tO = WT(/^one/, 12) ?? 0.3; g.save(); cam(zoomIn(u, 1.0, 1.04, d), 540, 1250); throneBg(u); aura(540, 1880, 0.9, 0.8, 3); wemby(540, 1880, 0.9, P.flex, 'neu', { flare: 0.4 }); g.restore();
    rankCard(u, 'MVP LADDER', [['1', 'WEMBANYAMA', '', true], ['2', 'DONČIĆ', ''], ['3', 'GIANNIS', '']], { y: 420, t0: 0.05 }); },
  // 13 "But one list still says second. Scoring."  (mid-Dec 2026: Doncic 35.9, Wembanyama 32.2 — the first name is hidden until the next line)
  (u, d) => { const tS = WT(/^Scoring/, 13) ?? 1.4; g.save(); cam(zoomIn(u, 1.04, 1.0, d), 540, 1250); battleBg(u); dimAll(0.45); wemby(540, 1880, 0.9, null, 'neu', { flare: 0.2 }); g.restore();
    if (u > tS - 0.1) rankCard(u, 'SCORING', [['1', '???', '35.9'], ['2', 'WEMBANYAMA', '32.2', true]], { y: 420, c: '#ff3b30', t0: tS - 0.1 }); if (u > tS + 0.3) red2(860, 760, u - tS - 0.3, 120); if (u < tS - 0.1) gPop('ONE LIST SAYS', 540, 380, 110, '#ffffff', u + 0.1, u); },
  // 14 "And the man in first... is Luka Doncic. The one who asked."  (Luka / Mister Fantastic on top; callback to the opening question)
  (u, d) => { const tL = WT(/^Luka/, 14) ?? 1.0, tA = WT(/^asked/, 14) ?? 2.4, on = u > tA - 0.05; g.save(); if (!on) { cam(zoomIn(u, 1.0, 1.06, d), 540, 1250); battleBg(u, { storm: true }); dimAll(0.3); if (u > tL - 0.05) { const r = curF(540, 1920, 0.92, LOOK.luka, P.flex, 'hap'); mark(540, 1920, 0.92, 'fant', r.jp / 0.92); } }
    else { cam(1.35, 400, 1100); battleBg(u, { storm: true }); const r = curF(300, 1800, 0.98, LOOK.luka, KNEEL_POINT, 'hap'); mark(300, 1800, 0.98, 'fant', r.jp / 0.98); stretch(r.hand[0], r.hand[1], 760, 1060, 0.85, 0.98); cloak(820, 1815, 1.12, { flare: 0.15 }); curF(820, 1815, 1.12, LOOK.wbStare, null, 'neu', { flip: true }); capeFront(820, 1815, 1.12); } g.restore();
    if (!on) { rankCard(u, 'SCORING', [['1', u > tL - 0.05 ? 'DONČIĆ' : '???', '35.9', u > tL - 0.05], ['2', 'WEMBANYAMA', '32.2']], { y: 330, c: '#ff3b30', t0: -1 }); } else { st1('"VICTOR, DID YOU DO THIS?"', 540, 260, 70, '#ffffff'); gPop('THE ONE WHO ASKED', 540, 400, 100, GRN, u - tA + 0.05, u); } },
  // 15 "So Victor is coming for him. And this time... there is no second."  (the white throne: Wemby in the white Doom suit, SPURS 1)
  (u, d) => { const tC = WT(/^coming/, 15) ?? 0.4, tB = WT(/^second/, 15) ?? d - 0.9, on = u > tB - 0.05; throneShot(u, d, tB, LOOK.wbWhite);
    if (u > tC - 0.1 && !on) gT('COMING FOR #1', 540, 230, 110, '#ffffff', u, 'rgba(185,151,90,1)'); if (on) gPop('NO 2ND.', 540, 300, 220, GRN, u - tB + 0.05, u); },
];
// ===================== VERSION 4 (my own pass on v3, same voice): name on frame 1 of the promise, more incursions with shock rings, rivals kneel before the white throne =====================
const KNEEL_BOW = { lean: 0.22, sh: [0.2, -0.1], el: [0.5, 0.4], hip: [0.05, -0.12], kn: [-1.6, -1.5], head: 0.35 };
const PAIRS4 = PAIRS.concat([[300, 1520, 100, 0.2], [800, 1600, 115, 0.4], [540, 1330, 80, 0.58], [150, 1700, 70, 0.7], [930, 1250, 70, 0.85]]);
const multiIncursion4 = (u, k, kd) => { PAIRS4.forEach(([cx, cy, R, t0], i) => { const kk = clamp((k - t0) / 0.18), br = clamp((k - t0 - 0.18) / 0.35); if (br < 1) pairInc(cx, cy, R, u, kk, br, i * 5); if (br > 0) shock(cx, cy, (k - t0 - 0.18) * kd, R * 4, '255,150,60'); }); };
const S_D = S_C.slice();
// 2: the name is on screen before "four finals" lands (no empty second)
S_D[2] = (u, d) => { const tF = WT(/^four/, 2) ?? 0.9; S_C[2](u, d); if (u < tF - 0.1) { gPop('WEMBANYAMA', 540, 230, 150, '#ffffff', u + 0.15, u); st1('SPURS · 7\'4"', 540, 360, 60, '#c9d1e0'); } };
// 8: bigger question
S_D[8] = (u, d) => { const tT = WT(/^take/, 8) ?? 1.4; g.save(); cam(1.0 + 0.06 * clamp(u / d), 540, 1000); starBg(); ballIncursion(u, clamp(u / d) * 0.98, 0); g.restore();
  gPop("CAN'T WIN", 540, 220, 130, '#ffffff', u + 0.1, u); pop('THEIR FINALS?', 540, 360, 100, '#ffffff', u); if (u > tT - 0.1) gPop('TAKE THE LEAGUE.', 540, 1350, 130, GRN, u - tT + 0.1, u); };
// 9: worlds crash all over the frame, each break throws a ring; INCURSION hands over to ONLY ONE LEFT
S_D[9] = (u, d) => { const tI = WT(/^incursions/, 9) ?? 0.6, tU = WT(/^until/, 9) ?? 3.6, tH = WT(/^His/, 9) ?? d - 0.6, span = Math.max(0.8, tU - tI + 0.3), k = clamp((u - tI + 0.3) / span); g.save(); cam(1.0 + 0.05 * clamp(u / d), 540, 1000); if (u < tU) shk((u * 3) % 1, 8, 0.3); starBg();
  if (u < tU) multiIncursion4(u, k, span); else { const kb = clamp((u - tU) / 0.6); shock(540, 820, u - tU, 1100, '120,255,160'); g.save(); g.globalAlpha = kb; battleBall(540, 820, 260 * (0.6 + 0.4 * ease(kb)), u, kb); g.restore(); }
  if (u > tH - 0.05) { aura(540, 1900, 0.72, 1, 5); wemby(540, 1900, 0.72, P.flex, 'sad', { flare: 0.8 }); } g.restore(); flash(u - tU, 0.35, 0.1);
  if (u > tI - 0.1 && u < tU - 0.1) gPop('INCURSION', 540, 220, 140, '#ff8a3a', u - tI + 0.1, u); if (u > tU - 0.1) gPop('ONLY ONE LEFT', 540, 220, 120, '#ffffff', u - tU + 0.1, u); if (u > tH - 0.05) gPop('HIS.', 540, 1190, 160, GRN, u - tH + 0.05, u); };
// 15: on "this time" the rivals drop to their knees in front of the throne (Luka, Cyclops, Hulk, Thor)
S_D[15] = (u, d) => { const tT = WT(/^time/, 15) ?? 1.2; S_C[15](u, d); if (u < tT - 0.05) return; g.save(); cam(1.12 - 0.1 * clamp(u / d), 540, 1250);
  [[120, LOOK.luka, 'fant', false], [300, LOOK.cyc, 'cyc', false], [760, LOOK.bosHk, 'hulk', true], [965, LOOK.sgaThor, null, true]].forEach(([x, lk, mk, fl], i) => { const t0 = tT - 0.05 + i * 0.07, q = clamp((u - t0) / 0.25); if (q <= 0) return; g.save(); g.globalAlpha = q; g.translate(0, -60 * (1 - ease(q))); const r = curF(x, 1960, 0.6, lk, KNEEL_BOW, 'sad', { flip: fl }); if (mk) mark(x, 1960, 0.6, mk, r.jp / 0.6); g.restore(); });
  g.restore(); };
// ===================== VERSION 5 = the YouTube cut of v3 (Dec 24): new last line, owner's new white-hood head on the throne; the crash-landing tease after it is wemby-battleworld/source_code/tease.js =====================
LOOK.wbWhiteX = Object.assign({}, LOOK.wbWhite, { spriteKey: 'WBX' });
const S_E = S_C.slice();
S_E[15] = (u, d) => { const tC = WT(/^came/, 15) ?? 0.5, tB = WT(/^beaten/, 15) ?? 1.7; throneShot(u, d, tB, LOOK.wbWhiteX); if (u > tC - 0.1 && u < tB - 0.05) gT('CAME FOR #1', 540, 230, 110, '#ffffff', u, 'rgba(185,151,90,1)'); if (u > tB - 0.05) { gPop('BEATEN', 540, 220, 150, '#ffffff', u - tB + 0.05, u); gPop('EVERYONE', 540, 375, 170, GRN, u - (WT(/^everyone/, 15) ?? tB + 0.4) + 0.05, u); } };
const S = VER === 5 ? S_E : VER === 4 ? S_D : VER === 3 ? S_C : VER === 2 ? S_B : S_A;

// captions: short phrases (max 3 words) cut at pauses, words pop as spoken, key words bigger in green. Lines with their own big words skip them.
const NOCAP = new Set(VER >= 3 ? [1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15] : VER === 2 ? [1, 2, 3, 7, 8, 9, 10, 11, 12, 14] : [1]);
const KEY = /^(FOUR|LOST|DOOM|DOCTOR|35|30|14|SPURS|NINE|THIS|CELTICS|SILVER|COLLIDED|BREAK|NAME|REMEMBERS|RULES|SECOND|SILVER|PARIS|2024|32|12|DONE|SCORING|VICTOR|CLOT|BLOOD|SHOULDER|OVER|SEVEN-FOOT-FOUR|SAME|CLEAR|ANGRIER|BLOCKS|AGAIN|EVERY|CHAMPS|7|FLOOR|FINALS|KNICKS|BACK|NOW|ABSOLUTELY)$/;
let CH = null;
const buildCH = () => { CH = []; let cur = []; WORDS.forEach((w, k) => { cur.push(k); if (w.br || cur.length === 3 || (WORDS[k + 1] && WORDS[k + 1].s - w.e > 0.22)) { CH.push(cur); cur = []; } }); if (cur.length) CH.push(cur); };
const capW = (w) => w.toUpperCase().replace(/[.,!?…]+$/, '');
const caption = (t) => { if (!CH) buildCH(); const c = CH.findIndex((ch, q) => { const a = WORDS[ch[0]].s - 0.05, b = CH[q + 1] ? Math.min(WORDS[CH[q + 1][0]].s - 0.05, WORDS[ch[ch.length - 1]].e + 0.45) : WORDS[ch[ch.length - 1]].e + 0.45; return t >= a && t < b; }); if (c < 0) return;
  const ws = CH[c].filter((k) => t >= WORDS[k].s - 0.05).map((k) => ({ w: capW(WORDS[k].w), s: WORDS[k].s })); if (!ws.length) return;
  const isK = (w) => KEY.test(w) || /^\d/.test(w); const all = CH[c].map((k) => capW(WORDS[k].w)); const sz = (w) => (isK(w) ? 124 : 104);
  let tot = 0; const gap = 40; all.forEach((w) => { g.font = anton(sz(w)); tot += g.measureText(w).width + gap; }); tot -= gap; const fit = Math.min(1, 940 / tot);
  g.save(); g.translate(540, 1420); g.scale(fit, fit); let x = -tot / 2; all.forEach((w, q) => { g.font = anton(sz(w)); const ww = g.measureText(w).width; if (q < ws.length) { const p = 1 + 0.22 * clamp(1 - (t - ws[q].s) / 0.12); g.save(); g.translate(x + ww / 2, 0); g.scale(p, p); if (VER >= 3 ? WORDS[CH[c][q]].s < LINES[1].s - 0.1 : isK(w)) gT(w, 0, 0, sz(w), GRN, t); else st1(w, 0, 0, sz(w), '#ffffff'); g.restore(); } x += ww + gap; }); g.restore(); };
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
const SC = cv.width / W;
const ANG = [{ z: 1.18, fx: 540, fy: 170 }, { z: 1.1, fx: 400, fy: 170 }, { z: 1.1, fx: 680, fy: 170 }, { z: 1.26, fx: 540, fy: 170 }];
let CUTS = [];
const makeCuts = () => { CUTS = LINES.map((l, i) => { const a = i === 0 ? 0 : l.s - 0.15, b = LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL, out = []; let last = a; for (const w of WORDS) { if (w.s <= a + 0.85 || w.s >= b - 0.45) continue; if (w.s - last >= 0.85) { out.push(w.s - 0.03); last = w.s; } } return (VER >= 3 ? [0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15] : VER === 2 ? [0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14] : [0, 1, 6, 11, 12]).includes(i) ? [] : out; }); };
const SUBF = +(new URLSearchParams(location.search).get('sub') || 1);
window.renderFrame = (f) => { if (CLEAN && !window.__nt) { window.__nt = 1; g.fillText = () => {}; g.strokeText = () => {}; } const t = f / (30 * SUBF); T = t; DRAWN = []; g.setTransform(SC, 0, 0, SC, 0, 0); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); { const uu = t - s0; const pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; g.translate(W / 2 + Math.sin(t * 0.8) * 5, H / 2 + Math.cos(t * 0.65) * 5); g.scale(pk * 1.012, pk * 1.012); g.translate(-W / 2, -H / 2);
    const cs = (CUTS[i] || []).filter((c) => c <= t), j = cs.length; if (j > 0) { const A = ANG[(j + i) % ANG.length], uc = t - cs[j - 1], q = A.z * (1 + 0.05 * Math.pow(clamp(1 - uc / 0.2), 2)); g.translate(A.fx, A.fy); g.scale(q, q); g.translate(-A.fx, -A.fy); } } S[i](t - s0, d); g.restore(); g.setTransform(SC, 0, 0, SC, 0, 0);
  if (!window.GT) { window.GT = document.createElement('canvas'); GT.width = cv.width; GT.height = cv.height; } const gt = GT.getContext('2d'); gt.clearRect(0, 0, GT.width, GT.height); gt.drawImage(cv, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'contrast(1.12) saturate(1.25)'; g.drawImage(GT, 0, 0); g.filter = 'none'; g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(210,255,225,0.4)'); gr.addColorStop(0.55, 'rgba(160,230,190,0.18)'); gr.addColorStop(1, 'rgba(10,40,30,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (!NOCAP.has(i) && !CLEAN) caption(t);
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
// HD heads from the owner's Gemini sheets (wemby-doom/assets) cut with tools/face_cut.py; SG "smile" slot = his angry face, "sad" slot = shocked; WB "sad" slot = the shout
const SPRK = { CH: 'ch_neu', CH_SM: 'ch_hap', CH_SD: 'ch_sad', WB: 'wb_neu', WB_SM: 'wb_hap', WB_SD: 'wb_sad', SG: 'sg_neu', SG_SM: 'sg_hap', SG_SD: 'sg_sad', JT: 'jt_neu', JT_SM: 'jt_hap', JT_SD: 'jt_sad', JB: 'jb_neu', JB_SM: 'jb_hap', JB_SD: 'jb_sad', C18: 'c18_neu', C18_SM: 'c18_hap', JTG: 'jtg_neu', JTG_SM: 'jtg_hap', JTG_SD: 'jtg_sad', JBR: 'jbr_neu', JBR_SM: 'jbr_hap', JBR_SD: 'jbr_sad', LK: 'lk_neu', LK_SM: 'lk_hap', LK_SD: 'lk_sad', LK2: 'lk_neu', LK2_SM: 'lk2_hap', LK2_SD: 'lk2_sad', WBW: 'wbw_neu', WBW_SM: 'wbw_hap', WBW_SD: 'wbw_sad', WBX: 'wbx_neu', WBX_SM: 'wbx_hap', WBX_SD: 'wbx_sad', WBS: 'wbs_neu', WBS_SM: 'wbs_neu', WBS_SD: 'wbs_neu', LK2F: 'lk2f_neu', LK2F_SM: 'lk2f_hap', LK2F_SD: 'lk2f_sad', DM: 'dm_neu', DM_SM: 'dm_hap', DM_SD: 'dm_sad', JBN: 'jbn_neu', JBN_SM: 'jbn_hap', JBN_SD: 'jbn_sad' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch(VER >= 2 ? './words' + VER + '.json' : './words.json').then((r) => r.json()), fetch(VER >= 2 ? './lines' + VER + '.json' : './lines.json').then((r) => r.json()), spritesP]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + MONT; makeCuts(); window.ready = true; });
