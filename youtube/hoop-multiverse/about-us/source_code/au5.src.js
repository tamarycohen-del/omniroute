// "About us" v4 (director pass, Dec 17). One shape: our IG profile (reels tab) is the world; the camera moves in and out of it.
// Clock = Drew voice word timings (fixed take). Design coords 1080x1920. See ../TREATMENT.md.
const W = 1080, H = 1920, cv = document.getElementById('c'), G0 = cv.getContext('2d'), SC = cv.width / W;
const off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height; const GO = off.getContext('2d'); let g = GO;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const GRAIN = [0, 1, 2, 3].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return c; });
let CL = {}, IM = {}; const DUR = 28.4;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
const eOut = (k) => 1 - Math.pow(1 - clamp(k), 4);                       // entrances
const eIO = (k) => { k = clamp(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }; // moves between states
const spring = (tau, f = 2.2, z = 0.45) => (tau < 0 ? 0 : Math.exp(-z * 2 * Math.PI * f * tau) * Math.cos(2 * Math.PI * f * Math.sqrt(1 - z * z) * tau));
// colour tokens: tinted dark page, gold = our numbers, red = the doubters
const C = { bg: '#0d1322', bg2: '#151d31', ink: '#ffffff', dim: '#9aa6bf', gold: '#ffc83d', red: '#ff4040', blue: '#0095f6', grey: '#2b3347', skin: '#f2c9a0' };
// key times (seconds) from the measured Drew word timings
const K = { lin: 1.68, rose: 3.12, every: 4.64, here: 5.36, nobody: 6.16, and: 7.76, page: 9.04, same: 9.6, one: 10.56, big: 11.76, views: 12.32,
  but: 14.43, n125: 15.2, followUs: 16.56, night: 17.68, comeback: 19.28, goal: 20.48, thousand: 21.68, ifT: 23.12, doubted: 24.08, follow: 25.08, send: 25.68, friend: 26.32 };
window.DUR = DUR; window.FPS = 30;

// ---------- the world: our profile page, reels tab ----------
const Y0 = 800, TW = 356, TH = 633, GAP = 6;
const slotXY = (k) => [(k % 3) * (TW + GAP), Y0 + Math.floor(k / 3) * (TH + GAP)];
const slotC = (k) => { const [x, y] = slotXY(k); return [x + TW / 2, y + TH / 2]; };
const TILES = [{ c: 'jb', f: 20 }, { c: 'lin', f: 10 }, { c: 'rose', f: 30, rose: 1 }, { c: 'kd', f: 12 }, { c: 'deni', f: 14 }, { c: 'lwin', f: 18 }, { s: 's_kaw' }, { c: 'kd', f: 30 }, { c: 'deni', f: 30 }];
const NEW = { c: 'gia', f: 0 }, DROP = 18.45;                               // the new story drops in on "a new"
const PLAY = [[0, 1.68, 0], [1.68, 3.12, 1], [3.12, 7.76, 2], [10.4, 14.43, 3]]; // [from, to, slot] — only the focused tile moves
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const frameOf = (c, u, sp = 0.6) => { const n = CL[c] || 1; let i = Math.floor(u * 30 * sp) % Math.max(2 * n - 2, 1); if (i >= n) i = 2 * n - 2 - i; return i; };
const drawTile = (tl, x, y, w, h, u) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = C.bg2; g.fillRect(x, y, w, h);
  let im; if (tl.s) im = IM[tl.s]; else { const f = u == null ? tl.f : frameOf(tl.c, u); im = IM[tl.c + '_' + String(f + 1).padStart(3, '0')]; }
  if (im) { const z = tl.rose ? 1.45 : 1, sw = im.width / z, sh = im.height / z, sx = (im.width - sw) / 2, sy = tl.rose ? im.height - sh : (im.height - sh) / 2; g.drawImage(im, sx, sy, sw, sh, x, y, w, h);
    if (u != null && tl.c) { const ci = IM['cut_' + tl.c + '_' + String(frameOf(tl.c, u) + 1).padStart(3, '0')], fr = frameOf(tl.c, u);
      const put = () => { if (ci) { const q = ci.width / im.width; g.drawImage(ci, sx * q, sy * q, sw * q, sh * q, x, y, w, h); } };
      fxTile(TNOW, tl, fr, x, y, w, h, put, z); } }
  g.restore(); };
