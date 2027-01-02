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
const shaq = (x, pose, o = {}) => player(x, GY, 0.8 * 85 / 83 * (o.k || 1), pose, { look: LOOK.shaq, ...o });
const crew = (x, pose, o = {}) => player(x, GY, 0.8 * 72 / 83 * (o.k || 1), pose, { look: LOOK['crew' + (o.c || 0)], ...o });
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
const keyC = (x, y, s, o = {}) => { g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); if (o.rot) g.rotate(o.rot); const w = Math.sin(T * 9 + (o.ph || 0)) * 5; g.fillStyle = '#12091f'; g.strokeStyle = '#7b4bd6'; g.lineWidth = 6; g.lineJoin = 'round';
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
let CAP = [];
const buildShots = () => {
  const S = [];
  // 0 HOOK
  S.push((u, d) => { const z = lerp(1.0, 1.14, ease(u / d)) + 0.1 * clamp(1 - u / 0.5); g.save(); if (u < 0.35) shake(12); cam(z, 540, 1080); shipBG(u); const cx = [110, 235, 360, 485, 610]; cx.forEach((x, i) => crew(x, P.stand, { c: i % 4 })); shaq(850, P.stand, { flip: true }); g.restore();
    const a = wt(0, /^what/, 0, 0.05), b = wt(0, /^shaq/, 0, 0.6), c = wt(0, /^jupiter/, 0, 1.3), e = wt(0, /^2011/, 0, 1.9);
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 1330, W, 480); bigNum('WHAT IF', 540, 1450, 140, C.white, u - a + 0.2); bigNum('SHAQ WAS ON', 540, 1590, 120, GOLDL, u - b, { maxW: 980 }); bigNum('JUPITER 2011?', 540, 1730, 120, RED, u - c, { maxW: 980, glow: RED }); shotFlash(u - e, 0.12, 0.3); });
  // 1 crew
  S.push((u, d) => { const tF = wt(1, /^five/, 0, 1.3), t7 = wt(1, /^7/, 0, 2.7); g.save(); cam(lerp(1.0, 1.06, u / d), 540, 1080); shipBG(u); [110, 235, 360, 485, 610].forEach((x, i) => crew(x, P.stand, { c: i % 4 })); shaq(860, P.stand, { flip: true, smile: u > t7 }); g.restore();
    bigNum('ODYSSEY 9', 540, 330, 130, GOLDL, u - 0.1, { maxW: 980 }); if (u > tF - 0.1) bigNum('5 ASTRONAUTS', 330, 1040, 56, C.white, u - tF + 0.1, { maxW: 560 }); if (u > t7 - 0.1) bigNum('1 SHAQ', 860, 1040, 70, RED, u - t7 + 0.1, { maxW: 300 }); shotFlash(u - t7, 0.12, 0.35); });
  // 2 alarm, Keys at the vents
  S.push((u, d) => { const tK = wt(2, /^keys/, 0, 3.3); g.save(); cam(1.04, 540, 1080); if (u > tK - 0.1) shake(6); shipBG(u, { alarm: true }); [110, 235, 360, 485, 610].forEach((x, i) => crew(x, mixP(P.stand, POSE_PANIC_A, clamp((u - tK) / 0.5)), { c: i % 4 })); shaq(860, P.stand, { flip: true }); const k = ease(clamp((u - tK) / 0.6)); for (const [vx, ph] of [[90, 0], [540, 2], [990, 4]]) keyC(vx, 210 + 90 * k, 0.55 * k + 0.001, { ph, hat: false }); g.restore(); hud(u, 'BLACK BOX · 2011'); if (u > tK) bigNum('THE KEYS', 540, 330, 130, RED, u - tK, { maxW: 980, glow: RED }); });
  // 3 panic vs sandwich
  S.push((u, d) => { g.save(); cam(1.0, 540, 1080); shipBG(u, { alarm: true }); [90, 230, 370, 510].forEach((x, i) => crew(x + Math.sin(T * 17 + i) * 6, mixP(POSE_PANIC_A, POSE_PANIC_B, 0.5 + 0.5 * Math.sin(T * 9 + i)), { c: i % 4 })); g.fillStyle = '#273049'; g.fillRect(640, GY - 330, 330, 30); g.fillStyle = '#1b2438'; g.fillRect(660, GY - 300, 24, 300); g.fillRect(930, GY - 300, 24, 300);
    shaq(800, POSE_EAT, { flip: true, jump: -0, holdBall: true, item: sandwich }); g.restore(); bubble('AAAAAAH!', 300, 560, 64, u - 0.3, '#ff2a3a'); bubble('AAAH!', 150, 720, 52, u - 1.2, '#ff2a3a'); if (u > 2.6) bigNum('CALM', 800, 700, 90, GOLDL, u - 2.6, { maxW: 380, glow: GOLDL }); });
  // 4 first Key jumps -> BLOCKED
  S.push((u, d) => { const tB = wt(4, /^blocks/, 0, 2.4), tJ = 0.9; g.save(); cam(1.0, 540, 1080); const hit = u > tB; if (hit) shake(14 * clamp(1 - (u - tB) / 0.4)); shipBG(u); crew(250, P.stand, { c: 1, band: true }); [120, 380].forEach((x, i) => crew(x, P.stand, { c: i + 2 })); shaq(760, u > tB - 0.5 ? POSE_SWAT : P.stand, { flip: true });
    if (u < tB) { const k = clamp((u - tJ) / (tB - tJ)); keyC(lerp(980, 640, ease(k)), lerp(300, 760, k) - Math.sin(k * 3.14) * 150, 0.8, { ph: 1 }); } else { const k = clamp((u - tB) / 0.5); keyC(lerp(640, 40, k), lerp(760, 520, k) - Math.sin(k * 3.14) * 160, 0.8, { rot: k * 14, flip: true }); if (k >= 1) { sparks(40, 520, clamp((u - tB - 0.5) / 0.6)); } }
    g.restore(); shotFlash(u - tB, 0.15, 0.7); if (hit) { bigNum('BLOCKED', 540, 400, 160, GOLDL, u - tB, { maxW: 980, glow: GOLDL }); bigNum('BY SHAQ!', 540, 560, 110, C.white, u - tB - 0.25, { maxW: 980 }); } });
  // 5 ten more Keys; grabs two, dunks
  S.push((u, d) => { const tG = wt(5, /^grabs/, 0, 1.6), tD = wt(5, /^dunks/, 0, 4.2), tH = tD + 0.3; g.save(); cam(1.0, 540, 1080); if (u > tH) shake(18 * clamp(1 - (u - tH) / 0.5)); shipBG(u, { alarm: true }); const rim0 = hoop(960, GY, 0.7, u > tH ? clamp((u - tH) / 1.2) * 3 : 9);
    const swarm = Math.min(10, Math.floor(u * 2.6)); for (let i = 0; i < swarm; i++) if (i > 1 || u < tG) keyC(90 + (i % 5) * 120 + Math.sin(T * 4 + i) * 20, 1500 - Math.floor(i / 5) * 120 - Math.abs(Math.sin(T * 6 + i)) * 40, 0.52, { ph: i, hat: false });
    const run = clamp((u - tG) / (tD - tG)); const sx = lerp(420, 640, ease(run)); const jmp = u > tD - 0.3 && u < tH + 0.5 ? 100 * Math.sin(clamp((u - tD + 0.3) / 0.9) * 3.14) : 0; shaq(sx, u < tG ? POSE_GRAB : u < tD - 0.2 ? walk(u, 12) : POSE_DUNK, { jump: jmp, holdBall: u > tG - 0.2 && u < tH, item: (bx, by) => { keyC(bx - 10, by + 20, 0.55, { hat: false, ph: 1 }); keyC(bx + 30, by + 30, 0.45, { hat: false, ph: 3 }); } });
    g.restore(); shotFlash(u - tH, 0.14, 0.6); if (u > tH) { bigNum('DUNK', 540, 380, 170, GOLDL, u - tH, { maxW: 980, glow: GOLDL }); sparks(770, 600, clamp((u - tH) / 0.8)); } });
  // 6 mission control + Orlando
  S.push((u, d) => { const tS = wt(6, /^shaq/, 0, 2.4), tO = wt(6, /^orlando/, 0, 6.0); g.save(); cam(lerp(1.0, 1.1, u / d), 540, 1100); shipBG(u, { jz: 1.15 }); for (let i = 0; i < 6; i++) keyC(80 + i * 60, 1500 - (i % 2) * 20, 0.4, { ph: i, hat: false, look: 0 }); g.fillStyle = '#273049'; g.fillRect(380, GY - 260, 560, 30); g.fillStyle = '#6a7aa0'; g.fillRect(430, GY - 330, 200, 70); g.fillStyle = '#0a1830'; g.fillRect(440, GY - 322, 180, 54);
    shaq(790, u > tS ? POSE_THUMB : P.stand, { flip: true, smile: u > tS + 0.4 }); g.restore(); if (u < tS - 0.2) { bubble('ODYSSEY 9, REPORT!', 400, 640, 56, u - 0.2, '#0a1a40'); bigNum('MISSION CONTROL', 540, 330, 90, C.white, u - 0.1, { maxW: 980 }); } else { bubble("TELL NASA... I'M TAKING THIS SHIP", 540, 560, 44, u - tS, '#111'); if (u > tO - 0.2) bigNum('BACK TO ORLANDO', 540, 760, 100, GOLDL, u - tO + 0.2, { maxW: 980, glow: GOLDL }); } });
  // 7 tape ends
  S.push((u, d) => { g.save(); cam(1.0, 540, 1080); shipBG(u, { jz: 1.15 }); shaq(790, POSE_THUMB, { flip: true, smile: true }); g.restore(); const k = ease(clamp((u - 1.2) / 1.2)); g.fillStyle = `rgba(0,0,0,${0.35 + 0.65 * k})`; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.35 * (1 - k)})`; g.fillRect(hash(i * 3 + Math.floor(T * 30)) * W, hash(i * 5 + Math.floor(T * 30) * 2) * H, 70 * hash(i), 3); }
    bigNum('SIGNAL LOST', 540, 760, 130, RED, u - 0.3, { maxW: 980, glow: RED }); if (u > 2.0) bigNum('...', 540, 960, 140, C.white, u - 2.0); });
  // 8 punchline
  S.push((u, d) => { const tR = wt(8, /^retired/, 0, 1.2), tW = wt(8, /^now/, 0, 3.8); g.save(); cam(1.0, 540, 1080); nebula(T * 20, 0); jupiter(540, 760, 330); g.translate(0, Math.sin(T * 2) * 14); shaq(540, POSE_THUMB, { smile: true, noShadow: true, jump: 260 }); g.restore();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 1250, W, 420); bigNum('SHAQ RETIRED', 540, 1340, 120, C.white, u - tR + 0.1, { maxW: 980 }); bigNum('JUNE 2011', 540, 1470, 130, GOLDL, u - tR - 0.2, { maxW: 980, glow: GOLDL }); if (u > tW - 0.1) { g.fillStyle = '#05040c'; g.fillRect(0, 1180, W, 500); bigNum('NOW WE', 540, 1380, 130, C.white, u - tW + 0.1, { maxW: 980 }); bigNum('KNOW WHY', 540, 1530, 130, RED, u - tW - 0.1, { maxW: 980, glow: RED }); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
