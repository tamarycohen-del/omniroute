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

// ======== timeline-driven scene: follows the original recovered-audio video (T = seconds in the video) ========
const STATUS = {
  algo: [[0.4, 3.6, 'HELP THE KEIS ARE CHASING ME'], [7.0, 8.2, 'AHHHH'], [8.3, 99, 'Presumed dead']],
  jynxzi: [[8.3, 10.5, 'Alarm blares'], [19.6, 22.8, 'Hello 3X'], [22.9, 24.2, 'Keis sees him and slimes him'], [24.3, 99, 'Presumed dead']],
  kreek: [[8.4, 10.6, 'NOOO'], [11.0, 13.0, 'Runs and hides'], [13.1, 15.8, "He can't see me 3X"], [16.3, 18.0, 'NOOOOO'], [18.1, 99, 'Presumed dead']],
  speed: [[25.0, 27.8, 'WHAT WAS THAT'], [27.9, 30.2, 'Describes what he sees'], [30.3, 32.8, 'Gets caught but he runs'], [32.9, 34.5, 'Gets caught'], [34.6, 99, 'Presumed dead']],
  caseoh: [[36.4, 39.0, "I'VE GOT A GUN"], [39.8, 43.5, 'AHHHHHH'], [43.6, 45.5, 'RELOADING']],
};
const DEATH = { algo: 8.1, joe: 12.1, kreek: 17.6, jynxzi: 23.4, speed: 34.5 };
const PANEL = ['algo', 'jynxzi', 'kreek', 'speed', 'caseoh'];
const statusPanel = (t) => { g.save(); g.fillStyle = 'rgba(0,0,0,0.62)'; rrect(30, 205, 640, 520, 18); g.fill(); PANEL.forEach((k, i) => { const y = 235 + i * 98; g.fillStyle = '#d7dbe4'; rrect(48, y, 78, 78, 8); g.fill(); const L0 = LOOK[k], SP = window[L0.spriteKey || '']; g.save(); rrect(48, y, 78, 78, 8); g.clip(); g.fillStyle = '#2a3042'; g.fillRect(48, y, 78, 78); if (SP) { g.filter = 'grayscale(0.9)'; const sw = 58, sh = sw * SP.height / SP.width; g.drawImage(SP, 58, y + 4, sw, sh); } g.restore();
    const st = (STATUS[k] || []).filter((a) => t >= a[0] && t < a[1]).pop(); if (st) { g.font = font(30, 700); g.textAlign = 'left'; g.fillStyle = st[2] === 'Presumed dead' ? '#ff8a96' : '#cfe0ff'; g.fillText(st[2], 140, y + 50, 510); } }); g.restore(); };