const stat = (n, l, x, col, sc = 1) => { g.save(); g.translate(x, 268); g.scale(sc, sc); g.font = '62px "Anton"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(n, 0, 0); g.restore();
  g.font = '29px "DejaVu Sans"'; g.fillStyle = C.dim; g.textAlign = 'center'; g.fillText(l, x, 338); };
const followers = (t) => (t >= K.follow ? '126' : '125');
let TNOW = 0;
const drawWorld = (t) => { TNOW = t; g.fillStyle = C.bg; g.fillRect(-2000, -3000, W + 4000, 9000);
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = 'bold 40px "DejaVu Sans"'; g.fillStyle = C.ink; g.fillText('multivers_hoops', 50, 92);
  // avatar with story ring
  const ring = g.createLinearGradient(60, 190, 280, 410); ring.addColorStop(0, '#feda75'); ring.addColorStop(0.5, '#d62976'); ring.addColorStop(1, '#4f5bd5');
  g.strokeStyle = ring; g.lineWidth = 9; g.beginPath(); g.arc(170, 290, 118, 0, 7); g.stroke(); g.save(); g.beginPath(); g.arc(170, 290, 106, 0, 7); g.clip(); if (IM.prof) g.drawImage(IM.prof, 64, 184, 212, 212); g.restore();
  const lit = clamp((t - K.page) / 0.4); const fol = t >= K.page ? C.gold : C.ink;
  const pop126 = 1 + 0.55 * spring(t - K.follow, 2.4, 0.35) * (t >= K.follow ? 1 : 0), fly = t > 20.9 && t < 23.2;   // the 125 leaves the header while it is the bar's start
  stat('39', 'posts', 470, C.ink); g.save(); g.globalAlpha = fly ? 0.25 : 1; stat(followers(t), 'followers', 690, lit > 0 ? fol : C.ink, pop126); g.restore(); stat('—', 'following', 910, C.ink);
  g.textAlign = 'left'; g.font = '46px "Anton"'; g.fillStyle = C.ink; g.fillText('Multiverse Hoops', 50, 462); g.font = '31px "DejaVu Sans"'; g.fillStyle = '#d5dbe8'; g.fillText('NBA stories nobody believed in 🏀', 50, 518);
  // follow button (pressed at "follow")
  const on = t >= K.follow, press = Math.exp(-Math.pow((t - K.follow + 0.02) / 0.07, 2)) * 0.06; g.save(); g.translate(540, 628); g.scale(1 - press, 1 - press);
  g.fillStyle = on ? C.grey : C.blue; rr(-500, -48, 1000, 96, 18); g.fill(); g.fillStyle = C.ink; g.textAlign = 'center'; g.font = '44px "Anton"'; g.fillText(on ? 'Following ✓' : 'Follow', 0, 2); g.restore();
  // tabs: grid / reels (active) / tagged
  g.strokeStyle = C.dim; g.lineWidth = 4; g.strokeRect(160, 728, 40, 40); g.beginPath(); g.moveTo(173, 728); g.lineTo(173, 768); g.moveTo(187, 728); g.lineTo(187, 768); g.moveTo(160, 741); g.lineTo(200, 741); g.moveTo(160, 755); g.lineTo(200, 755); g.stroke();
  g.strokeStyle = C.ink; rr(520, 728, 40, 40, 8); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.moveTo(533, 738); g.lineTo(551, 748); g.lineTo(533, 758); g.fill(); g.fillRect(360, 790, 360, 5);
  g.strokeStyle = C.dim; rr(880, 728, 40, 40, 8); g.stroke();
  // grid; at DROP the new tile falls into slot 0 and every tile steps one slot along (children lag 0.04 s each)
  const list = t < DROP ? TILES.map((tl, k) => [tl, k, k]) : [[NEW, -1, 0], ...TILES.map((tl, k) => [tl, k, k + 1])];
  for (const [tl, from, to] of list) { let x, y; if (tl === NEW) { const k = eOut((t - DROP) / 0.45); [x, y] = slotXY(0); y = lerp(y - 900, y, k); }
    else { const k = t < DROP ? 1 : eIO((t - DROP - 0.06 - from * 0.04) / 0.5); const [x0, y0] = slotXY(from), [x1, y1] = slotXY(to); x = lerp(x0, x1, k); y = lerp(y0, y1, k); }
    if (to > 8) continue; let u = null; for (const [a, b, s] of PLAY) if (t >= a && t < b && s === from && t < DROP) u = t - a; if (tl === NEW && t >= DROP) u = t - DROP;
    drawTile(tl, x, y, TW, TH, u); } };

