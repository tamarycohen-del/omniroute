// ---------- What if Shaq was on the Jupiter 2011 mission? shots (timings from lines.json / words.json) ----------
let LINES = [], SH = [], CLIPS = [];
const GY = 1500;
const RED = '#ff3b4a', GOLDL = '#fdb927', VIO = '#9b6bff', WINE = '#6f263d', WINE_L = '#ff5d7e', PURP = '#a64dff';
const ss = (i) => (i === 0 ? 0 : LINES[i].s);
const wt = (i, re, nth = 0, dflt = 0) => { const a = LINES[i].s - 0.05, b = LINES[i + 1] ? LINES[i + 1].s : 1e9; const ri = new RegExp(re.source, 'i'); const m = WORDS.filter((w) => w.s >= a && w.s < b && ri.test(w.w)); const x = m[nth < 0 ? m.length + nth : nth]; return x ? x.s - ss(i) : dflt; };
const bigNum = (s, x, y, size, col, u, o = {}) => { if (u <= 0) return; const k = back(u / 0.3); g.save(); g.translate(x, y); g.scale(lerp(1.8, 1, clamp(k)), lerp(1.8, 1, clamp(k))); g.globalAlpha = clamp(u / 0.1); txt(s, 0, 0, size, col, { glow: col, ...o }); g.restore(); };
const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };
const flash = (u, t0, a = 0.4, len = 0.1) => { if (u > t0 && u < t0 + len) { g.fillStyle = `rgba(255,255,255,${a * (1 - (u - t0) / len)})`; g.fillRect(0, 0, W, H); } };
const dark = () => { g.fillStyle = '#04030c'; g.fillRect(0, 0, W, H); };
const sparks = (x, y, t, n = 18, col = '255,214,90') => { if (t < 0 || t > 1) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = hash(i * 5 + 1) * 6.283, r = (60 + hash(i + 9) * 340) * ease(t); g.fillStyle = `rgba(${col},${1 - t})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + 120 * t * t, 7 * (1 - t) + 2, 0, 7); g.fill(); } g.restore(); };
const trophy = (x, y, s, a = 1, grey = 0) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s * 0.95, s * 0.95);
  const c0 = grey ? '#b4b4c0' : '#fff0a8', c1 = grey ? '#7b7b88' : '#e0aa28', c2 = grey ? '#4a4a58' : '#a8650c', ol = grey ? '#33333f' : '#6b4308', sil = grey ? '#d4d4de' : '#f4ecd0';
  g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = ol;
  let q = g.createLinearGradient(-80, 0, 80, 0); q.addColorStop(0, c2); q.addColorStop(0.4, c0); q.addColorStop(1, c1); g.fillStyle = q;
  g.beginPath(); g.ellipse(0, 66, 84, 17, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, 52, 64, 13, 0, 0, 7); g.fill(); g.stroke();
  q = g.createLinearGradient(-34, 0, 40, 0); q.addColorStop(0, c1); q.addColorStop(0.45, c0); q.addColorStop(1, c2); g.fillStyle = q;
  g.beginPath(); g.moveTo(-34, -34); g.lineTo(40, -40); g.lineTo(30, 50); g.lineTo(-28, 50); g.closePath(); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.moveTo(-34, -34); g.lineTo(40, -40); g.lineTo(30, 50); g.lineTo(-28, 50); g.closePath(); g.clip(); g.strokeStyle = sil; g.lineWidth = 3;
  for (let i = -3; i < 6; i++) { g.beginPath(); g.moveTo(-40 + i * 20, -44); g.lineTo(-10 + i * 20, 60); g.moveTo(-40 + i * 20 + 60, -44); g.lineTo(-10 + i * 20 - 30, 60); g.stroke(); } g.restore();
  g.fillStyle = c1; g.beginPath(); g.ellipse(3, -37, 37, 6, -0.05, 0, 7); g.fill(); g.stroke(); g.fillRect(-6, -58, 18, 22);
  q = g.createRadialGradient(-12, -124, 6, 4, -98, 60); q.addColorStop(0, '#fffbe0'); q.addColorStop(0.35, c0); q.addColorStop(1, c2); g.fillStyle = q; g.strokeStyle = ol; g.lineWidth = 5; g.beginPath(); g.arc(4, -98, 56, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = sil; g.lineWidth = 4; g.beginPath(); g.moveTo(-50, -92); g.quadraticCurveTo(4, -76, 58, -102); g.moveTo(4, -154); g.quadraticCurveTo(-14, -98, 6, -42); g.moveTo(-34, -138); g.quadraticCurveTo(-4, -112, -34, -62); g.moveTo(40, -144); g.quadraticCurveTo(18, -108, 46, -60); g.stroke(); g.restore(); };
const POSE = { fade: { ...P.shoot, lean: -0.3, hip: [0.3, 0.0], kn: [-0.2, -0.35] }, guard: { lean: 0.05, sh: [-1.7, 1.7], el: [-1.0, 1.0], hip: [-0.3, 0.3], kn: [-0.5, -0.5], head: 0 }, slide: { lean: 0.1, sh: [-1.9, 1.9], el: [-0.8, 0.8], hip: [-0.45, 0.5], kn: [-0.6, -0.4], head: 0 },
  plant: { lean: 0.04, sh: [-0.7, 0.5], el: [-0.6, 0.4], hip: [0.4, -0.2], kn: [-0.4, -0.5], head: 0 }, buckle: { lean: 0.28, sh: [-0.5, 0.9], el: [-0.5, 0.4], hip: [0.2, -0.1], kn: [-0.2, -1.35], head: 0.15 } };

const POSE_RAISE = { lean: 0.0, sh: [-0.2, 3.0], el: [0.1, 0.0], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: -0.12 };
const POSE_WIND = { lean: -0.02, sh: [-0.2, 3.55], el: [0.1, 0.1], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: -0.1 };
const POSE_FWD = { lean: 0.0, sh: [-0.2, 2.3], el: [0.1, 0.3], hip: [-0.1, 0.1], kn: [0, 0], head: -0.05 };
const POSE_GIVE = { lean: 0.08, sh: [0.4, 1.45], el: [-0.6, -0.25], hip: [1.5, 1.4], kn: [-1.5, -1.5], head: 0.05 };
const POSE_SIT = { lean: 0.05, sh: [0.4, 0.6], el: [-0.6, -0.9], hip: [1.5, 1.4], kn: [-1.5, -1.5], head: 0.12 };
const POSE_LEAP = { lean: -0.1, sh: [-0.5, 2.75], el: [-0.3, 0.15], hip: [0.7, -0.3], kn: [-1.3, -0.6], head: -0.2 };
const POSE_RUN_A = { lean: 0.25, sh: [0.9, -0.9], el: [-1.3, -1.3], hip: [0.9, -0.6], kn: [-1.4, -0.3], head: 0.1 };
const POSE_RUN_B = { lean: 0.25, sh: [-0.9, 0.9], el: [-1.3, -1.3], hip: [-0.6, 0.9], kn: [-0.3, -1.4], head: 0.1 };
const POSE_CROSS = { lean: -0.04, sh: [0.9, 0.9], el: [-2.2, -2.2], hip: [-0.12, 0.12], kn: [0, 0], head: -0.05 };
const POSE_TROPHY = { lean: -0.05, sh: [-2.2, 2.9], el: [-1.4, 0.1], hip: [-0.15, 0.15], kn: [-0.05, -0.05], head: -0.15 };
const walk = (u, sp = 6) => mixP(POSE_RUN_A, POSE_RUN_B, 0.5 + 0.5 * Math.sin(u * sp));
const shotFlash = (u, len = 0.12, a = 0.5) => { if (u >= 0 && u < len) { g.fillStyle = `rgba(255,255,255,${a * (1 - u / len)})`; g.fillRect(0, 0, W, H); } };
const bubble = (s, x, y, size, u, col = '#111111') => { if (u <= 0) return; const k = back(u / 0.25); g.save(); g.translate(x, y); g.scale(clamp(k), clamp(k)); g.font = font(size); const w = Math.min(900, g.measureText(s).width + 70), h = size * 1.7;
  g.fillStyle = '#ffffff'; rrect(-w / 2, -h / 2, w, h, 30); g.fill(); g.beginPath(); g.moveTo(-20, h / 2 - 2); g.lineTo(30, h / 2 - 2); g.lineTo(-10, h / 2 + 40); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = '#111'; rrect(-w / 2, -h / 2, w, h, 30); g.stroke();
  g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4, w - 50); g.restore(); };
const confetti = (u, n = 90) => { for (let i = 0; i < n; i++) { const x = hash(i * 3.3) * 1080, y = ((hash(i * 7.1) * 2000 + u * (240 + hash(i) * 260)) % 2100) - 120; g.save(); g.translate(x + Math.sin(u * 3 + i) * 30, y); g.rotate(u * 4 + i); g.fillStyle = [WINE, GOLDL, '#ffffff', '#041e42'][i % 4]; g.fillRect(-9, -5, 18, 10); g.restore(); } };
let TRX = 660, TRY = 520;

const SHK_K = 1;
const ch = (key, x, pose, o = {}) => player(x, o.y || GY, 0.8 * (o.h || 72) / 83 * (o.k || 0.86), pose, { look: LOOK[key], ...o });
const shaq = (x, pose, o = {}) => ch('shaq', x, pose, { h: 85, ...o });
const jupiter = (x, y, r) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); const q = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); q.addColorStop(0, '#f1d3a4'); q.addColorStop(1, '#8a4a22'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  const bands = ['#c97a3d', '#f0d8b0', '#a85a2a', '#e7bd86', '#b9683a', '#f3dcb8', '#9a4f26']; for (let i = 0; i < bands.length; i++) { g.fillStyle = bands[i]; g.globalAlpha = 0.65; g.beginPath(); g.ellipse(x + Math.sin(T * 0.3 + i) * 4, y - r + (i + 0.5) * (2 * r / bands.length), r * 1.05, r * 0.09, 0, 0, 7); g.fill(); }
  g.globalAlpha = 0.9; g.fillStyle = '#b8431f'; g.beginPath(); g.ellipse(x + r * 0.28, y + r * 0.3, r * 0.2, r * 0.11, 0, 0, 7); g.fill(); g.restore(); glow(x, y, r * 1.5, '255,170,90', 0.18); };
const shipBG = (u, o = {}) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0a1020'); q.addColorStop(0.6, '#16213a'); q.addColorStop(1, '#0a0f1a'); g.fillStyle = q; g.fillRect(-1500, -1000, 4200, 4000);
  g.strokeStyle = 'rgba(120,150,200,0.12)'; g.lineWidth = 4; for (let i = -6; i < 14; i++) { g.beginPath(); g.moveTo(i * 130, -200); g.lineTo(i * 130, 1500); g.stroke(); } for (let j = 0; j < 8; j++) { g.beginPath(); g.moveTo(-600, 200 + j * 190); g.lineTo(1700, 200 + j * 190); g.stroke(); }
  // window with Jupiter
  g.save(); g.fillStyle = '#05070f'; rrect(200, 330, 680, 520, 40); g.fill(); g.clip(); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.6 * hash(i)})`; g.fillRect(200 + hash(i * 3) * 680, 330 + hash(i * 7) * 520, 2.5, 2.5); } jupiter(560, 640, 250 * (o.jz || 1)); g.restore();
  g.strokeStyle = '#3b4968'; g.lineWidth = 16; rrect(200, 330, 680, 520, 40); g.stroke(); g.strokeStyle = '#5a6a8c'; g.lineWidth = 4; rrect(212, 342, 656, 496, 32); g.stroke();
  // ceiling vents
  g.fillStyle = '#0a0d16'; for (const vx of [90, 540, 990]) { rrect(vx - 90, 160, 180, 70, 10); g.fill(); g.strokeStyle = '#2b3550'; g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(vx - 80, 175 + k * 11); g.lineTo(vx + 80, 175 + k * 11); g.stroke(); } }
  // floor
  const f = g.createLinearGradient(0, GY - 50, 0, 2000); f.addColorStop(0, '#2a3552'); f.addColorStop(1, '#0c1220'); g.fillStyle = f; g.fillRect(-1500, GY - 50, 4200, 700); g.strokeStyle = 'rgba(160,190,255,0.2)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-1500, GY - 50); g.lineTo(2700, GY - 50); g.stroke(); for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 150, GY - 50); g.lineTo(540 + (i * 150 - 540) * 2.2, 2000); g.stroke(); }
  // blinking console lights
  for (let i = 0; i < 14; i++) { const on = Math.sin(T * (2 + hash(i) * 4) + i) > 0; g.fillStyle = on ? ['#ff4a4a', '#4aff8a', '#ffd84a'][i % 3] : '#222b40'; g.beginPath(); g.arc(90 + i * 70, 1170, 9, 0, 7); g.fill(); }
  g.fillStyle = '#1b2438'; g.fillRect(-1500, 1190, 4200, 40); if (o.alarm) { g.fillStyle = `rgba(255,20,50,${0.10 + 0.14 * (0.5 + 0.5 * Math.sin(T * 11))})`; g.fillRect(-1500, -1000, 4200, 4000); } };
