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

const wemby = (x, pose, o = {}) => ch('wemby', x, pose, { h: 88, ...o });
const SPURS = '#c4ced4';
const ufo = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s, s);
  if (o.beam) { const bh = o.beamH || 1400; const q = g.createLinearGradient(0, 40, 0, bh); q.addColorStop(0, `rgba(140,255,170,${0.55 * o.beam})`); q.addColorStop(1, `rgba(140,255,170,${0.08 * o.beam})`); g.fillStyle = q; g.beginPath(); g.moveTo(-90, 40); g.lineTo(90, 40); g.lineTo(260, bh); g.lineTo(-260, bh); g.closePath(); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const yy = ((T * 300 + i * 100) % bh); g.fillStyle = `rgba(200,255,210,${0.25 * o.beam})`; g.beginPath(); g.arc((hash(i) - 0.5) * (180 + yy * 0.3), bh - yy, 5, 0, 7); g.fill(); } g.restore(); }
  const q2 = g.createLinearGradient(0, -60, 0, 60); q2.addColorStop(0, '#e8eef6'); q2.addColorStop(0.5, '#8d97a8'); q2.addColorStop(1, '#3d4452'); g.fillStyle = q2; g.beginPath(); g.ellipse(0, 10, 300, 62, 0, 0, 7); g.fill(); g.strokeStyle = '#2a2f3a'; g.lineWidth = 6; g.stroke();
  const dq = g.createRadialGradient(-30, -70, 10, 0, -40, 140); dq.addColorStop(0, 'rgba(210,255,230,0.95)'); dq.addColorStop(1, 'rgba(70,160,120,0.85)'); g.fillStyle = dq; g.beginPath(); g.ellipse(0, -20, 130, 95, 0, Math.PI, 0); g.fill(); g.stroke();
  g.fillStyle = 'rgba(30,60,40,0.7)'; g.beginPath(); g.ellipse(0, -55, 26, 34, 0, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const on = Math.sin(T * 8 + i * 0.9) > 0; g.fillStyle = on ? ['#7dffb2', '#ffd84a', '#ff5d7e'][i % 3] : '#3a4050'; g.beginPath(); g.arc(-240 + i * 60, 30, 13, 0, 7); g.fill(); }
  glow(0, 20, 380, '120,255,170', 0.18); g.restore(); };
// a lanky grey-green alien, feet at (x, y)
const alien = (x, y, s, o = {}) => { g.save(); g.translate(x, y - (o.jump || 0)); g.scale(s * (o.flip ? -1 : 1), s); const sk = o.skin || '#a7c7a4', skd = '#6f9470', sw = Math.sin(T * 6 + (o.ph || 0));
  g.lineCap = 'round'; g.strokeStyle = skd; g.lineWidth = 26; const lg = (a) => { g.beginPath(); g.moveTo(a * 18, -200); g.lineTo(a * 26 + (o.walk ? sw * a * 20 : 0), -100); g.lineTo(a * 30, 0); g.stroke(); }; lg(-1); lg(1);
  g.fillStyle = '#c9d3dc'; g.beginPath(); g.ellipse(0, -270, 46, 92, 0, 0, 7); g.fill(); g.strokeStyle = '#7c8794'; g.lineWidth = 5; g.stroke();
  const arm = (a, mode) => { g.strokeStyle = sk; g.lineWidth = 20; g.beginPath(); g.moveTo(a * 36, -330); let ex, ey, hx, hy;
    if (mode === 'up') { ex = a * 50; ey = -430; hx = a * 46; hy = -540; } else if (mode === 'point') { ex = a * 110; ey = -330; hx = a * 190; hy = -340; } else if (mode === 'wide') { ex = a * 120; ey = -320; hx = a * 210; hy = -310; } else if (mode === 'dunk') { ex = a * 70; ey = -440; hx = a * 120; hy = -560; } else { ex = a * 60; ey = -250; hx = a * 64 + sw * 6; hy = -170; }
    g.lineTo(ex, ey); g.lineTo(hx, hy); g.stroke(); g.fillStyle = sk; g.beginPath(); g.arc(hx, hy, 15, 0, 7); g.fill(); return [hx, hy]; };
  arm(-1, o.armL || o.arms || 'down'); const hr = arm(1, o.armR || o.arms || 'down');
  g.fillStyle = sk; g.beginPath(); g.ellipse(0, -405, 22, 30, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-78, -470); g.quadraticCurveTo(-92, -600, 0, -615); g.quadraticCurveTo(92, -600, 78, -470); g.quadraticCurveTo(50, -400, 0, -392); g.quadraticCurveTo(-50, -400, -78, -470); g.closePath(); g.fill(); g.strokeStyle = skd; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#0b0b12'; for (const ex of [-1, 1]) { g.save(); g.translate(ex * 36, -485); g.rotate(ex * 0.42); g.beginPath(); g.ellipse(0, 0, 30, o.squint ? 8 : 17, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(-8, -5, 4, 0, 7); g.fill(); g.fillStyle = '#0b0b12'; g.restore(); }
  g.strokeStyle = '#3c5a3d'; g.lineWidth = 4; g.beginPath(); if (o.shock) g.ellipse(0, -425, 8, 10, 0, 0, 7); else g.arc(0, -432, 10, 0.2, Math.PI - 0.2); g.stroke();
  if (o.ball) ball(hr[0], hr[1] - 30, 46, T * 6);
  g.restore(); };