const keyset = (n, t, sc, x0 = 1250, sp = 95, v = 100) => { for (let i = 0; i < n; i++) keyC(x0 + i * sp - (t % 40) * v * 0, GY - 30 + (i % 3) * 18, sc, { ph: i, flip: true }); };
const swarm = (x, t0, t) => { const k = clamp((t - t0) / 0.5); if (k <= 0 || t - t0 > 1.0) return; for (let i = 0; i < 6; i++) keyC(x + (i - 2.5) * 45, GY - 20 - (i % 2) * 50 - 80 * k, 0.75, { ph: i }); };
const IN_ = 5.2; const OTIME = (t) => (t < IN_ ? -1 : t < IN_ + 8.3 ? t - IN_ : t < IN_ + 11.4 ? t - (IN_ + 8.3) + 11.2 : t - (IN_ + 11.4) + 16.0);
const RUNP = (ph) => { const sn = Math.sin(ph); return { lean: 0.3, sh: [-1.0 * sn + 0.3, 1.0 * sn + 0.3], el: [-1.3, -1.3], hip: [0.95 * sn, -0.95 * sn], kn: [-(0.25 + 1.2 * Math.max(0, -sn)), -(0.25 + 1.2 * Math.max(0, sn))], head: 0.08, bounce: 22 * Math.abs(Math.cos(ph)) }; };
const SCENE = (t) => {
  // camera script
  let z = 1.0, fx = 540, fy = 1080; const sh = (a) => shake(a);
  if (t < 2.4) { z = lerp(1.9, 1.5, t / 2.4); fx = 300; fy = 1060; sh(7); } else if (t < 2.9) { z = lerp(1.5, 1.0, (t - 2.4) / 0.5); fx = lerp(300, 540, (t - 2.4) / 0.5); } else if (t > 5 && t < 8.2) { z = 1.4; fx = 420; fy = 1060; if (t > 7) sh(8); } else if (t > 11.3 && t < 16) { z = 1.6; fx = 560; fy = 1060; } else if (t > 19.4 && t < 23.6) { z = 1.5; fx = 420; fy = 1060; if (t > 22.4) sh(8); } else if (t > 24.8 && t < 28) { z = 1.45; fx = 560; fy = 1060; if (t > 25.2 && t < 26.8) sh(5); } else if (t > 35.5 && t < 38.5) { z = 1.5; fx = 560; fy = 1060; } else if (t > 38.8 && t < 43.2) { z = 1.3; fx = 540; fy = 1080; sh(6); }
  g.save(); cam(z, fx, fy); const fleeing = t < 11 || (t > 16 && t < 19) || (t > 28 && t < 35); moonBG(t, { jr: 430, scroll: fleeing ? T * 760 : T * 60 }); if (fleeing) { g.save(); g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 16; i++) { const y = 1000 + hash(i * 7) * 520, x = (((hash(i * 3) * 1700 + T * 1500 * (0.7 + hash(i) * 0.6)) % 1700) + 1700) % 1700 - 300, l = 110 + hash(i + 4) * 120; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); } g.restore(); }
  const run = (x, i) => RUNP(T * 12 + i * 1.3);
  const mask = (k, t0) => !(DEATH[k] && t >= DEATH[k]);
  // Jynxzi / Speed / CaseOh / Joe / Kreek / Algo / Shaq choreography
  const fl = t < 19 || (t > 28 && t < 35.2); // fleeing phases (face left)
  // O Algo
  if (mask('algo')) { if (t < 5) P6('algo', 300 - t * 10, run(0, 0), { flip: true }); else P6('algo', lerp(300, 520, clamp((t - 5) / 2.2)), t < 7.2 ? POSE_SWAT : POSE_PANIC_A, { serious: true }); }
  swarm(520, 7.4, t);
  // Joe: confused, then silently vanishes
  if (mask('joe')) P6('joe', t < 8 ? 400 - t * 8 : 340, t < 5 ? run(0, 1) : mixP(P.shrug, P.stand, 0.5 + 0.5 * Math.sin(T * 2)), { flip: t < 5, sad: t > 8 });
  swarm(340, 11.9, t);
  // Kreek: flees, hides behind rock, caught
  if (mask('kreek')) { const hide = t > 10.8; P6('kreek', hide ? 560 : 520 - Math.min(t, 8) * 12, hide ? (t > 16.2 ? POSE_PANIC_A : mixP(POSE_GRAB, P.shrug, 0.5 + 0.5 * Math.sin(T * 6))) : run(0, 2), { flip: !hide, y: GY + 20, serious: hide }); }
  swarm(560, 17.2, t);
  if (t > 10.8 && t < 17.7) { g.fillStyle = '#3d404a'; g.strokeStyle = '#23252c'; g.lineWidth = 6; g.beginPath(); g.ellipse(560, GY + 40, 120, 70, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillRect(440, GY + 38, 240, 36); }
  // Jynxzi: runs, then alone calling "Hello?", slimed
  if (mask('jynxzi')) { if (t < 18.8) P6('jynxzi', 640 - Math.min(t, 8) * 10, run(0, 3), { flip: true }); else P6('jynxzi', 420, t < 22.6 ? POSE_FWD : POSE_PANIC_A, { smile: false, sad: true }); }
  if (t > 22.5 && t < 23.8) { const p = clamp((t - 22.5) / 0.8); g.fillStyle = `rgba(120,255,90,${0.8 * (1 - p * 0.6)})`; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(420 + (hash(i) - 0.5) * 200 * p, GY - 300 * hash(i + 3) * p, 14 + 14 * hash(i + 5), 0, 7); g.fill(); } }
  // Speed: shaken, describes, runs, caught
  if (mask('speed')) { if (t < 24.6) P6('speed', 760 - Math.min(t, 8) * 10, run(0, 4), { flip: t < 19 }); else if (t < 28) P6('speed', 520, mixP(POSE_PANIC_A, POSE_PANIC_B, 0.5 + 0.5 * Math.sin(T * 12)), { jump: 24 * Math.abs(Math.sin(T * 8)) }); else if (t < 31) P6('speed', 520, POSE_FWD, { serious: true }); else P6('speed', 520 - (t - 31) * 60 * (t < 33.6 ? 1 : 0.2), RUNP(T * 14), { flip: true }); }
  swarm(380, 34.0, t);
  // CaseOh: tags along, then the "ball" moment, then last stand
  if (t < 35.2) P6('caseoh', t < 19 ? 860 - Math.min(t, 8) * 8 : 880, t < 19 || (t > 28) ? run(0, 5) : P.stand, { flip: fl }); else if (t < 38.3) P6('caseoh', 560, P.shoot, { holdBall: true, serious: true }); else if (t < 43.4) P6('caseoh', 540 + Math.sin(T * 9) * 20, mixP(POSE_PANIC_A, POSE_SWAT, 0.5 + 0.5 * Math.sin(T * 7)), { sad: t > 39.5 }); else P6('caseoh', 540, P.stand, { sad: true });
  // Shaq: blocks, tries to protect, vanishes before the twist
  const shaqOn = t < 42.4; swarm(760, 41.5, t); if (t > 42.3 && t < 42.7) shotFlash(t - 42.3, 0.35, 0.55);
  if (shaqOn) { const blk = (t > 3.9 && t < 5.1) || (t > 33.4 && t < 34.4); shaq(t < 3 ? 900 : 760 - (t > 30 ? 60 : 0), blk ? POSE_SWAT : mixP(P.wing, POSE_SWAT, 0.5 + 0.5 * Math.sin(T * 5)), { flip: !blk && t < 19 ? true : false }); if (t > 3.9 && t < 4.9) sparks(840, GY - 520, clamp((t - 4.0) / 0.8), 20); if (t > 33.4 && t < 34.3) sparks(840, GY - 520, clamp((t - 33.5) / 0.8), 20); glow(780, 1000, 340, '255,200,80', 0.15); }
  // keys swarm closing in over the whole video
  const nk = t < 5 ? 5 : t < 35 ? 6 : 10; for (let i = 0; i < nk; i++) { const base = 1260 + i * 90 - (t * 70) % 520 * (t < 43 ? 1 : 0.3); if (t > 3.9 && t < 4.6 && i === 0) continue; keyC(Math.max(base, 880 + i * 70 - (t > 40 ? 120 : 0)), GY - 30 + (i % 3) * 18, 0.72, { ph: i, flip: true }); }
  g.restore();
  bbBar(t, 'BLACK BOX · RECOVERED AUDIO · ODYSSEY 9 · 2011');
  statusPanel(t);
  if (t > 3.9 && t < 5.3) { shotFlash(t - 3.9, 0.15, 0.55); bigNum('BLOCKED', 540, 860, 130, GOLDL, t - 3.9, { maxW: 980, glow: GOLDL }); bigNum('BY SHAQ', 540, 990, 80, C.white, t - 4.1, { maxW: 980 }); }
  if (t > 12.0 && t < 13.2) bigNum('JOE?', 540, 880, 100, '#ffd84a', t - 12.0, { maxW: 700 });
  if (t > 33.4 && t < 34.6) { shotFlash(t - 33.4, 0.15, 0.4); bigNum('TOO LATE', 540, 880, 110, RED, t - 33.4, { maxW: 980, glow: RED }); }
};
const FINAL = (t) => { const u = t - 46.3; g.save(); cam(lerp(1.0, 1.1, u / 4), 540, 1000); g.fillStyle = '#0b0b0e'; g.fillRect(-200, -200, 1500, 2400); g.save(); g.beginPath(); g.rect(50, 230, 980, 1330); g.clip(); g.fillStyle = '#0a0d18'; g.fillRect(0, 0, W, H); nebula(0, 0); g.fillStyle = '#1a2036'; g.fillRect(0, GY - 10, W, 400); jupiter(540, 760, 280);
  for (let i = 0; i < 8; i++) keyC(80 + i * 130 + Math.sin(T * 3 + i) * 6, GY - 20 + (i % 2) * 20, 0.62, { ph: i }); shaq(540, P.stand, { y: GY - 30, k: 1.25, noShadow: true }); P6('caseoh', 330, POSE_FWD, { y: GY + 70, k: 1.15, noShadow: true, sad: true }); g.restore(); g.strokeStyle = '#e8e2d2'; g.lineWidth = 30; g.strokeRect(50, 230, 980, 1330); g.restore(); grain(1.1);
  g.save(); g.font = font(32, 700); g.textAlign = 'center'; g.fillStyle = '#e8e2d2'; g.fillText('RECOVERED PHOTO · DATE UNKNOWN', 540, 200); g.restore(); if (u > 0.6) { g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 820, W, 400); bigNum('SHAQ WAS', 540, 930, 110, C.white, u - 0.6, { maxW: 980 }); bigNum('NEVER SUPPOSED', 540, 1040, 110, RED, u - 0.85, { maxW: 980, glow: RED }); bigNum('TO BE THERE.', 540, 1150, 110, RED, u - 1.1, { maxW: 980, glow: RED }); } };