// ---------- camera: world point at screen centre + zoom; moves are eased, holds creep 1-3 % ----------
const FULL = W / TW; // a tile fills the screen
const SHOTS = [ // [t, x, y, z, moveDur]
  [0, ...slotC(0), FULL, 0], [K.lin - 0.1, ...slotC(1), FULL, 0.2], [K.rose - 0.1, ...slotC(2), FULL, 0.2],
  [K.here, 540, 1290, 0.64, 1.0],                       // pull out: the clips were tiles on one page
  [K.and, 540, 470, 1.0, 0.8],                          // up to the header: this page
  [K.one, ...slotC(3), FULL, 1.1],                      // push through the Durant tile
  [K.but, 690, 290, 1.85, 0],                            // hard cut: tight on followers
  [K.night - 0.05, 540, 1600, 0.85, 0.8],               // back to the grid for the new story
  [K.goal - 0.05, 540, 470, 1.0, 0.7],                  // header again
  [K.ifT, 540, 470, 1.22, 0.9],                         // settle on the follow button before the tap
];
const cam = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; const s = SHOTS[i], p = SHOTS[Math.max(i - 1, 0)];
  const k = s[4] > 0 ? eIO((t - s[0]) / s[4]) : 1; const end = SHOTS[i + 1] ? SHOTS[i + 1][0] : DUR; const creep = 1 + 0.025 * clamp((t - s[0] - s[4]) / Math.max(end - s[0] - s[4], 0.5));
  const still = t >= K.follow - 0.6 && t < K.follow + 0.4 ? 1 : creep;   // the camera settles before the click
  if (i === 0 || k >= 1) return { x: s[1], y: s[2], z: s[3] * still };
  // zoom moves interpolate in log space so a push feels even
  return { x: lerp(p[1], s[1], k), y: lerp(p[2], s[2], k), z: Math.exp(lerp(Math.log(p[3]), Math.log(s[3]), k)) }; };
const w2s = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];

// ---------- screen text ----------
const txt = (s, x, y, size, col = C.ink, a = 1, maxW = 980) => { g.save(); g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width, sc = w > maxW ? maxW / w : 1;
  g.translate(x, y); g.scale(sc, sc); g.globalAlpha = a; g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowOffsetX = size * 0.05; g.shadowOffsetY = size * 0.06; g.shadowBlur = size * 0.12; g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); };
// entrance: ease-out 0.4 s with 26 px rise; exit: ease-in 0.18 s
// kinetic-typography mask reveal (iart-ai skill): words rise from behind a baseline mask, 0.06 s stagger, 0.5 s easeOutExpo; exit 0.18 s
const eExpo = (k) => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(k)));
const say = (t, s, x, y, size, col, tin, tout) => { if (t < tin || t > tout) return; const ex = 1 - clamp((t - tout + 0.18) / 0.18);
  g.save(); g.font = `${size}px "Anton"`; const ws = s.split(' '), wd = ws.map((w) => g.measureText(w).width), gap = size * 0.25, tot = wd.reduce((a, b) => a + b, 0) + gap * (ws.length - 1), sc = tot > 980 ? 980 / tot : 1; g.restore();
  let cx = x - (tot * sc) / 2; ws.forEach((w, i) => { const k = eExpo((t - tin - i * 0.06) / 0.45), ww = wd[i] * sc, sz = size * sc; if (k > 0) { g.save(); const m = lerp(1.45, 1, k);
    g.translate(cx + ww / 2, y); g.scale(m, m); g.translate(-(cx + ww / 2), -y); if (k < 0.98) g.filter = `blur(${((1 - k) * 10).toFixed(1)}px)`;
    txt(w, cx + ww / 2, y, sz, col, ex * clamp(k * 2.5)); g.restore(); } cx += ww + gap * sc; }); };