const space = (u) => { g.fillStyle = '#04050e'; g.fillRect(-2000, -2000, 6000, 6000); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.6 * hash(i)})`; g.fillRect(hash(i * 3) * 1080, hash(i * 7) * 1920, 2.5, 2.5); } };
const mars = (x, y, r) => { g.save(); const q = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); q.addColorStop(0, '#f08a54'); q.addColorStop(1, '#7a2a12'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.clip(); g.fillStyle = 'rgba(80,20,10,0.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(x + (hash(i) - 0.5) * r * 1.6, y + (hash(i + 4) - 0.5) * r * 1.6, r * 0.12, r * 0.07, 0, 0, 7); g.fill(); } g.restore(); glow(x, y, r * 1.4, '255,120,60', 0.18); };
const passport = (u, tJ) => { g.save(); g.translate(540, 900); const k = ease(clamp(u / 0.5)); g.scale(lerp(0.6, 1, k), lerp(0.6, 1, k)); g.rotate(lerp(-0.2, -0.04, k));
  g.fillStyle = '#1d2c5a'; rrect(-420, -300, 840, 600, 28); g.fill(); g.fillStyle = '#f3ecd8'; rrect(-395, -275, 790, 550, 18); g.fill();
  g.fillStyle = '#1d2c5a'; g.font = font(40, 900); g.textAlign = 'center'; g.fillText('PASSPORT · PASSEPORT', 0, -215);
  g.fillStyle = '#d6d0bf'; g.fillRect(-360, -170, 240, 300); const SP = window.WEMBY; if (SP) { const sw = 200, sh = sw * SP.height / SP.width; g.drawImage(SP, -340, -150, sw, sh); } else { g.fillStyle = '#8a5a3c'; g.beginPath(); g.ellipse(-240, -50, 70, 95, 0, 0, 7); g.fill(); g.fillStyle = '#140c07'; g.beginPath(); g.ellipse(-240, -125, 72, 30, 0, Math.PI, 0); g.fill(); }
  g.textAlign = 'left'; g.fillStyle = '#5a5240'; g.font = font(26, 700); g.fillText('NAME', -90, -140); g.fillText('HEIGHT', -90, -40); g.fillText('PLACE OF BIRTH', -90, 60);
  g.fillStyle = '#111'; g.font = font(40, 900); g.fillText('VICTOR WEMBANYAMA', -90, -95, 470); g.fillText("7'4\"  ·  8' WINGSPAN", -90, 5, 470); g.fillText('FRANCE', -90, 110);
  if (u > tJ) { const p = clamp((u - tJ) / 0.12); g.strokeStyle = '#d0202f'; g.lineWidth = 10; g.beginPath(); g.moveTo(-100, 96); g.lineTo(-100 + 190 * p, 96); g.stroke(); const s2 = back(clamp((u - tJ) / 0.25)); g.save(); g.translate(170, 150); g.rotate(-0.18); g.scale(lerp(2.4, 1, clamp(s2)), lerp(2.4, 1, clamp(s2))); g.globalAlpha = clamp((u - tJ) / 0.08); g.strokeStyle = '#d0202f'; g.lineWidth = 9; rrect(-190, -60, 380, 120, 14); g.stroke(); g.fillStyle = '#d0202f'; g.font = font(78, 900); g.textAlign = 'center'; g.fillText('JUPITER', 0, 28); g.restore(); }
  g.restore(); };
const HX = 930;
const buildShots = () => {
  const S = [];
  // 0 HOOK: UFO beam pulls Wemby up mid-dunk (absurd image from frame 0)
  S.push((u, d) => { const tU = wt(0, /^ufo/, 0, 3.6); g.save(); cam(lerp(1.05, 0.92, ease(u / d)), 560, 1000); if (u < 0.3) shake(10); stage(u); crowdBand(); hoop(HX, GY, 0.78, 9);
    const lift = 230 + u * 85 + Math.sin(T * 3) * 10; ufo(600, lerp(160, 120, u / d), 0.95, { beam: 0.75 + 0.25 * Math.sin(T * 7), beamH: 1500 }); wemby(640, POSE_DUNK, { jump: lift, holdBall: true, sad: true, flip: false }); g.restore(); if (u < 0.15) shotFlash(u, 0.15, 0.6); if (u > tU - 0.1) bigNum('UFO?!', 540, 320, 150, '#7dffb2', u - tU + 0.1, { maxW: 900, glow: '#7dffb2' }); });
  // 1 aliens land at center court: GIVE US BACK OUR PLAYER
  S.push((u, d) => { const tG = wt(1, /^give/, 0, 3.9); g.save(); cam(1.0, 540, 1050); stage(u); crowdBand(); const land = ease(clamp(u / 1.3)); ufo(430, lerp(400, GY - 90, land), 0.9, { beam: land > 0.95 ? 0.4 : 0, beamH: 120 });
    [[230, 0], [380, 1], [140, 2]].forEach(([x, i]) => { if (u > 1.4 + i * 0.25) alien(x, GY, 0.86, { arms: u > tG ? 'point' : 'down', ph: i, walk: u < tG }); }); wemby(860, P.stand, { flip: true, sad: true }); g.restore();
    if (u > tG - 0.1) { g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, 230, W, 260); bigNum('GIVE US BACK', 540, 330, 100, '#7dffb2', u - tG + 0.1, { maxW: 980, glow: '#7dffb2' }); bigNum('OUR PLAYER', 540, 440, 100, C.white, u - tG - 0.2, { maxW: 980 }); } });
  // 2 confused / France / the arms
  S.push((u, d) => { const tF = wt(2, /^france/, 0, 2.3), tA = wt(2, /^arms/, 0, 4.0), tW = wt(2, /^(eight|8)/, 0, 4.6), tN = wt(2, /^nobody/, 0, 6.6); g.save(); cam(lerp(1.0, 1.08, u / d), 540, 1080); stage(u); crowdBand();
    const wide = u > tW - 0.2; wemby(560, wide ? P.wing : P.shrug, { sad: !wide }); [[200, 0], [880, 1]].forEach(([x, i]) => alien(x, GY, 0.86, { arms: u > tN ? 'wide' : u > tA ? 'point' : 'down', flip: i === 1, ph: i })); g.restore();
    if (u > tF && u < tA) bigNum('FROM FRANCE', 540, 330, 110, '#7fb0ff', u - tF, { maxW: 980 }); if (wide) { g.strokeStyle = '#ffd84a'; g.lineWidth = 8; const y = 790; const p = ease(clamp((u - tW + 0.2) / 0.5)); g.beginPath(); g.moveTo(540 - 330 * p, y); g.lineTo(540 + 330 * p, y); g.stroke(); bigNum("8' WINGSPAN", 540, 330, 120, GOLDL, u - tW + 0.2, { maxW: 980, glow: GOLDL }); }
    if (u > tN) bigNum('NOT HUMAN?', 540, 470, 90, '#7dffb2', u - tN, { maxW: 980, glow: '#7dffb2' }); });
  // 3 one game to eleven; their champion is 30 feet tall
  S.push((u, d) => { const tC = wt(3, /^champion/, 0, 4.4), tT = wt(3, /^(thirty|30)/, 0, 5.3); const z = u < tC ? 1.0 : lerp(1.0, 0.55, ease(clamp((u - tC) / 1.2))); g.save(); cam(z, 540, z < 1 ? 700 : 1050); stage(u); crowdBand(); hoop(HX, GY, 0.78, 9);
    const rise = ease(clamp((u - tC + 0.3) / 1.4)); if (u > tC - 0.3) alien(300, GY + (1 - rise) * 1900, 2.6, { arms: 'down', ph: 3 }); wemby(700, P.stand, { flip: true, sad: u > tC }); alien(860, GY, 0.86, { arms: 'point', flip: true }); g.restore();
    if (u < tC) { g.fillStyle = 'rgba(6,6,14,0.82)'; rrect(190, 130, 700, 170, 22); g.fill(); txt('WEMBY  0', 360, 235, 54, C.white, { stroke: 8 }); txt('ALIENS  0', 720, 235, 54, '#7dffb2', { stroke: 8 }); txt('FIRST TO 11 · LOSER GOES HOME', 540, 285, 26, '#c9c9d6', { stroke: 6 }); }
    if (u > tT) bigNum('30 FEET', 540, 300, 160, '#7dffb2', u - tT, { maxW: 980, glow: '#7dffb2' }); });
  // 4 the giant goes up for a dunk; Wemby jumps (contact at the end of the beat)
  S.push((u, d) => { const tJ = wt(4, /^jumps/, 0, 2.3); g.save(); cam(0.6, 560, 780); stage(u); crowdBand(); hoop(HX, GY, 0.78, 9); const p = clamp(u / d); const gx = lerp(150, 520, ease(clamp(u / (d * 0.8))));
    alien(gx, GY, 2.6, { arms: 'dunk', armL: 'up', ball: true, jump: 160 * Math.sin(Math.PI * clamp(u / d)), walk: u < 1.5, ph: 3 });
    const wj = u > tJ ? 780 * Math.sin(Math.PI * 0.5 * clamp((u - tJ) / 1.4)) : 0; wemby(840, u > tJ ? POSE_LEAP : P.stand, { flip: true, jump: wj, serious: true }); g.restore(); if (u > d - 0.35) { shake(16); shotFlash(u - (d - 0.35), 0.2, 0.7); } });
  // 5 BLOCKED -> through the roof -> lands on Mars
  S.push((u, d) => { const tFl = wt(5, /^flies/, 0, 1.0), tM = wt(5, /^mars/, 0, 3.4);
    if (u < tFl) { g.save(); cam(0.6, 560, 780); shake(14 * clamp(1 - u / 0.6)); stage(u); crowdBand(); hoop(HX, GY, 0.78, 9); alien(520, GY, 2.6, { arms: 'up', shock: true, ph: 3 }); wemby(840, POSE_SWAT, { flip: true, jump: 780, smile: true }); ball(lerp(820, 1300, u / tFl), lerp(0, -1400, u / tFl), 46, T * 20); sparks(820, 0, clamp(u / 0.6), 26); g.restore(); bigNum('BLOCKED', 540, 1180, 190, GOLDL, u, { maxW: 1000, glow: GOLDL }); return; }
    const k = clamp((u - tFl) / (tM - tFl)); g.save(); space(u); mars(760, 1350, 300); g.fillStyle = '#cfd6e6'; g.beginPath(); g.arc(250, 500, 70, 0, 7); g.fill(); const bx = lerp(-60, 760, k), by = lerp(200, 1080, k * k); comet([[bx - 220, by - 240], [bx - 110, by - 120], [bx, by]], 22); ball(bx, by, 40, T * 20);
    if (u > tM) { const p = clamp((u - tM) / 0.7); g.fillStyle = `rgba(240,150,100,${0.7 * (1 - p)})`; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(760 + (hash(i) - 0.5) * 360 * p, 1060 - 120 * p * hash(i + 3), 20 + 30 * p, 0, 7); g.fill(); } } g.restore(); if (u > tM) { shotFlash(u - tM, 0.15, 0.5); bigNum('MARS', 540, 330, 170, '#ff8a5c', u - tM, { maxW: 900, glow: '#ff8a5c' }); } });
  // 6 the aliens give up: Earth can keep him
  S.push((u, d) => { const tK = wt(6, /^keep/, 0, 2.0); g.save(); cam(1.0, 540, 1050); stage(u); crowdBand(); const up = ease(clamp((u - 1.2) / 1.8)); ufo(380, lerp(GY - 90, -300, up), 0.9, { beam: up < 0.1 ? 0.5 : 0, beamH: 120 }); if (u < 1.3) [[200, 0], [320, 1], [110, 2]].forEach(([x, i]) => alien(x, GY, 0.86, { arms: 'up', ph: i, squint: true })); wemby(780, POSE_TROPHY, { flip: true, smile: true }); g.restore(); confetti(u, 60); if (u > tK) bigNum('EARTH KEEPS HIM', 540, 330, 96, GOLDL, u - tK, { maxW: 980, glow: GOLDL }); });
  // 7 punchline: the passport. Place of birth... JUPITER
  S.push((u, d) => { const tJ = wt(7, /^jupiter/, 0, 3.8); g.fillStyle = '#0a0b12'; g.fillRect(0, 0, W, H); glow(540, 900, 700, '120,140,255', 0.12); if (u > tJ && u < tJ + 0.3) shake(14); passport(u, tJ); if (u > tJ) shotFlash(u - tJ, 0.12, 0.5); grain(0.35, false); });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