const SURVIVOR = (t) => { const u = t - 44.0; g.fillStyle = '#05060b'; g.fillRect(0, 0, W, H); g.save(); bbBar(t, 'FINAL RECORDING'); const k = ease(clamp(u / 0.6)); idCard(540, 800, 520 * k, 520 * k, 'caseoh', 0); glow(540, 800, 500, '120,255,170', 0.18 * k); bigNum('CONFIRMED SURVIVOR', 540, 1230, 74, '#7dffb2', u - 0.5, { maxW: 980, glow: '#7dffb2' }); bigNum('CASEOH', 540, 1360, 120, C.white, u - 0.8, { maxW: 980 });
  const tw = 45.3 - 44.0; if (u > tw) { g.fillStyle = `rgba(0,0,0,${0.75 * ease(clamp((u - tw) / 0.3))})`; g.fillRect(0, 0, W, H); bigNum('WAIT...', 540, 780, 130, C.white, u - tw, { maxW: 980 }); bigNum("WHERE'S SHAQ?", 540, 960, 130, RED, u - tw - 0.5, { maxW: 980, glow: RED }); } g.restore(); grain(0.6, false); };

const INTRO = (t) => { const tw = (WORDS.find((w) => /^shaquille/i.test(w.w)) || { s: 3.9 }).s; g.save(); cam(lerp(1.0, 1.07, t / IN_), 540, 1000); g.fillStyle = '#0b0b0e'; g.fillRect(-200, -200, 1500, 2400); g.save(); g.beginPath(); g.rect(50, 230, 980, 1330); g.clip(); flagBG(); g.fillStyle = 'rgba(30,30,40,1)'; g.fillRect(-100, GY - 10, 1300, 300);
  if (t > tw) { const k = ease(clamp((t - tw) / 0.15)); g.globalAlpha = k; shaq(540, P.stand, { y: GY - 75, k: 1.18, smile: true, noShadow: true }); g.globalAlpha = 1; } const xs = [135, 265, 395, 685, 815, 945]; ORDER.forEach((k, i) => P6(k, xs[i], P.stand, { y: GY + 5, k: 1.1, noShadow: true })); g.restore(); g.strokeStyle = '#e8e2d2'; g.lineWidth = 30; g.strokeRect(50, 230, 980, 1330); g.restore(); grain(1);
  g.save(); g.font = font(34, 700); g.textAlign = 'center'; g.fillStyle = '#e8e2d2'; g.fillText('NASA · ODYSSEY 9 · CREW PHOTO · 2011', 540, 200); g.restore(); shotFlash(t - tw, 0.14, 0.8); if (t > tw) bigNum('SHAQ?!', 540, 360, 150, GOLDL, t - tw, { maxW: 900, glow: GOLDL }); };
const buildShots = () => { SH = [[0, (u, d) => { const t = T; if (t < IN_) INTRO(t); else if (t < 44.0) SCENE(OTIME(t)); else if (t < 46.3) SURVIVOR(t); else FINAL(t); }]]; SH.dur = () => window.TOTAL; };
const shotAt = (t) => [(u) => SH[0][1](u, window.TOTAL), t, 0];
