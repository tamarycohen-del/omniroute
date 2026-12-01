// ---------- What if Derrick Rose never got injured? — shots (each voice line = one shot; times come from lines.json / words.json) ----------
let LINES = [], SH = [], CLIPS = [];
const GY = 1500;
const RED = '#ff3b4a', GOLDL = '#fdb927', VIO = '#9b6bff', WINE = '#6f263d', WINE_L = '#ff5d7e', PURP = '#a64dff';
const ss = (i) => (i === 0 ? 0 : LINES[i].s);
const wt = (i, re, nth = 0, dflt = 0) => { const a = LINES[i].s - 0.05, b = LINES[i + 1] ? LINES[i + 1].s : 1e9; const ri = new RegExp(re.source, 'i'); const m = WORDS.filter((w) => w.s >= a && w.s < b && ri.test(w.w)); const x = m[nth < 0 ? m.length + nth : nth]; return x ? x.s - ss(i) : dflt; };
const lbj = (x, pose, o = {}) => player(x, GY, 0.8 * 81 / 83 * (o.k || 1), pose, { look: LOOK.lebron, ...o });
const kyrie = (x, pose, o = {}) => player(x, GY, 0.8 * 75 / 83 * (o.k || 1), pose, { look: LOOK.kyrie, ...o });
const gsw = (x, pose, o = {}) => player(x, GY, 0.8 * 78 / 83 * (o.k || 1), pose, { look: LOOK.gsw, ...o });
const gsw2 = (x, pose, o = {}) => player(x, GY, 0.8 * 75 / 83 * (o.k || 1), pose, { look: LOOK.gsw2, ...o });
const thanos = (x, pose, o = {}) => player(x, GY, 0.8 * 1.32 * (o.k || 1), pose, { look: LOOK.thanos, ...o });
const arena = (k = 0, floorW = 1900) => { nebula(-k * 30, 0); glow(540, 900, 1000, '150,110,255', 0.2); glow(180, 1300, 600, '255,60,80', 0.16); glow(900, 1300, 600, '253,185,39', 0.08); court(540, GY + 60, floorW); };
const crowdBand = () => { g.fillStyle = '#0b0714'; g.fillRect(-1500, 840, 4200, 310); for (let i = 0; i < 420; i++) { const x = -1400 + hash(i * 3 + 1) * 3900, y = 860 + hash(i * 7 + 2) * 270, c = hash(i * 11 + 3); g.fillStyle = c < 0.35 ? 'rgba(196,18,47,0.55)' : c < 0.6 ? 'rgba(240,240,245,0.5)' : 'rgba(80,60,120,0.7)'; g.beginPath(); g.arc(x, y, 9 + hash(i + 5) * 9, 0, 7); g.fill(); } g.fillStyle = 'rgba(8,4,16,0.35)'; g.fillRect(-1500, 840, 4200, 310); };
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
const board = (cle, gsw, clock, a = 1, o = {}) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(6,6,14,0.82)'; rrect(150, 92, 780, 132, 22); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = WINE; rrect(160, 102, 250, 112, 16); g.fill(); g.fillStyle = '#1d428a'; rrect(670, 102, 250, 112, 16); g.fill();
  txt('CLE', 230, 180, 50, GOLDL, { stroke: 8 }); txt(String(cle), 355, 184, 66, '#ffffff', { stroke: 8 }); txt('GSW', 850, 180, 50, GOLDL, { stroke: 8 }); txt(String(gsw), 725, 184, 66, '#ffffff', { stroke: 8 });
  txt(clock, 540, 170, 44, o.clockCol || '#ffffff', { stroke: 8 }); txt(o.label || 'GAME 7 · 4TH', 540, 208, 24, '#c9c9d6', { stroke: 6 }); g.restore(); };
