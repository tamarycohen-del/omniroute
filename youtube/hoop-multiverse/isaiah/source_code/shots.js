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
const ch = (key, x, pose, o = {}) => player(x, o.y || GY, 0.8 * (o.h || 72) / 83 * (o.k || 0.86), pose, { look: LOOK[key], jump: (pose && pose.bounce) || 0, ...o });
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
const bbBar = (u, label, col = '#ff2a3a') => { g.save(); g.fillStyle = 'rgba(0,0,0,0.65)'; g.fillRect(0, 0, W, 190); g.fillStyle = Math.sin(T * 6) > 0 ? col : '#4a0a10'; g.beginPath(); g.arc(70, 70, 16, 0, 7); g.fill(); let fs_ = 38; g.font = font(fs_, 800); while (g.measureText(label).width > 900 && fs_ > 18) { fs_ -= 1; g.font = font(fs_, 800); } g.textAlign = 'left'; g.fillStyle = '#e8f1ff'; g.fillText(label, 105, 83); for (let i = 0; i < 42; i++) { const hh = 8 + 46 * Math.abs(Math.sin(T * 14 + i * 1.7) * hash(i * 3 + Math.floor(T * 12))); g.fillStyle = 'rgba(120,255,170,0.85)'; g.fillRect(40 + i * 24, 150 - hh / 2, 14, hh); } g.restore(); };
const idCard = (x, y, w, h, key, stamp, o = {}) => { g.save(); g.translate(x, y); g.fillStyle = '#d7dbe4'; rrect(-w / 2, -h / 2, w, h, 14); g.fill(); g.fillStyle = '#2a3042'; g.fillRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 60);
  const L0 = LOOK[key]; const SP = window[L0.spriteKey || '']; if (SP) { g.save(); g.filter = 'grayscale(0.85) contrast(1.05)'; const sw = w * 0.46, sh = sw * SP.height / SP.width; g.drawImage(SP, -sw / 2, -h * 0.47, sw, sh); g.restore(); } else { g.fillStyle = L0.skin; g.beginPath(); g.ellipse(0, -h * 0.1, w * 0.2, w * 0.25, 0, 0, 7); g.fill(); } g.fillStyle = '#f2f4f8'; g.beginPath(); g.ellipse(0, h * 0.28, w * 0.36, h * 0.2, 0, Math.PI, 0); g.lineTo(w * 0.36, h * 0.36); g.lineTo(-w * 0.36, h * 0.36); g.closePath(); g.fill(); g.fillStyle = '#ff7a1a'; g.fillRect(-w * 0.04, h * 0.14, w * 0.08, h * 0.2);
  g.fillStyle = '#111'; g.font = font(Math.round(w * 0.14), 800); g.textAlign = 'center'; g.fillText(CAST[key].nm, 0, h / 2 - 14); g.restore();
  if (stamp > 0) { const k = back(clamp(stamp / 0.2)); g.save(); g.translate(x, y + 10); g.rotate(-0.22); g.scale(lerp(2.2, 1, clamp(k)), lerp(2.2, 1, clamp(k))); g.globalAlpha = clamp(stamp / 0.1); g.strokeStyle = o.col || '#e3202e'; g.lineWidth = 8; g.fillStyle = 'rgba(255,255,255,0.12)'; rrect(-w * 0.46, -34, w * 0.92, 68, 8); g.fill(); g.stroke(); g.fillStyle = o.col || '#e3202e'; g.font = font(Math.round(w * (o.label && o.label.length > 9 ? 0.11 : 0.17)), 900); g.textAlign = 'center'; g.fillText(o.label || 'DECEASED', 0, 14); g.restore(); } };