const keyC = (x, y, s, o = {}) => { if (window.KEIS) { g.save(); g.translate(x, y + 18 * s); g.scale(s * (o.flip ? -1 : 1), s); const hop = Math.abs(Math.sin(T * 9 + (o.ph || 0))) * 22; g.translate(0, -hop); g.rotate((o.rot || 0) + Math.sin(T * 7 + (o.ph || 0)) * 0.12); const KH = 400, KW = KH * window.KEIS.width / window.KEIS.height; g.shadowColor = 'rgba(255,200,80,0.35)'; g.shadowBlur = 18; g.drawImage(window.KEIS, -KW / 2, -KH, KW, KH); g.restore(); return; } g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); if (o.rot) g.rotate(o.rot); const w = Math.sin(T * 9 + (o.ph || 0)) * 5; g.fillStyle = '#12091f'; g.strokeStyle = '#7b4bd6'; g.lineWidth = 6; g.lineJoin = 'round';
  g.beginPath(); g.ellipse(0, -52, 62, 54 + w, 0, 0, 7); g.fill(); g.stroke(); for (const lx of [-38, -14, 14, 38]) { g.beginPath(); g.moveTo(lx, -8); g.lineTo(lx + (lx < 0 ? -10 : 10), 18 - w); g.lineTo(lx + 8, 18 - w); g.stroke(); }
  g.fillStyle = '#ffe9a8'; for (const ex of [-22, 22]) { g.beginPath(); g.ellipse(ex, -62, 13, 17, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(ex + (o.look || 0), -60, 6, 0, 7); g.fill(); g.fillStyle = '#ffe9a8'; }
  g.strokeStyle = '#7b4bd6'; g.lineWidth = 5; g.beginPath(); g.moveTo(-30, -108); g.quadraticCurveTo(-38, -140, -54, -138); g.moveTo(30, -108); g.quadraticCurveTo(38, -140, 54, -138); g.stroke();
  if (o.hat !== false) { g.save(); g.translate(0, -118); g.fillStyle = '#d9a521'; g.strokeStyle = '#7a5410'; g.lineWidth = 4; g.beginPath(); g.arc(0, -16, 14, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#0a0612'; g.beginPath(); g.arc(0, -16, 5, 0, 7); g.fill(); g.fillStyle = '#d9a521'; g.fillRect(-4, -4, 8, 34); g.fillRect(4, 14, 12, 6); g.fillRect(4, 24, 9, 6); g.strokeRect(-4, -4, 8, 34); g.restore(); }
  g.restore(); };
const hud = (u, label) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.5)'; rrect(60, 70, 520, 70, 14); g.fill(); g.fillStyle = Math.sin(T * 5) > 0 ? '#ff2a3a' : '#5a0a12'; g.beginPath(); g.arc(100, 105, 14, 0, 7); g.fill(); g.font = font(34, 800); g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.fillText(label, 130, 118); g.restore(); };
const POSE_PANIC_A = { lean: 0.1, sh: [-2.6, 2.4], el: [-0.5, 0.4], hip: [-0.2, 0.2], kn: [-0.2, -0.1], head: -0.1 };
const POSE_PANIC_B = { lean: -0.05, sh: [-2.2, 2.8], el: [0.4, -0.5], hip: [-0.1, 0.3], kn: [-0.1, -0.3], head: 0.1 };
const POSE_EAT = { lean: 0.05, sh: [0.4, 2.4], el: [-0.6, -2.2], hip: [1.5, 1.4], kn: [-1.5, -1.5], head: 0.05 };
const POSE_SWAT = { lean: -0.08, sh: [-0.4, 2.9], el: [0.1, -0.2], hip: [0.3, -0.2], kn: [-0.4, -0.3], head: -0.15 };
const POSE_GRAB = { lean: 0.15, sh: [1.2, 1.25], el: [-0.5, -0.6], hip: [0.5, -0.3], kn: [-0.6, -0.5], head: 0.05 };
const POSE_DUNK = { lean: -0.1, sh: [-1.2, 2.9], el: [-0.4, 0.1], hip: [0.9, -0.4], kn: [-1.3, -0.5], head: -0.2 };
const POSE_THUMB = { lean: 0, sh: [-0.3, 2.0], el: [0.1, -0.9], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: 0 };
const sandwich = (x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#e6b86a'; g.strokeStyle = '#7a4b12'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -14, 40, 16, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#5bbf4f'; g.fillRect(-36, -4, 72, 8); g.fillStyle = '#d85a4a'; g.fillRect(-32, 4, 64, 8); g.fillStyle = '#e6b86a'; g.beginPath(); g.ellipse(0, 20, 40, 16, 0, 0, 7); g.fill(); g.stroke(); g.restore(); };
const ORDER = ['speed', 'caseoh', 'joe', 'kreek', 'jynxzi', 'algo'];
const CAST = { speed: { h: 66, nm: 'SPEED' }, caseoh: { h: 68, nm: 'CASEOH' }, kreek: { h: 69, nm: 'KREEK' }, joe: { h: 68, nm: 'JOE' }, algo: { h: 62, nm: 'O ALGO' }, jynxzi: { h: 70, nm: 'JYNXZI' }, shaq: { h: 85, nm: 'SHAQ' } };
const P6 = (key, x, pose, o = {}) => ch(key, x, pose, { h: CAST[key].h, ...o });
const grain = (a = 1, sepia = true) => { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; g.fillStyle = sepia ? 'rgba(214,190,150,1)' : 'rgba(190,200,215,1)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  const f = Math.floor(T * 24); for (let k = 0; k < 2600; k++) { g.fillStyle = hash(k * 1.7 + f * 9.1) > 0.5 ? `rgba(255,255,255,${0.10 * a})` : `rgba(0,0,0,${0.16 * a})`; g.fillRect(hash(k * 3.1 + f) * W, hash(k * 5.3 + f * 2) * H, 3, 3); }
  for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(255,255,255,${0.10 * a})`; g.fillRect(hash(k + f * 0.7) * W, 0, 2, H); } const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore(); };
const flagBG = () => { g.fillStyle = '#16264d'; g.fillRect(-100, 150, 1300, 1500); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#f3f3f3' : '#b5202f'; g.fillRect(-100, 260 + i * 90, 1300, 90); } g.fillStyle = '#16264d'; g.fillRect(-100, 260, 560, 450); g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) g.fillRect(-60 + (i % 8) * 64, 290 + Math.floor(i / 8) * 80, 12, 12); };
const bbBar = (u, label, col = '#ff2a3a') => { g.save(); g.fillStyle = 'rgba(0,0,0,0.65)'; g.fillRect(0, 0, W, 190); g.fillStyle = Math.sin(T * 6) > 0 ? col : '#4a0a10'; g.beginPath(); g.arc(70, 70, 16, 0, 7); g.fill(); g.font = font(38, 800); g.textAlign = 'left'; g.fillStyle = '#e8f1ff'; g.fillText(label, 105, 83); for (let i = 0; i < 42; i++) { const hh = 8 + 46 * Math.abs(Math.sin(T * 14 + i * 1.7) * hash(i * 3 + Math.floor(T * 12))); g.fillStyle = 'rgba(120,255,170,0.85)'; g.fillRect(40 + i * 24, 150 - hh / 2, 14, hh); } g.restore(); };
const idCard = (x, y, w, h, key, stamp, o = {}) => { g.save(); g.translate(x, y); g.fillStyle = '#d7dbe4'; rrect(-w / 2, -h / 2, w, h, 14); g.fill(); g.fillStyle = '#2a3042'; g.fillRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 60);
  const L0 = LOOK[key]; const SP = window[L0.spriteKey || '']; if (SP) { g.save(); g.filter = 'grayscale(0.85) contrast(1.05)'; const sw = w * 0.46, sh = sw * SP.height / SP.width; g.drawImage(SP, -sw / 2, -h * 0.47, sw, sh); g.restore(); } else { g.fillStyle = L0.skin; g.beginPath(); g.ellipse(0, -h * 0.1, w * 0.2, w * 0.25, 0, 0, 7); g.fill(); } g.fillStyle = '#f2f4f8'; g.beginPath(); g.ellipse(0, h * 0.28, w * 0.36, h * 0.2, 0, Math.PI, 0); g.lineTo(w * 0.36, h * 0.36); g.lineTo(-w * 0.36, h * 0.36); g.closePath(); g.fill(); g.fillStyle = '#ff7a1a'; g.fillRect(-w * 0.04, h * 0.14, w * 0.08, h * 0.2);
  g.fillStyle = '#111'; g.font = font(Math.round(w * 0.14), 800); g.textAlign = 'center'; g.fillText(CAST[key].nm, 0, h / 2 - 14); g.restore();
  if (stamp > 0) { const k = back(clamp(stamp / 0.2)); g.save(); g.translate(x, y + 10); g.rotate(-0.22); g.scale(lerp(2.2, 1, clamp(k)), lerp(2.2, 1, clamp(k))); g.globalAlpha = clamp(stamp / 0.1); g.strokeStyle = o.col || '#e3202e'; g.lineWidth = 8; g.fillStyle = 'rgba(255,255,255,0.12)'; rrect(-w * 0.46, -34, w * 0.92, 68, 8); g.fill(); g.stroke(); g.fillStyle = o.col || '#e3202e'; g.font = font(Math.round(w * 0.17), 900); g.textAlign = 'center'; g.fillText(o.label || 'DECEASED', 0, 18); g.restore(); } };
const tag = (x, y, name, col = '#ffffff') => { g.save(); g.font = font(30, 900); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = '#000'; g.strokeText(name, x, y); g.fillStyle = col; g.fillText(name, x, y); g.restore(); };
const buildShots = () => {
  const S = [];
  const XS7 = [90, 232, 374, 516, 658, 800, 950]; const K7 = ['speed', 'caseoh', 'joe', 'kreek', 'jynxzi', 'algo', 'shaq'];
  const all = (fn) => K7.forEach((k, i) => fn(k, i));
  // 0: grainy 2011 crew photo -> Shaq among them
  S.push((u, d) => { const tS = wt(0, /^shaquille/, 0, 4.3); g.save(); cam(lerp(1.0, 1.07, u / d), 540, 1000); g.fillStyle = '#0b0b0e'; g.fillRect(-200, -200, 1500, 2400); g.save(); g.beginPath(); g.rect(50, 230, 980, 1330); g.clip(); flagBG(); g.fillStyle = 'rgba(30,30,40,1)'; g.fillRect(-100, GY - 10, 1300, 300);
    if (u > tS) { const k = ease(clamp((u - tS) / 0.15)); g.globalAlpha = k; shaq(540, P.stand, { y: GY - 75, k: 1.18, smile: true, noShadow: true }); g.globalAlpha = 1; } const xs = [135, 265, 395, 685, 815, 945]; ORDER.forEach((k, i) => P6(k, xs[i], P.stand, { y: GY + 5, k: 1.1, noShadow: true })); g.restore(); g.strokeStyle = '#e8e2d2'; g.lineWidth = 30; g.strokeRect(50, 230, 980, 1330); g.restore(); grain(1);
    g.save(); g.font = font(34, 700); g.textAlign = 'center'; g.fillStyle = '#e8e2d2'; g.fillText('NASA · ODYSSEY 9 · CREW PHOTO · 2011', 540, 200); g.restore(); shotFlash(u - tS, 0.14, 0.8); if (u > tS) bigNum('SHAQ?!', 540, 360, 150, GOLDL, u - tS, { maxW: 900, glow: GOLDL }); });
  // 1: the crew aboard the ship
  S.push((u, d) => { const tSh = wt(1, /^shaq/, 0, 5.4); g.save(); cam(lerp(1.0, 1.04, u / d), 540, 1080); shipBG(u, { jz: 1.0 });
    P6('speed', XS7[0], mixP(POSE_PANIC_A, POSE_PANIC_B, 0.5 + 0.5 * Math.sin(T * 12)), {}); P6('caseoh', XS7[1] + Math.sin(T * 25) * 4, P.shrug, { sad: true }); P6('joe', XS7[2], P.shrug, { sad: true }); P6('kreek', XS7[3], mixP(P.stand, POSE_FWD, 0.5 + 0.5 * Math.sin(T * 4)), {}); P6('jynxzi', XS7[4], P.stand, { smile: u > 2 }); P6('algo', XS7[5], mixP(P.stand, POSE_CROSS, 0.5 + 0.5 * Math.sin(T * 3)), {}); shaq(XS7[6], POSE_CROSS, { flip: true, smile: true }); g.restore();
    all((k, i) => { if (u > 0.2 + i * 0.12) tag(XS7[i], i % 2 ? 760 : 810, CAST[k].nm, k === 'shaq' ? GOLDL : '#ffffff'); }); bubble('RAHHH!!', 190, 700, 50, u - 0.4, '#ff2a3a'); bubble('UH OH...', 330, 790, 40, u - 1.2, '#111'); bubble('?', 430, 700, 60, u - 2.0, '#111'); bubble('WHAT IS THE MISSION?', 560, 880, 34, u - 3.0, '#111'); if (u > tSh) bigNum('CONFIDENT', 880, 760, 70, GOLDL, u - tSh, { maxW: 340, glow: GOLDL }); });
  // 2: signal, the Keis approach the ship
  S.push((u, d) => { const tK = wt(2, /^keis/, 0, 3.4), tS = 0.6; g.save(); cam(1.0, 540, 1080); shipBG(u, { alarm: u > tK }); const fx = u > 6 ? 10 * hash(Math.floor(T * 30)) : 0; g.translate(fx, 0);
    all((k, i) => P6(k, XS7[i], mixP(P.stand, POSE_PANIC_A, clamp((u - tK) / 0.7)), k === 'shaq' ? { flip: true, h: 85 } : {}));
    const n = Math.min(7, Math.floor(Math.max(0, u - tK + 0.4) * 1.4)); for (let i = 0; i < n; i++) { const k = clamp((u - tK) / 4 - i * 0.07); keyC(lerp(1300, 900 - i * 45, ease(clamp(k * 1.4))), 1450 - (i % 2) * 28, 0.5 + 0.08 * (i % 3), { flip: true, ph: i, hat: true }); }
    g.restore(); hud(u, 'SIGNAL DETECTED'); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(120,255,170,0.8)'; g.fillRect(70 + i * 46, 160 - (6 + 40 * Math.abs(Math.sin(T * 9 + i * 1.3))) / 2, 24, 6 + 40 * Math.abs(Math.sin(T * 9 + i * 1.3))); }
    if (u > tK) bigNum('THE KEIS', 540, 400, 150, RED, u - tK, { maxW: 980, glow: RED }); if (u > 6) for (let i = 0; i < 10; i++) { g.fillStyle = `rgba(255,255,255,${0.2 * hash(i + Math.floor(T * 30))})`; g.fillRect(0, hash(i * 3 + Math.floor(T * 30)) * H, W, 6 + 24 * hash(i)); } });
  // 3: the chase
  S.push((u, d) => { const tH = 0.3; g.save(); cam(1.0, 540, 1080); shake(5); shipBG(u, { alarm: true });
    const xs = [150, 260, 370, 480, 590, 700]; ORDER.forEach((k, i) => P6(k, xs[i] - u * 14, walk(u + i * 0.3, 15), { flip: true, y: GY + Math.sin(u * 9 + i) * 5 }));
    shaq(860 - u * 6, mixP(P.wing, POSE_SWAT, 0.5 + 0.5 * Math.sin(T * 5)), { flip: true }); glow(860, 1000, 380, '255,200,80', 0.22);
    for (let i = 0; i < 6; i++) keyC(1060 + i * 80 - u * 55, 1450 - (i % 2) * 28, 0.55, { ph: i, flip: true }); g.restore(); bbBar(u, 'BLACK BOX · RECOVERED AUDIO'); bubble('HELP! THE KEIS ARE CHASING ME!', 360, 360, 36, u - tH, '#ff2a3a'); const seq = [['JOE', 'WHAT?!', 1.8], ['KREEK', 'RUN!', 2.8], ['JYNXZI', 'NOPE!', 3.8], ['O ALGO', 'AAAH!', 4.8], ['CASEOH', 'I AM OUT!', 5.8]];
    seq.forEach(([nm, tx, t0], i) => { if (u > t0) { bigNum(nm, 540, 520, 64, i % 2 ? '#ffd84a' : '#ffffff', u - t0, { maxW: 700 }); bubble(tx, 540, 640, 46, u - t0, '#111'); } }); if (u > 7) bigNum('SHAQ PROTECTS THE CREW', 540, 830, 62, GOLDL, u - 7, { maxW: 980, glow: GOLDL }); });
  // 4: classified casualty report
  S.push((u, d) => { dark(); g.save(); g.fillStyle = '#10131c'; g.fillRect(0, 0, W, H); g.fillStyle = '#e8e2d2'; g.font = font(52, 900); g.textAlign = 'center'; g.fillText('CREW CASUALTY REPORT', 540, 130); g.font = font(28, 700); g.fillStyle = '#e3202e'; g.fillText('CLASSIFIED · ODYSSEY 9 · JUPITER · 2011', 540, 180); g.restore();
    const ks = ['algo', 'joe', 'speed', 'kreek', 'jynxzi', 'shaq', 'caseoh']; const pos = [[200, 400], [540, 400], [880, 400], [200, 800], [540, 800], [880, 800], [540, 1250]]; const t0 = 1.0; const lab = ['MISSING', 'DECEASED', 'DECEASED', 'MISSING', 'DECEASED', 'DECEASED'];
    ks.forEach((k, i) => { const sz = i === 6 ? 380 : 300; const st = i < 6 ? u - (t0 + i * 1.2) : 0; idCard(pos[i][0], pos[i][1], sz, sz, k, st, { label: lab[i] || '' }); }); for (let i = 0; i < 6; i++) { const sT = u - (t0 + i * 1.2); if (sT > 0 && sT < 0.1) { shake(10); shotFlash(sT, 0.1, 0.3); } } if (u > 8.3) bigNum('1 UNKNOWN', 540, 1530, 44, '#9aa3b8', u - 8.3, { maxW: 700 });
    grain(0.5, false); });
  // 5: the survivor + the voice
  S.push((u, d) => { const tW = wt(5, /^wait/, 0, 4.0); g.fillStyle = '#05060b'; g.fillRect(0, 0, W, H); g.save(); if (u > tW) shake(10 * clamp(1 - (u - tW) / 1.2) + 2); bbBar(u, 'FINAL RECORDING'); const k = ease(clamp(u / 0.6)); idCard(540, 760, 520 * k, 520 * k, 'caseoh', 0); glow(540, 760, 500, '120,255,170', 0.18 * k); if (u > 0.9) { bigNum('CONFIRMED SURVIVOR', 540, 1190, 80, '#7dffb2', u - 0.9, { maxW: 980, glow: '#7dffb2' }); bigNum('CASEOH', 540, 1320, 130, C.white, u - 1.2, { maxW: 980 }); }
    if (u > tW) { g.fillStyle = `rgba(0,0,0,${0.75 * ease(clamp((u - tW) / 0.3))})`; g.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) glow(540, 1000, 700, '255,40,40', 0.08 * clamp((u - tW) * 2)); bigNum('WAIT...', 540, 780, 130, C.white, u - tW, { maxW: 980 }); bigNum("WHERE'S SHAQ?", 540, 960, 130, RED, u - tW - 0.5, { maxW: 980, glow: RED }); } g.restore(); grain(0.6, false); });
  // 6: recovered photo, final text
  S.push((u, d) => { const tF = 1.6; g.save(); cam(lerp(1.0, 1.1, u / d), 540, 1000); g.fillStyle = '#0b0b0e'; g.fillRect(-200, -200, 1500, 2400); g.save(); g.beginPath(); g.rect(50, 230, 980, 1330); g.clip(); g.fillStyle = '#0a0d18'; g.fillRect(0, 0, W, H); nebula(0, 0); g.fillStyle = '#1a2036'; g.fillRect(0, GY - 10, W, 400); jupiter(540, 760, 280);
    for (let i = 0; i < 8; i++) keyC(80 + i * 130 + Math.sin(T * 3 + i) * 6, GY - 20 + (i % 2) * 20, 0.62, { ph: i, hat: true }); shaq(540, P.stand, { y: GY - 30, k: 1.25, noShadow: true }); P6('caseoh', 330, POSE_FWD, { y: GY + 70, k: 1.15, noShadow: true, sad: true }); g.restore(); g.strokeStyle = '#e8e2d2'; g.lineWidth = 30; g.strokeRect(50, 230, 980, 1330); g.restore(); grain(1.1);
    g.save(); g.font = font(32, 700); g.textAlign = 'center'; g.fillStyle = '#e8e2d2'; g.fillText('RECOVERED PHOTO · DATE UNKNOWN', 540, 200); g.restore(); if (u > tF) { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 820, W, 400); bigNum('SHAQ WAS', 540, 930, 110, C.white, u - tF, { maxW: 980 }); bigNum('NEVER SUPPOSED', 540, 1040, 110, RED, u - tF - 0.25, { maxW: 980, glow: RED }); bigNum('TO BE THERE.', 540, 1150, 110, RED, u - tF - 0.5, { maxW: 980, glow: RED }); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