const bubble = (s, x, y, size, u, col = '#111111') => { if (u <= 0) return; const k = back(u / 0.25); g.save(); g.translate(x, y); g.scale(clamp(k), clamp(k)); g.font = font(size); const w = Math.min(900, g.measureText(s).width + 70), h = size * 1.7;
  g.fillStyle = '#ffffff'; rrect(-w / 2, -h / 2, w, h, 30); g.fill(); g.beginPath(); g.moveTo(-20, h / 2 - 2); g.lineTo(30, h / 2 - 2); g.lineTo(-10, h / 2 + 40); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = '#111'; rrect(-w / 2, -h / 2, w, h, 30); g.stroke();
  g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4, w - 50); g.restore(); };
const stage = (u, o = {}) => { arena(u); crowdBand(); if (o.dust) dustCrowd(o.dust); court(o.cx || 540, GY + 60, o.floorW || 1900, { h: 380 }); };
// half the crowd turning to purple dust (no gore: they just fade into floating sparkles)
const dustCrowd = (p) => { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 160; i++) { if (hash(i * 13 + 5) > 0.5) continue; const x = -1400 + hash(i * 3 + 1) * 3900, y0 = 860 + hash(i * 7 + 2) * 270; const k = clamp(p * 1.4 - hash(i) * 0.4);
  g.fillStyle = `rgba(190,120,255,${0.55 * k * (1 - k)})`; for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x + j * 14 * k + Math.sin(i + j) * 10, y0 - 220 * k - j * 18 * k, 5, 0, 7); g.fill(); } } g.restore(); };
const roofCrack = (p, T0) => { if (p <= 0) return; g.save(); g.strokeStyle = `rgba(230,200,255,${clamp(p * 2)})`; g.lineWidth = 10; g.lineJoin = 'round'; g.shadowColor = '#b46bff'; g.shadowBlur = 40;
  const br = [[540, 120, 470, 260, 520, 420], [540, 120, 640, 230, 600, 390], [540, 120, 380, 170, 250, 190], [540, 120, 720, 140, 860, 200]];
  for (const [x0, y0, x1, y1, x2, y2] of br) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, clamp(p * 2)), lerp(y0, y1, clamp(p * 2))); if (p > 0.5) g.lineTo(lerp(x1, x2, clamp(p * 2 - 1)), lerp(y1, y2, clamp(p * 2 - 1))); g.stroke(); }
  g.restore(); glow(540, 120, 500 * clamp(p), '190,110,255', 0.6 * clamp(p)); };