// ---------- edit style copied from the reference reel: word behind the head, 3D spiral, words on an arc, blur fly-in ----------
const BLUE = '#5aa9ff', BLUE_D = '#1f4f9e';
const ext3d = (s, x, y, size, k, maxW, a = 1) => { if (k <= 0) return; g.save(); g.translate(x, y); g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(s).width, f = Math.min(1, maxW / w), e = eOut(k), sc = lerp(1.12, 1, e) * f; g.scale(sc, sc); g.globalAlpha = a * clamp(k * 2.5); if (k < 1) g.filter = `blur(${((1 - e) * 4).toFixed(1)}px)`;
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 18; g.shadowOffsetY = 10; const D = 9; for (let i = D; i > 0; i--) { g.fillStyle = i > D * 0.5 ? '#1a3f80' : '#3d8cf0'; g.fillText(s, i * 0.2, i * 0.65); if (i === D) { g.shadowColor = 'transparent'; } }
  const q = g.createLinearGradient(0, -size * 0.5, 0, size * 0.5); q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#dbe8ff'); g.fillStyle = q; g.fillText(s, 0, 0); g.restore(); };
const label = (s, x, y, size, k, a = 1) => { if (k <= 0) return; const e = eOut(k); g.save(); g.translate(x, y); g.scale(lerp(1.3, 1, e), lerp(1.3, 1, e)); g.globalAlpha = a * clamp(k * 2.5); if (k < 1) g.filter = `blur(${((1 - e) * 6).toFixed(1)}px)`;
  g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 8; g.shadowOffsetY = 3; g.fillStyle = '#ffffff'; g.fillText(s, 0, 0); g.restore(); };
const BEHIND = { jb: ['BOOED', 0.45, -0.5, K.lin, 0.42, 'JAYLEN GOT'], lin: ['CUT', K.lin + 0.4, K.lin, K.rose, 0.6, 'LIN GOT'], rose: ['HURT', K.rose + 0.4, K.rose, 4.5, 0.56, 'ROSE GOT'] };
const helix = (t, cx, cy, R, word, size, k, front) => { const n = word.length, sw = Math.PI * 0.62, rot = (1 - eOut(k)) * -Math.PI * 1.1 + Math.sin(t * 0.9) * 0.08; g.save(); g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < n; i++) { const th = Math.PI / 2 + (i / (n - 1) - 0.5) * sw + rot, z = Math.sin(th); if ((z > 0) !== front) continue; const x = cx - Math.cos(th) * R, y = cy + z * R * 0.22, d = 0.7 + 0.3 * (z + 1) / 2, sq = Math.max(0.2, Math.abs(z));
    g.save(); g.translate(x, y); g.scale(d * sq, d); g.globalAlpha = clamp(k * 3) * (front ? 1 : 0.45); g.fillStyle = front ? '#ffffff' : BLUE; g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 5; g.shadowOffsetY = 2; g.fillText(word[i], 0, 0); g.restore(); } g.restore(); };
const fxTile = (t, tl, fr, x, y, w, h, put, z) => {
  const b = BEHIND[tl.c]; if (b && t >= b[2] && t < b[3] + 0.3) { const out = 1 - clamp((t - b[3]) / 0.3), cx = x + w / 2, cy = y + h * b[4];
    g.save(); g.globalAlpha = 0.78 * out * clamp((t - b[2]) / 0.25); g.fillStyle = '#060a16'; g.fillRect(x, y, w, h); g.restore();
    ext3d(b[0], cx, cy, 150, (t - b[1]) / 0.4, w * 0.86, out); g.save(); g.font = '150px "Anton"'; const fh = 150 * Math.min(1, (w * 0.86) / g.measureText(b[0]).width); g.restore();
    put(); label(b[5], cx, cy - fh * 0.5 - 30, 34, (t - b[2] - 0.05) / 0.35, out); return; }
  if (tl.c === 'kd' && t > 10.7 && t < 14.43) { const cx = x + w * 0.63, cy = y + h * 0.5, k = clamp((t - 10.75) / 0.9) * (1 - clamp((t - 14.2) / 0.23)), word = 'ONE OF OUR VIDEOS GOT';
    helix(t, cx, cy, w * 0.3, word, 25, k, false); put(); helix(t, cx, cy, w * 0.3, word, 25, k, true); return; }
  put(); };