const tag = (x, y, name, col = '#ffffff') => { g.save(); g.font = font(30, 900); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = '#000'; g.strokeText(name, x, y); g.fillStyle = col; g.fillText(name, x, y); g.restore(); };
const moonBG = (u, o = {}) => { g.fillStyle = '#02030a'; g.fillRect(-1500, -1000, 4200, 4000); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + 0.6 * hash(i)})`; g.fillRect(hash(i * 3) * 1080, hash(i * 7) * 1100, 2.5, 2.5); } jupiter(o.jx || 640, o.jy || 560, o.jr || 360); const sc = o.scroll || 0;
  for (let l = 0; l < 3; l++) { const col = ['#3b3e48', '#4a4d58', '#5b5e6a'][l], base = 1180 + l * 90 - (o.lift || 0); g.fillStyle = col; g.beginPath(); g.moveTo(-100, 1800); for (let x = -100; x <= 1200; x += 20) g.lineTo(x, base + Math.sin((x + sc * (0.3 + l * 0.35)) * 0.006 + l * 2) * (28 + l * 16) + Math.sin((x + sc * (0.3 + l * 0.35)) * 0.017 + l) * 12); g.lineTo(1200, 1800); g.closePath(); g.fill(); }
  const f = g.createLinearGradient(0, GY - 70, 0, 2000); f.addColorStop(0, '#6b6e7a'); f.addColorStop(1, '#2a2c34'); g.fillStyle = f; g.fillRect(-100, GY - 70, 1300, 700); for (let i = 0; i < 18; i++) { const x = ((hash(i * 5) * 1600 - sc * 0.9) % 1600 + 1600) % 1600 - 260, y = GY - 20 + hash(i * 9) * 300; g.fillStyle = 'rgba(30,32,40,0.55)'; g.beginPath(); g.ellipse(x, y, 50 + hash(i) * 70, 12 + hash(i + 2) * 12, 0, 0, 7); g.fill(); } };
const lander = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#9aa2b4'; g.lineWidth = 12; g.lineCap = 'round'; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 70, -20); g.lineTo(sx * 150, 60); g.stroke(); g.beginPath(); g.moveTo(sx * 130, 60); g.lineTo(sx * 175, 60); g.stroke(); }
  g.fillStyle = '#dfe3ec'; g.strokeStyle = '#8f98ac'; g.lineWidth = 6; g.beginPath(); g.moveTo(-95, -20); g.lineTo(95, -20); g.lineTo(70, -210); g.quadraticCurveTo(0, -270, -70, -210); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#1f3a73'; g.beginPath(); g.arc(0, -130, 34, 0, 7); g.fill(); g.strokeStyle = '#e8eefb'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#e03a3a'; g.fillRect(-14, -60, 28, 8);
  if (o.flame) { const fh = 90 + 40 * Math.sin(T * 40); const q = g.createLinearGradient(0, -20, 0, fh); q.addColorStop(0, 'rgba(255,240,180,0.95)'); q.addColorStop(0.5, 'rgba(255,150,40,0.7)'); q.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-50, -20); g.lineTo(50, -20); g.lineTo(0, fh); g.closePath(); g.fill(); } g.restore(); };
const focus = (z, fx, fy) => { cam(z, fx, fy); };

const arena = (k = 0, floorW = 1900) => { nebula(-k * 30, 0); glow(540, 900, 1000, '150,110,255', 0.2); glow(180, 1300, 600, '255,60,80', 0.16); glow(900, 1300, 600, '253,185,39', 0.08); court(540, GY + 60, floorW); };
const crowdBand = () => { g.fillStyle = '#0b0714'; g.fillRect(-1500, 840, 4200, 310); for (let i = 0; i < 420; i++) { const x = -1400 + hash(i * 3 + 1) * 3900, y = 860 + hash(i * 7 + 2) * 270, c = hash(i * 11 + 3); g.fillStyle = c < 0.35 ? 'rgba(196,18,47,0.55)' : c < 0.6 ? 'rgba(240,240,245,0.5)' : 'rgba(80,60,120,0.7)'; g.beginPath(); g.arc(x, y, 9 + hash(i + 5) * 9, 0, 7); g.fill(); } g.fillStyle = 'rgba(8,4,16,0.35)'; g.fillRect(-1500, 840, 4200, 310); };
const stage = (u, o = {}) => { arena(u); crowdBand(); court(o.cx || 540, GY + 60, o.floorW || 1900, { h: 380 }); };

const it = (look, x, pose, o = {}) => ch(look, x, pose, { h: 64, ...o });
const POSE_HUDDLE = { lean: 0.32, sh: [1.25, 1.45], el: [-0.5, -0.7], hip: [2.25, 2.1], kn: [-2.55, -2.4], head: 0.55 };
const POSE_UP = { lean: -0.05, sh: [-0.2, 3.05], el: [0.1, 0.0], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: -0.35 };
const POSE_HEADDOWN = { lean: 0.08, sh: [0.25, -0.25], el: [-0.2, 0.2], hip: [-0.05, 0.05], kn: [-0.06, -0.04], head: 0.42 };
const POSE_LIMP = { lean: 0.18, sh: [-0.4, 0.5], el: [-0.5, -0.9], hip: [0.35, -0.15], kn: [-0.5, -0.1], head: 0.25 };
const locker = (lit = 0.35) => { const q = g.createLinearGradient(0, 0, 0, GY); q.addColorStop(0, '#3b3a3c'); q.addColorStop(1, '#5c5a58'); g.fillStyle = q; g.fillRect(-600, -600, 2300, GY + 600);
  g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 3; for (let y = 120; y < GY; y += 110) { g.beginPath(); g.moveTo(-600, y); g.lineTo(1700, y); g.stroke(); for (let x = ((y / 110) % 2) * 120 - 600; x < 1700; x += 240) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 110); g.stroke(); } }
  g.fillStyle = '#e9e4d6'; rrect(60, 300, 60, 34, 6); g.fill(); g.fillStyle = '#7ad07a'; g.font = font(22, 900); g.textAlign = 'center'; g.fillText('EXIT', 90, 325);
  g.fillStyle = '#7b7a77'; g.fillRect(820, -600, 34, GY + 600); g.fillStyle = '#2a2928'; g.fillRect(-600, GY - 10, 2300, 700); const f = g.createLinearGradient(0, GY - 10, 0, 1900); f.addColorStop(0, '#6b6863'); f.addColorStop(1, '#2b2a28'); g.fillStyle = f; g.fillRect(-600, GY - 10, 2300, 700);
  glow(300, 400, 700, '255,230,190', lit * 0.5); };
const vign = (a = 0.6) => { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); };
const tear = (x, y, u, ph = 0) => { const k = ((u * 0.9 + ph) % 1); g.fillStyle = `rgba(170,215,255,${0.9 * (1 - k)})`; g.beginPath(); g.ellipse(x, y + k * 60, 5, 8, 0, 0, 7); g.fill(); };
const caption2 = (s, y, u, col = '#ffffff', size = 54) => { if (u <= 0) return; g.save(); g.globalAlpha = clamp(u / 0.4); g.font = font(size, 700); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,0.85)'; g.strokeText(s, 540, y); g.fillStyle = col; g.fillText(s, 540, y); g.restore(); };

const huddle = (bx, by, k, lift = 0) => { g.save(); g.translate(bx, by); g.scale(k, k); g.lineCap = 'round'; g.lineJoin = 'round'; const br = Math.sin(T * 1.6) * 3;
  const seg = (x1, y1, x2, y2, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  const skin = '#7b4a2c', skd = '#5e3820', shoe = (x, y) => { g.fillStyle = '#141416'; rrect(x - 75, y - 30, 130, 46, 20); g.fill(); g.strokeStyle = '#e8e8e8'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 55, y - 2); g.quadraticCurveTo(x - 15, y + 6, x + 25, y - 14); g.stroke(); };
  // far leg (knee up, foot on the floor)
  seg(10, -20, -200, -250, 78, '#121214'); seg(-200, -250, -215, -5, 62, '#121214'); shoe(-225, 10);
  // torso against the wall
  g.save(); g.translate(0, br); g.fillStyle = '#3a8fd2'; g.beginPath(); g.moveTo(-60, -10); g.lineTo(80, 0); g.lineTo(70, -330); g.lineTo(-60, -335); g.closePath(); g.fill();
  g.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) g.fillRect(-55, -75 - i * 22, 130, 9); g.restore();
  const q = g.createLinearGradient(-200, 0, 80, 0); q.addColorStop(0, '#e9f2fa'); q.addColorStop(1, '#3a8fd2'); g.fillStyle = q; g.beginPath(); g.moveTo(70, -40); g.lineTo(80, 20); g.lineTo(-40, 20); g.lineTo(-150, -150); g.lineTo(-60, -200); g.closePath(); g.fill();
  // near leg
  seg(20, -5, -175, -275, 84, '#18181a'); seg(-175, -275, -165, 0, 66, '#18181a'); shoe(-170, 22);
  // head bowed onto the knees, towel over it; the face still shows under the towel
  const SP = window.ITC; g.save(); g.translate(-115, -360 + lift); g.rotate(-0.95 + lift * 0.004); if (SP) { const w = 180, h = w * SP.height / SP.width; g.fillStyle = '#5e3820'; g.beginPath(); g.ellipse(0, 0, 85, 100, 0, 0, 7); g.fill();
    g.fillStyle = '#232428'; g.beginPath(); g.moveTo(-120, 60); g.quadraticCurveTo(-135, -h * 0.62, 10, -h * 0.64); g.quadraticCurveTo(150, -h * 0.58, 155, 40); g.quadraticCurveTo(200, 160, 235, 270); g.lineTo(110, 230); g.quadraticCurveTo(60, 150, -20, 120); g.quadraticCurveTo(-90, 110, -120, 60); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-70 + i * 45, -h * 0.5); g.quadraticCurveTo(-50 + i * 50, -40, 20 + i * 60, 80); g.stroke(); } }
  g.restore();
  // arms crossed over the knees / head
  seg(30, -310, -165, -315, 46, skd); seg(-165, -315, -70, -440, 40, skd); seg(40, -290, -210, -270, 50, skin); seg(-210, -270, -120, -410, 44, skin);
  g.fillStyle = '#ffffff'; g.save(); g.translate(-200, -276); g.rotate(-0.9); rrect(-22, -12, 44, 24, 8); g.fill(); g.restore();
  g.restore(); };
const buildShots = () => {
  const S = [];
  // 0 recreated source shot: on the floor against the wall, head buried in his arms
  S.push((u, d) => { g.save(); cam(lerp(1.0, 1.08, u / d), 560, 1080); locker(0.4); huddle(720, GY + 30, 1.25); g.restore(); vign(0.65); caption2('these n***as gave up on me', 1640, u - 0.5, '#ffffff', 48); });
  // 1 the last pick: 5'9", pick 60
  S.push((u, d) => { const tS = wt(1, /^sixty/, 0, 4.8); g.fillStyle = '#0c0f1c'; g.fillRect(0, 0, W, H); glow(540, 700, 700, '70,110,200', 0.25);
    txt('2011 NBA DRAFT', 540, 210, 62, C.white, { stroke: 8 }); const picks = [[1, 'K. IRVING'], [2, 'D. WILLIAMS'], [3, 'E. KANTER'], [58, 'A. MAJOK'], [59, 'A. HANGA'], [60, 'ISAIAH THOMAS']]; const sc = clamp(u / Math.max(0.1, tS - 0.3));
    picks.forEach(([n, nm], i) => { const y = 330 + i * 92, last = n === 60; if (last && u < tS - 0.3) return; g.fillStyle = last ? 'rgba(253,185,39,0.22)' : 'rgba(255,255,255,0.06)'; rrect(120, y - 54, 840, 76, 12); g.fill(); txt(String(n), 190, y + 2, 40, last ? GOLDL : '#9aa3b8', { stroke: 6 }); txt(nm, 560, y + 2, 40, last ? GOLDL : '#dfe5f0', { stroke: 6, maxW: 600 }); });
    g.save(); cam(0.75, 540, 900); g.fillStyle = '#20263a'; g.fillRect(-500, GY, 2100, 600); [['rkky', 140, 74, 'IRVING #1'], ['rkkl', 330, 79, 'THOMPSON #11'], ['rkit', 540, 64, 'THOMAS #60'], ['rkka', 750, 79, 'LEONARD #15'], ['rkbu', 940, 79, 'BUTLER #30']].forEach(([k, x, h, lab]) => { ch(k, x, P.stand, { h: k === 'rkit' ? 64 : h, noShadow: true, k: 0.86 }); g.save(); g.font = font(k === 'rkit' ? 40 : 30, 900); g.textAlign = 'center'; g.fillStyle = k === 'rkit' ? GOLDL : '#c9d3e6'; const [nm, nb] = lab.split(' '); g.fillText(nm, x, GY + 70); g.fillText(nb, x, GY + 115); g.restore(); }); g.restore();
    if (u > 0.3) bigNum("5'9\"", 540, 1300, 46, GOLDL, u - 0.3, {}); if (u > tS) bigNum('PICK #60', 540, 960, 100, GOLDL, u - tS, { glow: GOLDL }); vign(0.45); });
  // 2 Boston: 28.9 ppg, King in the Fourth
  S.push((u, d) => { const tB = wt(2, /^boston/, 0, 1.4), tN = wt(2, /^twenty/, 0, 5.4), tK = wt(2, /^king/, 0, 8.0); g.save(); cam(lerp(0.95, 1.05, u / d), 560, 1060); stage(u); crowdBand(); const ph = (u % 1.4) / 1.4, rx = 930 - 240 * 0.78, ry = GY - 1300 * 0.78; hoop(930, GY, 0.78, ph > 0.8 ? (ph - 0.8) * 1.4 * 3 : 9); it('itb', 360, ph < 0.2 ? P.load : P.follow, { smile: u > tK }); if (ph > 0.2) { const p = clamp((ph - 0.2) / 0.6); const bx = lerp(400, rx, p), by = lerp(GY - 700, ry - 20, p) - 360 * 4 * p * (1 - p); const fy = ph > 0.8 ? ry - 20 + (ph - 0.8) * 5 * 220 : by; ball(bx, fy, 28, T * 10); } g.restore();
    if (u > tB) bigNum('BOSTON · 2017', 540, 300, 80, '#3fd27a', u - tB, {}); if (u > tN) { g.save(); g.fillStyle = 'rgba(0,0,0,0.6)'; rrect(240, 380, 600, 150, 22); g.fill(); g.restore(); bigNum('28.9 PPG', 540, 480, 100, C.white, u - tN, {}); }
    if (u > tK) { bigNum('KING IN THE 4TH', 540, 640, 80, GOLDL, u - tK, { glow: GOLDL }); g.save(); g.translate(360, 860 - 20 * Math.sin(T * 3)); g.fillStyle = GOLDL; g.beginPath(); g.moveTo(-60, 0); g.lineTo(-60, -60); g.lineTo(-30, -25); g.lineTo(0, -70); g.lineTo(30, -25); g.lineTo(60, -60); g.lineTo(60, 0); g.closePath(); g.fill(); g.restore(); } });
  // 3 the phone call; Chyna
  S.push((u, d) => { const tR = wt(3, /^rang/, 0, 3.0), tC = wt(3, /^chyna/, 0, 4.6); g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H);
    if (u < tC - 0.4) { const sh = u > tR - 0.6 && u < tC - 0.4 ? Math.sin(T * 60) * 8 : 0; g.save(); g.translate(540 + sh, 900); g.fillStyle = '#1b1d24'; rrect(-170, -330, 340, 660, 40); g.fill(); g.fillStyle = '#0e1a33'; rrect(-150, -300, 300, 580, 26); g.fill(); g.fillStyle = '#ffffff'; g.font = font(40, 700); g.textAlign = 'center'; g.fillText('11:47 PM', 0, -200); if (u > tR - 0.6) { g.fillText('incoming call', 0, -40); g.fillStyle = '#35c759'; g.beginPath(); g.arc(0, 160, 50, 0, 7); g.fill(); } g.restore(); glow(540, 900, 500, '120,160,255', 0.12); }
    else { const k = ease(clamp((u - tC + 0.4) / 0.8)); g.save(); g.globalAlpha = k; g.translate(540, 820); g.fillStyle = '#d9c9a8'; rrect(-230, -300, 460, 560, 14); g.fill(); g.fillStyle = '#2b2522'; rrect(-200, -270, 400, 440, 8); g.fill(); g.fillStyle = 'rgba(255,220,200,0.15)'; g.beginPath(); g.arc(0, -90, 110, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 120, 170, 120, 0, Math.PI, 0); g.fill(); g.fillStyle = '#3a2b22'; g.font = font(46, 900); g.textAlign = 'center'; g.fillText('CHYNA', 0, 225); g.restore();
      g.save(); g.globalAlpha = k; g.font = font(40, 700); g.fillStyle = '#c9c4bb'; g.textAlign = 'center'; g.fillText('1994 – 2017', 540, 1170); g.restore(); for (let i = 0; i < 2; i++) { const x = 380 + i * 320, y = 1260; g.fillStyle = '#e8e2d2'; g.fillRect(x - 12, y, 24, 90); g.fillStyle = `rgba(255,200,90,${0.8 + 0.2 * Math.sin(T * 9 + i)})`; g.beginPath(); g.ellipse(x, y - 14, 10, 20, 0, 0, 7); g.fill(); glow(x, y - 14, 90, '255,190,90', 0.35); } }
    vign(0.5); });
  // 4 the anthem: head down, tears
  S.push((u, d) => { g.save(); cam(lerp(2.6, 2.8, u / d), 545, 1040); stage(u); crowdBand(); it('itb', 540, POSE_HEADDOWN, { sad: true }); g.restore(); const sx = 590, sy = 1000; for (let i = 0; i < 3; i++) { tear(sx - 40, sy, u + i * 0.33); tear(sx + 40, sy, u + i * 0.33, 0.5); } g.fillStyle = 'rgba(0,0,20,0.25)'; g.fillRect(0, 0, W, H); vign(0.55); });
  // 5 her 23rd birthday: 53 points, finger to the sky
  S.push((u, d) => { const tB = wt(5, /^birthday/, 0, 3.1), tF = wt(5, /^fifty/, 0, 4.4); g.save(); cam(lerp(1.0, 1.1, u / d), 540, 1040); stage(u); crowdBand(); it('itb', 540, u > tF - 0.2 ? POSE_UP : POSE_HEADDOWN, { sad: u < tF - 0.2 }); g.restore(); if (u > tF) glow(560, 200, 600, '255,230,170', 0.35 * clamp((u - tF) / 0.6));
    if (u > tB) { g.save(); g.globalAlpha = clamp((u - tB) / 0.4); g.translate(540, 330); g.fillStyle = '#f4ecd8'; rrect(-110, -10, 220, 90, 14); g.fill(); g.fillStyle = '#f3a6c0'; g.fillRect(-110, 20, 220, 14); g.fillStyle = '#fff'; for (const x of [-40, 40]) { g.fillRect(x - 8, -70, 16, 60); g.fillStyle = `rgba(255,200,90,${0.85 + 0.15 * Math.sin(T * 10 + x)})`; g.beginPath(); g.ellipse(x, -82, 8, 16, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; } g.fillStyle = '#c0336a'; g.font = font(44, 900); g.textAlign = 'center'; g.fillText('23', 0, 60); g.restore(); }
    if (u > tF) bigNum('53 POINTS', 540, 560, 140, GOLDL, u - tF, { glow: GOLDL }); });
  // 6 hurt hip, kept going; traded for Kyrie
  S.push((u, d) => { const tH = wt(6, /^hip/, 0, 1.3), tT = wt(6, /^traded/, 0, 5.3); g.save(); cam(1.0, 540, 1060); stage(u); crowdBand();
    if (u < tT - 0.4) { it('itb', 420 + u * 40, POSE_LIMP, { sad: true }); if (u > tH) { glow(420 + u * 40 + 10, 1220, 140, '255,40,40', 0.6 + 0.2 * Math.sin(T * 8)); } } g.restore();
    if (u > tH && u < tT - 0.4) bigNum('PLAYED HURT', 540, 330, 100, RED, u - tH, { glow: RED });
    if (u > tT - 0.4) { const k = ease(clamp((u - tT + 0.4) / 0.5)); g.fillStyle = `rgba(5,6,14,${0.85 * k})`; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(255,255,255,0.06)'; rrect(90, 520, 900, 820, 30); g.fill(); g.restore(); g.save(); g.globalAlpha = k; cam(1.0, 540, 1400);
      ch('itcav', 300, POSE_HEADDOWN, { h: 64, y: 1700, noShadow: true }); ch('kyc', 780, P.stand, { h: 70, y: 1700, noShadow: true, flip: true }); g.restore(); txt('⇄', 540, 1020, 120, C.white, { stroke: 8 }); bigNum('TRADED', 540, 380, 130, RED, u - tT, { glow: RED }); txt('AUGUST 2017', 540, 470, 40, '#c9c9d6', { stroke: 6 }); } });
  // 7 the hip never healed; team after team; the contract never came
  S.push((u, d) => { const tT = wt(7, /^team/, 0, 1.9), tC = wt(7, /^contract/, 0, 4.3); g.fillStyle = '#0b0c14'; g.fillRect(0, 0, W, H); glow(540, 900, 600, '90,100,140', 0.2);
    const teams = [['CLE', '#6f263d', '#ffb81c'], ['LAL', '#552583', '#fdb927'], ['DEN', '#0e2240', '#fec524'], ['WAS', '#002b5c', '#e31837'], ['NOP', '#0c2340', '#c8102e'], ['DAL', '#00538c', '#ffffff'], ['CHA', '#1d1160', '#00788c'], ['PHX', '#1d1160', '#e56020']];
    if (u > tT - 0.2) { const n = Math.min(teams.length, Math.floor((u - tT + 0.2) * 5) + 1); for (let i = 0; i < n; i++) { const [ab, c1, c2] = teams[i]; const x = 170 + (i % 4) * 247, y = 560 + Math.floor(i / 4) * 330; g.save(); g.translate(x, y); g.rotate((hash(i) - 0.5) * 0.2); g.fillStyle = c1; g.beginPath(); g.moveTo(-70, -110); g.lineTo(-40, -130); g.quadraticCurveTo(0, -100, 40, -130); g.lineTo(70, -110); g.lineTo(80, 120); g.lineTo(-80, 120); g.closePath(); g.fill(); g.fillStyle = c2; g.font = font(40, 900); g.textAlign = 'center'; g.fillText(ab, 0, 0); g.restore(); } }
    if (u < tT - 0.2) { g.save(); cam(1.0, 540, 1300); it('itcav', 540, POSE_LIMP, { y: 1600, sad: true, noShadow: true }); g.restore(); bigNum('HIP NEVER HEALED', 540, 400, 80, C.white, u, {}); }
    if (u > tC) { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 1180, W, 300); bigNum('THE MAX CONTRACT', 540, 1290, 76, C.white, u - tC, {}); bigNum('NEVER CAME', 540, 1400, 96, RED, u - tC - 0.2, { glow: RED }); } vign(0.5); });
  // 8 back to the floor... he stands up and walks out to the court (into the outro)
  S.push((u, d) => { const tN = wt(8, /^never/, 0, 2.1); const up = ease(clamp((u - tN + 0.2) / 0.9)); g.save(); cam(lerp(1.0, 1.12, up), 600, 1080); locker(0.4 + 0.5 * up); if (up > 0.4) glow(640, 700, 700, '255,240,210', 0.3 * up); if (up < 0.35) huddle(720, GY + 30, 1.25, -up * 60); else { it('itc', 640, P.stand, { serious: true }); } g.restore(); if (up > 0.35 && up < 0.45) { g.fillStyle = `rgba(0,0,0,${1 - (up - 0.35) * 10})`; g.fillRect(0, 0, W, H); } vign(0.6 - 0.3 * up); });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