const beam = (x, a) => { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; const q = g.createLinearGradient(x - 160, 0, x + 160, 0); q.addColorStop(0, 'rgba(160,90,255,0)'); q.addColorStop(0.5, `rgba(220,180,255,${0.55 * a})`); q.addColorStop(1, 'rgba(160,90,255,0)'); g.fillStyle = q; g.fillRect(x - 160, -400, 320, GY + 400); g.restore(); };
const confetti = (u, n = 90) => { for (let i = 0; i < n; i++) { const x = hash(i * 3.3) * 1080, y = ((hash(i * 7.1) * 2000 + u * (240 + hash(i) * 260)) % 2100) - 120; g.save(); g.translate(x + Math.sin(u * 3 + i) * 30, y); g.rotate(u * 4 + i); g.fillStyle = [WINE, GOLDL, '#ffffff', '#041e42'][i % 4]; g.fillRect(-9, -5, 18, 10); g.restore(); } };
const rewindFX = (u) => { g.save(); g.fillStyle = 'rgba(40,255,140,0.10)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const y = ((i * 230 - u * 900) % 2100 + 2100) % 2100; g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, y, W, 14); } g.restore(); };
const gauntletObj = (x, y, s, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); gauntletStones({ stones: 0.6 }); g.restore(); };
let TRX = 660, TRY = 520;
const buildShots = () => {
  const S = [];
  // 0 HOOK: Thanos and LeBron face to face at center court, stones glowing
  S.push((u, d) => { const z = lerp(1.0, 1.16, ease(u / d)) + 0.12 * clamp(1 - u / 0.5); g.save(); if (u < 0.35) shake(12); cam(z, 540, 1080); stage(u); glow(330, 900, 520, '170,90,255', 0.3 + 0.1 * Math.sin(T * 5)); thanos(320, P.stand, { angry: true, stones: 1 }); lbj(790, P.stand, { flip: true }); g.restore();
    const a = wt(0, /^what/, 0, 0.05), b = wt(0, /^thanos/, 0, 0.5), c = wt(0, /^(invaded|earth)/, 0, 1.0), e = wt(0, /^(twenty|2016)/, 0, 1.8);
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, 1330, W, 480); bigNum('WHAT IF', 540, 1450, 140, C.white, u - a + 0.2); bigNum('THANOS', 540, 1600, 140, PURP, u - b, { maxW: 980 }); bigNum('INVADED 2016?', 540, 1730, 100, GOLDL, u - c, { maxW: 980 }); shotFlash(u - e, 0.12, 0.3); });
  // 1 Game 7, 73-9 Warriors, tied 89-89
  S.push((u, d) => { const t73 = wt(1, /^seventy/, 0, 4.0), tT = wt(1, /^tied/, 0, 5.8); g.save(); cam(1.05, 560, 1100); stage(u); gsw(380, POSE.guard, {}); lbj(620, mixP(P.dribA, P.dribB, Math.abs(Math.sin(u * 5))), { flip: true, bspeed: 8 }); kyrie(980, P.stand, { flip: true }); gsw2(140, POSE.guard, {}); g.restore();
    board(89, 89, '1:50', clamp((u - 0.2) / 0.3)); bigNum('JUNE 19, 2016', 540, 330, 66, C.white, u - 0.1, { maxW: 980 }); bigNum('NBA FINALS · GAME 7', 540, 420, 66, GOLDL, u - 0.6, { maxW: 980 });
    bigNum('73-9 WARRIORS', 540, 540, 80, '#5d8bff', u - t73, { maxW: 980 }); if (u > tT) { flash(u, tT, 0.25, 0.1); bigNum('TIED 89-89', 540, 660, 110, RED, u - tT, { maxW: 980 }); } });
  // 2 the roof cracks, Thanos lands at center court, the gauntlet
  S.push((u, d) => { const tC = wt(2, /^cracks/, 0, 0.6), tL = wt(2, /^lands/, 0, 2.2), tG = wt(2, /^gauntlet/, 0, 4.4); const fall = clamp((u - tL + 0.5) / 0.5), landed = u >= tL;
    const zG = u < tG - 0.3 ? 1.0 : lerp(1.0, 1.9, ease((u - tG + 0.3) / 0.6)); g.save(); if (landed && u < tL + 0.35) shake(16); cam(zG, lerp(540, 640, clamp((u - tG + 0.3) / 0.6)), lerp(1000, 1130, clamp((u - tG + 0.3) / 0.6))); stage(u); roofCrack(clamp((u - tC) / 0.6)); beam(540, u > tC ? clamp((u - tC) / 0.4) * (landed ? clamp(1 - (u - tL) / 0.8) : 1) : 0);
    const knock = landed ? ease(clamp((u - tL) / 0.4)) : 0; gsw(240 - 140 * knock, mixP(POSE.guard, POSE.buckle, knock), {}); lbj(930 + 60 * knock, mixP(P.stand, POSE.guard, knock), { flip: true });
    if (u > tL - 0.5) { thanos(540, landed ? mixP(POSE.buckle, P.stand, ease(clamp((u - tL - 0.15) / 0.5))) : P.stand, { jump: landed ? 0 : (1 - fall) * 2200, stones: u > tG ? 1 : 0.4, stone: u > tG ? 5 : undefined, angry: true }); }
    if (landed && u < tL + 0.6) { g.save(); g.globalAlpha = 1 - (u - tL) / 0.6; g.strokeStyle = '#e8d4ff'; g.lineWidth = 12; g.beginPath(); g.ellipse(540, GY + 10, 200 + 700 * (u - tL), 40 + 120 * (u - tL), 0, 0, 7); g.stroke(); g.restore(); }
    g.restore(); shotFlash(u - tL, 0.12, 0.6); if (u > tL) bigNum('THANOS', 540, 300, 150, PURP, u - tL, { maxW: 980 }); if (u > tG) bigNum('INFINITY GAUNTLET', 540, 450, 84, GOLDL, u - tG, { maxW: 980 }); });
  // 3 raises his hand: half the arena is about to disappear
  S.push((u, d) => { const tR = wt(3, /^raises/, 0, 0.2), tH = wt(3, /^half/, 0, 1.6); const r = ease(clamp((u - tR) / 0.5)); g.save(); cam(lerp(0.92, 1.0, u / d), 540, 1080); stage(u, { dust: clamp((u - tH) / 2.0) * 0.6 });
    thanos(380, mixP(P.stand, POSE_RAISE, r), { angry: true, stones: 1, stone: r > 0.9 ? 1 : undefined });
    { const fd = 1 - clamp((u - tH - 0.5) / 1.0); if (fd > 0) { g.save(); g.globalAlpha = fd; gsw(820, P.stand, { flip: true, k: 1.0 }); g.restore(); } sparks(800, 1050, (u - tH - 0.5) / 1.6, 46, '190,120,255'); }
    g.restore(); glow(500, 500, 600, '170,90,255', 0.25 * r);
    const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(70,0,90,${0.55 * r})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    bigNum('HALF THE ARENA', 540, 1250, 104, C.white, u - tH, { maxW: 980 }); bigNum('GONE.', 540, 1400, 140, RED, u - tH - 0.5, { maxW: 980 }); bubble("I DON'T FEEL SO GOOD...", 640, 560, 46, u - tH - 0.7, '#111111'); });
  // 4 LeBron walks up: "You want this court? Go through me."
  S.push((u, d) => { const tN = wt(4, /^lebron/, 0, 1.6), tY = wt(4, /^inevitable/, 0, 3.4) - 0.4, tG = wt(4, /^(was|is)/, 0, 5.2) - 0.3; const wk = clamp(u / Math.max(0.5, tY - 0.2)); const lx = lerp(1100, 700, ease(wk));
    g.save(); cam(lerp(1.0, 1.25, ease(clamp((u - tY) / 0.8))), lerp(540, 560, clamp((u - tY) / 0.8)), 1050); stage(u); thanos(360, P.stand, { stones: 1, angry: true }); lbj(lx, wk < 1 ? mixP(P.stand, walk(u, 7), 0.35) : P.stand, { flip: true, serious: true }); g.restore();
    bigNum('LEBRON JAMES', 540, 300, 120, GOLDL, u - tN, { maxW: 980 }); bubble('I AM INEVITABLE.', 420, 470, 62, u - tY, PURP); if (u > tG) bubble('SO WAS 3-1.', 680, 650, 84, u - tG, RED); });
  // 5 Thanos laughs, Power Stone blast, LeBron posts him up
  S.push((u, d) => { const tP = wt(5, /^power/, 0, 1.2), tPo = wt(5, /^posts/, 0, 2.9); const push = ease(clamp((u - tPo) / 0.9)); const blast = u > tP && u < tPo - 0.1;
    g.save(); if (blast) shake(6); cam(1.12, 540, 1050); stage(u); const tx = 330 - 160 * push;
    thanos(tx, u < tP ? P.stand : u < tPo ? POSE_FWD : P.stand, { smile: u < tP, shock: u > tPo, stones: 1, stone: blast ? 0 : undefined });
    if (blast) { g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(180,90,255,${0.5 - k * 0.12})`; g.lineWidth = 60 - k * 18; g.beginPath(); g.moveTo(tx + 230, 820); for (let j = 1; j <= 8; j++) g.lineTo(tx + 230 + j * 55, 820 + Math.sin(T * 40 + j * 2 + k) * 22 + j * 8); g.stroke(); } g.restore(); }
    if (u < tPo) lbj(800, blast ? POSE_CROSS : P.stand, { flip: true, serious: true }); else lbj(lerp(800, 560, push), mixP(P.dribA, P.dribB, Math.abs(Math.sin(u * 6))), { bspeed: 9 });
    g.restore(); if (u < tP) bigNum('HA HA HA', 300, 450, 90, PURP, u - 0.1); bigNum('POWER STONE', 540, 300, 110, PURP, u - tP, { maxW: 980 }); if (u > tPo) { bigNum('POSTED UP.', 540, 460, 130, GOLDL, u - tPo, { maxW: 980 }); } });
  // 6 Time Stone: rewind to Game 5 (LeBron scored 41 in games 5 and 6), "bad idea"
  S.push((u, d) => { const tF = wt(6, /^five/, 0, 2.2), t41 = wt(6, /^forty/, 0, 3.4), tB = wt(6, /^bad/, 0, 5.0); const rw = u < tF + 0.2; const ck = rw ? 110 + Math.floor(u * 40) : 110; const cs = `${Math.floor(ck / 60)}:${String(ck % 60).padStart(2, '0')}`;
    g.save(); cam(1.1, 540, 1060); stage(u); thanos(360, rw ? POSE_RAISE : P.stand, { stones: 1, stone: rw ? 4 : undefined, shock: !rw }); lbj(780, rw ? P.stand : u > t41 ? P.flex : P.stand, { flip: true, smile: u > t41 }); g.restore();
    if (rw) { rewindFX(u); txt('◀◀ REWIND', 540, 470, 96, '#3dff9a', { stroke: 14 }); }
    board(rw ? 89 - Math.floor(u * 6) % 10 : 112, rw ? 89 - Math.floor(u * 7) % 10 : 97, rw ? cs : '0:00', 1, { clockCol: rw ? '#3dff9a' : '#ffffff', label: rw ? 'REWINDING...' : 'GAME 5 · FINAL' });
    bigNum('TIME STONE', 540, 330, 100, '#3dff9a', u - 0.1, { maxW: 980 }); if (!rw) bigNum('GAME 5', 540, 470, 120, C.white, u - tF - 0.2, { maxW: 980 });
    bigNum('LEBRON: 41 PTS', 540, 620, 96, GOLDL, u - t41, { maxW: 980 }); bigNum('BAD IDEA.', 540, 770, 130, RED, u - tB, { maxW: 980 }); });
  // 7 THE CHASE-DOWN BLOCK: Thanos winds up the snap facing away; LeBron sprints the length of the floor from behind and pins it (real call: "Oh, blocked by James!")
  S.push((u, d) => { const tS = wt(7, /^snap/, 0, 1.0), tR = wt(7, /^sprints/, 0, 1.8), tBl = LINES[7].bk - LINES[7].s, tOh = tBl - 0.78; const TX = 640;
    const hit = u >= tBl, lp = tBl - 0.45, up = u > lp ? Math.sin(clamp((u - lp) / 0.9) * Math.PI) : 0; const run = clamp((u - tR + 0.1) / (lp - tR + 0.1));
    const lx = u < lp ? lerp(-1100, TX - 420, run) : lerp(TX - 420, TX - 300, clamp((u - lp) / 0.45)) - (hit ? 260 * Math.min(1, u - tBl) : 0);
    const wind = mixP(P.stand, POSE_WIND, ease(clamp((u - tS + 0.3) / 0.6)));
    const zz = u < tR ? lerp(1.05, 1.15, u / tR) : u < lp ? lerp(0.62, 0.7, run) : lerp(0.7, 1.0, ease(clamp((u - lp) / 0.4))); const fx = u < tR ? TX - 60 : u < lp ? lerp(-100, TX - 260, run) : TX - 260; const fy = u < tR ? 1000 : u < lp ? 1050 : lerp(1050, 800, ease(clamp((u - lp) / 0.4)));
    g.save(); if (hit && u < tBl + 0.3) shake(14); cam(zz, fx, fy); stage(u, { cx: 100, floorW: 4600 });
    thanos(TX, hit ? mixP(POSE_WIND, P.stand, ease(clamp((u - tBl) / 0.4))) : wind, { angry: !hit, shock: hit, noGauntlet: hit, stones: 1, stone: u > tS && !hit ? 5 : undefined });
    const pose = u < lp ? walk(u, 15) : POSE_LEAP; const draw = (i) => lbj(lx - i * 90, pose, { jump: 400 * up, serious: true });
    if (u > tR - 0.2) { if (u < lp) ghost(draw, 5); else draw(0); }
    if (hit) { const k = u - tBl; gauntletObj(TX - 170 + 700 * k, GY - 1230 - 900 * k + 650 * k * k, 2.4, k * 14); }
    g.restore(); if (u > tR && u < lp) speedLines(540, 960, 0.45, 80);
    shotFlash(u - tBl, 0.15, 0.7); if (u < lp) bigNum('THE SNAP', 540, 320, 120, PURP, u - tS, { maxW: 980 }); if (u > tR && u < lp) bigNum('CHASE-DOWN', 540, 460, 120, GOLDL, u - Math.max(tR + 0.4, tOh), { maxW: 980 });
    if (hit) { bigNum('BLOCKED', 540, 1180, 160, GOLDL, u - tBl, { maxW: 980, glow: GOLDL }); bigNum('BY JAMES!', 540, 1330, 120, C.white, u - tBl - 0.25, { maxW: 980 }); } });
  // 8 the gauntlet flies into the crowd; Kyrie vs Curry: THE SHOT (real call: "Irving puts it up ... Kyrie Irving from downtown"). No dribble move.
  S.push((u, d) => { const tK = 1.7; const kc = LINES[8].kc - LINES[8].s, tRel = kc + 2.35, tIn = kc + 3.2, tDt = kc + 4.8; const HX = 960, rim = [HX - 240 * 0.78, GY - 1300 * 0.78];
    if (u < tK) { const k = clamp(u / tK); g.save(); cam(1.0, 540, 1000); stage(u); thanos(300, P.stand, { shock: true, noGauntlet: true }); gauntletObj(lerp(420, 1050, k), lerp(1000, 900, k) - Math.sin(k * Math.PI) * 380, 3.0, k * 12); g.restore(); bigNum('INTO THE CROWD', 540, 330, 100, C.white, u - 0.1, { maxW: 980 }); return; }
    const made = u >= tIn, bf = clamp((u - tRel) / (tIn - tRel));
    const kx = 200 - 60 * ease(clamp((u - (tRel - 0.75)) / 0.3)); const dribble = u < tRel - 0.5;
    const kp = dribble ? mixP(P.dribA, P.dribB, Math.abs(Math.sin(u * 7))) : u < tRel ? mixP(P.dribB, P.load, ease((u - tRel + 0.5) / 0.5)) : mixP(P.shoot, P.follow, clamp((u - tRel) / 0.5));
    const up = mixP(POSE.guard, { lean: 0.05, sh: [-0.4, 2.95], el: [0, 0.05], hip: [-0.1, 0.1], kn: [-0.1, -0.1], head: 0 }, ease(clamp((u - (tRel - 0.35)) / 0.3)));
    g.save(); if (made && u < tIn + 0.25) shake(7); cam(0.9, 560, 1000); stage(u); g.save(); g.translate(HX, 0); hoop(0, GY, 0.78, made ? 9 - Math.min(9, (u - tIn) * 30) : 9); g.restore();
    gsw2(380 + (made ? 50 * ease(clamp((u - tIn) / 0.5)) : 0), made ? mixP(up, POSE.buckle, ease(clamp((u - tIn) / 0.4))) : up, { flip: true, jump: 55 * Math.sin(clamp((u - (tRel - 0.25)) / 0.8) * Math.PI) });
    kyrie(kx, kp, { holdBall: !dribble && u < tRel, noBall: u >= tRel, bspeed: 8, jump: u < tRel - 0.25 ? 0 : 75 * Math.sin(clamp((u - tRel + 0.25) / 0.8) * Math.PI), smile: made });
    if (u >= tRel && !made) { const bx = lerp(kx + 70, rim[0], bf), by = lerp(GY - 820, rim[1] - 20, bf) - Math.sin(bf * Math.PI) * 300; ball(bx, by, 36, T * 8); } else if (made) ball(rim[0], Math.min(GY - 36, rim[1] + (u - tIn) * 900), 36, 0);
    lbj(600, made ? P.flex : P.stand, { flip: true, smile: made }); g.restore();
    board(made ? 92 : 89, 89, `0:${(53.6 - 0.5 * clamp(u - kc, 0, 2)).toFixed(1)}`, 1, { label: 'GAME 7 · 4TH' });
    if (!made) bigNum('KYRIE vs CURRY', 540, 1700, 90, C.white, u - tK, { maxW: 980 });
    if (made) { flash(u, tIn, 0.4, 0.14); bigNum('BANG!', 540, 330, 190, RED, u - tIn, { maxW: 980, glow: RED }); } if (u > tDt) bigNum('FROM DOWNTOWN', 540, 520, 100, GOLDL, u - tDt, { maxW: 980, glow: GOLDL }); });
  // 9 the gauntlet lands on a Cleveland kid: SNAP -> everyone who said "not clutch" turns to dust
  S.push((u, d) => { const tK = wt(9, /^(kid|cleveland)/, 0, 1.4), tS = wt(9, /^snaps/, 0, 2.6); const HT = [['"NOT CLUTCH"', 250, 650, 0.2], ['"OVERRATED"', 810, 570, 0.5], ["\"CAN'T WIN IN THE FINALS\"", 520, 790, 0.8]];
    const raise = ease(clamp((u - (tS - 0.5)) / 0.4)); g.save(); cam(1.45, 540, 1200); stage(u, { dust: clamp((u - tS) / 0.9) });
    player(540, GY, 0.6, mixP(P.stand, POSE_RAISE, raise), { look: LOOK.kid, smile: true }); g.restore();
    glow(560, 880, 200 + 400 * raise, '170,90,255', 0.4 * raise); if (u > tS) { sparks(300, 900, (u - tS) / 1.4, 60, '190,120,255'); sparks(780, 860, (u - tS - 0.1) / 1.4, 60, '190,120,255'); }
    for (const [t, x, y, t0] of HT) { if (u < tS + 0.12) bubble(t, x, y, 40, u - t0, '#111111'); else sparks(x, y, (u - tS - 0.1) / 1.0, 34, '190,120,255'); }
    if (u < tS) { bigNum('THE GAUNTLET LANDS', 540, 280, 92, C.white, u - 0.1, { maxW: 980 }); bigNum('ON A CLEVELAND KID', 540, 390, 92, GOLDL, u - tK, { maxW: 980 }); }
    shotFlash(u - tS, 0.2, 0.7); if (u > tS) { bigNum('SNAP.', 540, 330, 190, PURP, u - tS, { maxW: 980, glow: PURP }); bigNum('NOT CLUTCH? GONE.', 540, 500, 84, RED, u - tS - 0.7, { maxW: 980 }); } });
  // 10 Thanos asks for an autograph -> Cleveland waited 52 years -> no match for the Chosen One
  S.push((u, d) => { const tA = wt(10, /^autograph/, 0, 1.4), tF = wt(10, /^(fifty|52)/, 0, 2.6), tM = wt(10, /^match/, 0, 5.0), tC = wt(10, /^chosen/, 0, 5.9);
    if (u < tF - 0.15) { g.save(); cam(1.15, 540, 1080); stage(u);
      g.fillStyle = '#3b1420'; g.fillRect(80, GY - 330, 560, 40); g.fillStyle = '#25101a'; g.fillRect(110, GY - 290, 24, 290); g.fillRect(590, GY - 290, 24, 290);
      thanos(300, u > tA - 0.5 ? POSE_GIVE : POSE_SIT, { jump: -265, smile: u > tA, noGauntlet: true, holdBall: u > tA - 0.5 }); lbj(820, u > tA ? POSE_FWD : P.stand, { flip: true, smile: u > tA }); g.restore();
      bigNum('THE BENCH', 540, 330, 100, C.white, u - 0.1, { maxW: 980 }); bubble('CAN I GET AN AUTOGRAPH?', 540, 520, 54, u - tA + 0.6, PURP); return; }
    g.save(); cam(lerp(1.0, 1.12, u / d), 560, 1060); stage(u); glow(700, 800, 600, '253,185,39', 0.3); thanos(230, P.stand, { smile: true, noGauntlet: true, holdBall: true }); lbj(760, POSE_TROPHY, { flip: true, smile: true }); trophy(TRX, TRY, 1.1, 1); g.restore(); confetti(u);
    const tE = (LINES[10].e - LINES[10].s) + 0.1;
    if (u > tE) { const k = ease(clamp((u - tE) / 0.45)); g.fillStyle = `rgba(10,6,24,${k})`; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = k; cam(1.16, 540, 1080); stage(u); glow(330, 900, 520, '170,90,255', 0.35); thanos(320, P.stand, { angry: true, stones: 1 }); lbj(790, P.stand, { flip: true, serious: true }); g.restore();
      g.fillStyle = `rgba(0,0,0,${0.38 * k})`; g.fillRect(0, 150, W, 560); bigNum('WHO WINS THE REMATCH?', 540, 290, 84, C.white, u - tE - 0.1, { maxW: 980 }); bigNum('LEBRON', 540, 440, 130, GOLDL, u - tE - 0.35, { maxW: 980, glow: GOLDL }); bigNum('OR THANOS?', 540, 580, 110, PURP, u - tE - 0.55, { maxW: 980, glow: PURP });
      bigNum('COMMENT BELOW', 540, 730, 78, RED, u - tE - 0.9, { maxW: 980 }); bigNum('FOLLOW FOR A NEW WHAT-IF DAILY', 540, 1690, 54, C.white, u - tE - 0.7, { maxW: 980 }); return; }
    if (u < tM - 0.15) { bigNum('52 YEARS', 540, 300, 150, WINE_L, u - tF + 0.2, { maxW: 980 }); bigNum('OF WAITING', 540, 440, 100, C.white, u - tF - 0.2, { maxW: 980 }); } else { bigNum('NO MATCH', 540, 300, 140, C.white, u - tM + 0.1, { maxW: 980 }); bigNum('FOR THE CHOSEN ONE', 540, 440, 90, GOLDL, u - tC, { maxW: 980, glow: GOLDL });
      g.save(); const sk = ease(clamp((u - tM - 0.5) / 0.4)); g.globalAlpha = sk; g.fillStyle = 'rgba(8,6,20,0.82)'; rrect(120, 1240, 840, 250, 26); g.fill(); g.strokeStyle = GOLDL; g.lineWidth = 5; rrect(120, 1240, 840, 250, 26); g.stroke(); g.restore();
      bigNum('GAME 7 · FINALS MVP', 540, 1320, 52, GOLDL, u - tM - 0.5, { maxW: 780 }); bigNum('27 PTS · 11 REB · 11 AST', 540, 1430, 66, C.white, u - tM - 0.6, { maxW: 780 }); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