const arcText = (t, s, cx, cy, R, size, col, tin, tout, span = 0.9) => { if (t < tin || t > tout) return; const ex = 1 - clamp((t - tout + 0.2) / 0.2); g.save(); g.font = `${size}px "Anton"`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ws = [...s].map((c) => g.measureText(c).width), tot = ws.reduce((p, q) => p + q, 0), ang = tot / R; let a0 = -Math.PI / 2 - ang / 2, acc = 0;
  [...s].forEach((c, i) => { const a = a0 + (acc + ws[i] / 2) / R; acc += ws[i]; const k = eOut((t - tin - i * 0.025) / 0.35); if (k <= 0) return; const r = R + (1 - k) * 120;
    g.save(); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.rotate(a + Math.PI / 2); g.globalAlpha = ex * clamp(k * 2); if (k < 1) g.filter = `blur(${((1 - k) * 8).toFixed(1)}px)`;
    g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowOffsetY = size * 0.06; g.shadowBlur = size * 0.12; g.fillStyle = col; g.fillText(c, 0, 0); g.restore(); }); g.restore(); };
const stamp = (t, s, x, y, size, tin, tout, col = C.red, rot = -0.06) => { if (t < tin || t > tout) return; const u = t - tin, k = u < 0.16 ? lerp(1.9, 1, eOut(u / 0.16)) : 1, a = clamp(u / 0.08) * (1 - clamp((t - tout + 0.12) / 0.12));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px "Anton"`; const w = g.measureText(s).width + 50; g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.restore();
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.translate(-x, -y); txt(s, x, y, size, col, a); g.restore(); };
const plane = (x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#ffffff'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 20; g.beginPath(); g.moveTo(-60, 0); g.lineTo(70, -50); g.lineTo(20, 60); g.lineTo(5, 15); g.closePath(); g.fill(); g.fillStyle = '#c9d1e0'; g.beginPath(); g.moveTo(5, 15); g.lineTo(70, -50); g.lineTo(-10, 10); g.closePath(); g.fill(); g.restore(); };
const hand = (x, y, k) => { g.save(); g.translate(x, y); g.rotate(-0.35); g.fillStyle = C.skin; g.strokeStyle = '#7a5236'; g.lineWidth = 5; rr(-30, -10, 60, 260, 30); g.fill(); g.stroke(); rr(-62, 120, 124, 200, 50); g.fill(); g.stroke(); g.restore(); };

const overlay = (t, c) => {
  // top and bottom scrims keep type readable over anything
  const heavy = t < 7.7 || (t > 11.3 && t < 14.43) || (t > 18.2 && t < 20.5) ? 1 : 0; let q = g.createLinearGradient(0, 0, 0, 560); q.addColorStop(0, 'rgba(6,9,18,0.9)'); q.addColorStop(heavy ? 0.62 : 0.3, `rgba(6,9,18,${heavy ? 0.9 : 0.6})`); q.addColorStop(1, 'rgba(6,9,18,0)'); g.fillStyle = q; g.fillRect(0, 0, W, 560);
  const bot = t < 4.6 || (t > 11 && t < 14.43) ? 1 : 0; if (bot) { q = g.createLinearGradient(0, 980, 0, 1560); q.addColorStop(0, 'rgba(6,9,18,0)'); q.addColorStop(0.5, 'rgba(6,9,18,0.7)'); q.addColorStop(1, 'rgba(6,9,18,0.8)'); g.fillStyle = q; g.fillRect(0, 980, W, 580); }
  if (t >= K.but && t < K.night) { q = g.createLinearGradient(0, 0, 0, 660); q.addColorStop(0, 'rgba(13,19,34,1)'); q.addColorStop(0.75, 'rgba(13,19,34,0.95)'); q.addColorStop(1, 'rgba(13,19,34,0)'); g.fillStyle = q; g.fillRect(0, 0, W, 660);
    q = g.createLinearGradient(0, 1120, 0, 1320); q.addColorStop(0, 'rgba(13,19,34,0)'); q.addColorStop(1, 'rgba(13,19,34,1)'); g.fillStyle = q; g.fillRect(0, 1120, W, 800); }
  // 1 · hook: what the page is + three doubts
  arcText(t, 'COMEBACK STORIES', 540, 900, 700, 92, C.ink, -1, 4.4);
  const P = t < K.lin ? ['JAYLEN', 'BOOED.', 0] : t < K.rose ? ['LIN', 'CUT.', K.lin] : ['ROSE', 'HURT.', K.rose];
  
  // 2 · nobody believed
  say(t, 'EVERY STORY HERE', 540, 200, 96, C.ink, K.every - 0.05, 7.55); say(t, 'NOBODY BELIEVED IN THEM', 540, 330, 96, C.red, K.nobody - 0.05, 7.55);
  // 3 · this page
  say(t, 'HONESTLY?', 540, 200, 104, C.ink, K.and, 10.4); say(t, 'THIS PAGE IS THE SAME', 540, 330, 92, C.ink, K.same - 0.1, 10.4);
  // 4 · one video, 125,383 views (count lands on "views")
  say(t, 'ONE OF OUR VIDEOS GOT', 540, 210, 100, C.ink, K.one, 11.0);
  if (t > 11.1 && t < 14.43) { const n = Math.round(125383 * eOut((t - 11.1) / (K.views - 11.1))); const land = 1 + 0.18 * spring(t - K.views, 2.2, 0.4) * (t >= K.views ? 1 : 0);
    g.save(); g.translate(540, 1250); g.scale(land, land); g.translate(-540, -1250); txt(n.toLocaleString('en-US'), 540, 1250, 170, C.gold); g.restore(); if (t >= K.views) say(t, 'VIEWS', 540, 1400, 92, C.ink, K.views, 14.43); }
  // 5 · but only 125 (hard cut, camera still: the breath)
  say(t, 'BUT ONLY 125 PEOPLE', 540, 200, 100, C.ink, K.but, 17.5); say(t, 'FOLLOW US', 540, 330, 110, C.ink, K.followUs - 0.05, 17.5);
  // 6 · every night
  say(t, 'EVERY NIGHT', 540, 200, 104, C.ink, K.night - 0.05, 20.3); say(t, 'A NEW COMEBACK STORY', 540, 330, 92, C.ink, K.comeback - 0.05, 20.3);
  // 7 · goal bar: the 125 flies out of the header and becomes the start of the bar
  const dimA = clamp((t - 20.85) / 0.3) * (1 - clamp((t - 23.0) / 0.3)); if (dimA > 0) { g.fillStyle = `rgba(6,9,18,${0.82 * dimA})`; g.fillRect(0, 0, W, H); }
  say(t, 'OUR GOAL', 540, 200, 110, C.ink, K.goal - 0.05, 23.0); say(t, '1,000 FOLLOWERS', 540, 335, 110, C.gold, K.thousand - 0.05, 23.0);
  if (dimA > 0) { const bx = 110, by = 1120, bw = 860, bh = 70, f = 0.125 * eOut((t - 21.35) / 0.6); g.globalAlpha = dimA; g.fillStyle = 'rgba(255,255,255,0.14)'; rr(bx, by, bw, bh, 35); g.fill();
    g.fillStyle = C.gold; if (t > 21.35) { rr(bx, by, Math.max(bw * f, bh), bh, 35); g.fill(); }
    g.setLineDash([16, 14]); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx + bw * 0.14, by + bh / 2); g.lineTo(bx + bw - 20, by + bh / 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    if (t >= K.thousand) say(t, '1,000', bx + bw - 60, by + bh + 80, 84, C.gold, K.thousand, 23.0);
    const [sx, sy] = w2s(c, 690, 268), k = eIO((t - 20.95) / 0.5); txt('125', lerp(sx, bx + 60, k), lerp(sy, by - 70, k), lerp(62 * c.z, 84, k), C.gold, dimA); }
  // 8 · ever been doubted → tap FOLLOW → send to a friend
  say(t, 'EVER BEEN DOUBTED?', 540, 200, 104, C.ink, K.ifT, K.follow - 0.02); say(t, 'FOLLOW', 540, 335, 120, C.ink, K.follow - 0.02, K.send - 0.05);
  say(t, 'SEND THIS', 540, 200, 104, C.ink, K.send - 0.05, 99); say(t, 'TO A FRIEND', 540, 335, 120, C.ink, K.friend - 0.3, 99);
  const [bxs, bys] = w2s(c, 540, 628);
  if (t > 24.2 && t < K.follow + 0.55) { const inK = eOut((t - 24.2) / 0.45), ant = Math.exp(-Math.pow((t - (K.follow - 0.17)) / 0.09, 2)) * 45, tap = t < K.follow ? 0 : 0, out = clamp((t - K.follow - 0.25) / 0.3);
    hand(lerp(1150, bxs + 120, inK) + ant * 0.5 + out * 400, lerp(1900, bys + 20, inK) + ant + tap + out * 500, 1); }
  if (t > K.send) { g.fillStyle = `rgba(6,9,18,${0.86 * eOut((t - K.send) / 0.4)})`; g.fillRect(0, 560, W, H); }
  if (t > K.send) { const v = t - K.send, FX = [330, 540, 750], FC = ['#e76f51', '#2a9d8f', '#8d6cff'], arrive = 0.95;
    FX.forEach((fx, i) => { const k = eOut((v - 0.05 - i * 0.07) / 0.35); if (k <= 0) return; g.save(); g.translate(fx, 1300 + (1 - k) * 30); g.globalAlpha = k; g.beginPath(); g.arc(0, 0, 72, 0, 7); g.fillStyle = FC[i]; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.92)'; g.beginPath(); g.arc(0, -14, 26, 0, 7); g.fill(); g.beginPath(); g.arc(0, 62, 46, Math.PI, 0); g.fill(); g.restore();
      if (i === 1 && v > arrive) { g.strokeStyle = C.gold; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 82, 0, 7); g.stroke(); } g.restore(); });
    if (v < arrive) { const p = (k) => [lerp(bxs, 540, k), lerp(bys + 40, 1250, k) - Math.sin(k * Math.PI) * 300], k = eIO(v / arrive), [x1, y1] = p(k), [x2, y2] = p(clamp(k + 0.03)); plane(x1, y1, 1.1, Math.atan2(y2 - y1, x2 - x1 + 0.001) + 0.35); }
    else say(t, 'SENT ✓', 540, 1440, 64, C.ink, K.send + arrive, 99); } };

window.renderFrame = (f) => { const t = f / 30; const c = cam(t), cp = cam(Math.max(t - 1 / 60, 0));
  g = GO; g.setTransform(SC, 0, 0, SC, 0, 0); g.save(); g.translate(W / 2, H / 2); g.scale(c.z, c.z); g.translate(-c.x, -c.y); drawWorld(t); g.restore();
  // motion blur on fast camera moves only (speed in screen px per 1/60 s)
  const sp = Math.hypot((c.x - cp.x) * c.z, (c.y - cp.y) * c.z) + Math.abs(Math.log(c.z / cp.z)) * 900; const bl = clamp((sp - 12) / 4, 0, 14);
  g = G0; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); if (bl > 0.5) g.filter = `blur(${(bl * SC).toFixed(1)}px)`; g.drawImage(off, 0, 0); g.restore();
  g.setTransform(SC, 0, 0, SC, 0, 0); overlay(t, c);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.06; const gr = GRAIN[f % 4], ox = (f * 97) % 256, oy = (f * 61) % 256; g.translate(-ox, -oy); for (let y = 0; y < H + 256; y += 256) for (let x = 0; x < W + 256; x += 256) g.drawImage(gr, x, y); g.restore(); return true; };
// SFX cues on the same clock: about half the moves silent, silence before the tap, the tap is the loudest non-voice hit
window.sfx = () => [['hit', 0.55], ['whoosh', K.lin - 0.14], ['hit', K.lin + 0.45], ['hit', K.rose + 0.45], ['whoosh', K.here + 0.05], ['ding', K.views], ['boom', K.but],
  ['pop', DROP + 0.4], ['ding', K.thousand], ['click', K.follow], ['tap', K.follow], ['whoosh', K.send + 0.05], ['ding', K.send + 0.95]];
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./clips.json').then((r) => r.json())]).then(async ([_f, cl]) => {
  CL = cl; const jobs = [imgL('./profile_800.png').then((m) => (IM.prof = m))];
  for (const [n, c] of Object.entries(cl)) for (let k = 1; k <= c; k++) { const key = n + '_' + String(k).padStart(3, '0'); jobs.push(imgL('./clips/' + key + '.jpg').then((m) => (IM[key] = m))); }
  for (const n of ['jb', 'lin', 'rose', 'kd']) for (let k = 1; k <= cl[n]; k++) { const key = n + '_' + String(k).padStart(3, '0'); jobs.push(imgL('./cut/' + key + '.png').then((m) => (IM['cut_' + key] = m))); }
  jobs.push(fetch('./anchors.json').then((r) => r.json()).then((a) => (window.ANCH = a)));
  jobs.push(imgL('./clips/s_kaw.jpg').then((m) => (IM.s_kaw = m))); await Promise.all(jobs); window.ready = true; });
