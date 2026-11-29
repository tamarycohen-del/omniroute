// ---------- What if Derrick Rose never got injured? — shots (each voice line = one shot; times come from lines.json / words.json) ----------
let LINES = [], SH = [], CLIPS = [];
const GY = 1500, SRO = 0.8 * 74 / 83;                       // Rose is 6'2" (rig is 6'11" at 0.8)
const RED = '#ff3b4a', GOLDL = '#fdb927', VIO = '#9b6bff', HEATC = '#d4143a';
const ss = (i) => (i === 0 ? 0 : LINES[i].s);
const wt = (i, re, nth = 0, dflt = 0) => { const a = LINES[i].s - 0.05, b = LINES[i + 1] ? LINES[i + 1].s : 1e9; const ri = new RegExp(re.source, 'i'); const m = WORDS.filter((w) => w.s >= a && w.s < b && ri.test(w.w)); const x = m[nth < 0 ? m.length + nth : nth]; return x ? x.s - ss(i) : dflt; };
const rose = (x, pose, o = {}) => player(x, GY, SRO * (o.k || 1), pose, { look: LOOK.rose, ...o });
const roseW = (x, pose, o = {}) => player(x, GY, SRO * (o.k || 1), pose, { look: LOOK.roseW, ...o });
const noah = (x, pose, o = {}) => player(x, GY, 0.8 * (o.k || 1), pose, { look: LOOK.noah, ...o });
const defp = (x, pose, o = {}) => player(x, GY, 0.8 * 84 / 83 * (o.k || 1), pose, { look: LOOK.def, ...o });
const arena = (k = 0, floorW = 1900) => { nebula(-k * 30, 0); glow(540, 900, 1000, '150,110,255', 0.2); glow(180, 1300, 600, '255,60,80', 0.16); glow(900, 1300, 600, '253,185,39', 0.08); court(540, GY + 60, floorW); };
const crowdBand = () => { g.fillStyle = '#0b0714'; g.fillRect(-1500, 840, 4200, 310); for (let i = 0; i < 420; i++) { const x = -1400 + hash(i * 3 + 1) * 3900, y = 860 + hash(i * 7 + 2) * 270, c = hash(i * 11 + 3); g.fillStyle = c < 0.35 ? 'rgba(196,18,47,0.55)' : c < 0.6 ? 'rgba(240,240,245,0.5)' : 'rgba(80,60,120,0.7)'; g.beginPath(); g.arc(x, y, 9 + hash(i + 5) * 9, 0, 7); g.fill(); } g.fillStyle = 'rgba(8,4,16,0.35)'; g.fillRect(-1500, 840, 4200, 310); };
const bigNum = (s, x, y, size, col, u, o = {}) => { if (u <= 0) return; const k = back(u / 0.3); g.save(); g.translate(x, y); g.scale(lerp(1.8, 1, clamp(k)), lerp(1.8, 1, clamp(k))); g.globalAlpha = clamp(u / 0.1); txt(s, 0, 0, size, col, { glow: col, ...o }); g.restore(); };
const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); };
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
const lbj = (x, pose, o = {}) => player(x, GY, 0.8 * 81 / 83 * (o.k || 1), pose, { look: LOOK.lebron, ...o });
const POSE_SAD = { lean: 0.22, sh: [0.12, 0.08], el: [0.15, 0.1], hip: [0.05, 0.0], kn: [-0.08, -0.1], head: 0.5 };
const flash = (u, t0, a = 0.4, len = 0.1) => { if (u > t0 && u < t0 + len) { g.fillStyle = `rgba(255,255,255,${a * (1 - (u - t0) / len)})`; g.fillRect(0, 0, W, H); } };
const dark = () => { g.fillStyle = '#04030c'; g.fillRect(0, 0, W, H); };
const cross = (x, y0, y1) => { g.save(); g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 80, y0); g.lineTo(x + 80, y1); g.moveTo(x + 80, y0); g.lineTo(x - 80, y1); g.stroke(); g.restore(); };
const HXL = 130, rimL = () => [HXL + 240 * 0.78, GY - 1300 * 0.78];
const hoopL = (net = 9) => { g.save(); g.translate(HXL, 0); g.scale(-1, 1); hoop(0, GY, 0.78, net); g.restore(); };
const POSE = { fade: { ...P.shoot, lean: -0.3, hip: [0.3, 0.0], kn: [-0.2, -0.35] }, guard: { lean: 0.05, sh: [-1.7, 1.7], el: [-1.0, 1.0], hip: [-0.3, 0.3], kn: [-0.5, -0.5], head: 0 }, slide: { lean: 0.1, sh: [-1.9, 1.9], el: [-0.8, 0.8], hip: [-0.45, 0.5], kn: [-0.6, -0.4], head: 0 },
  plant: { lean: 0.04, sh: [-0.7, 0.5], el: [-0.6, 0.4], hip: [0.4, -0.2], kn: [-0.4, -0.5], head: 0 }, buckle: { lean: 0.28, sh: [-0.5, 0.9], el: [-0.5, 0.4], hip: [0.2, -0.1], kn: [-0.2, -1.35], head: 0.15 } };
const POSE_LIE = { lean: 0.1, sh: [3.25, 3.15], el: [0, -0.05], hip: [0.3, 0.15], kn: [-1.0, -0.3], head: 0.25 };
const POSE_DOWN = { lean: 0.15, sh: [0.05, 0.12], el: [0.1, 0.2], hip: [0.3, 0.15], kn: [-1.1, -0.4], head: 0.1 }, POSE_HANDS = { lean: 0.1, sh: [2.5, 2.8], el: [-2.0, -2.2], hip: [0.3, 0.15], kn: [-1.1, -0.4], head: 0.1 };

const mvpTrophy = (x, y, s, a = 1) => { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#121216'; g.strokeStyle = '#000'; g.lineWidth = 5; g.fillRect(-85, -120, 170, 120); g.strokeRect(-85, -120, 170, 120); g.fillStyle = '#1b1b22'; g.fillRect(-100, -22, 200, 22); g.fillStyle = '#c9ccd3'; g.fillRect(-60, -70, 120, 30); g.fillStyle = '#7b7f8a'; g.fillRect(-48, -60, 96, 5); g.fillRect(-48, -50, 70, 5);
  const q = g.createLinearGradient(-60, -440, 60, -130); q.addColorStop(0, '#e0a56a'); q.addColorStop(0.5, '#a8662f'); q.addColorStop(1, '#5e3414'); g.fillStyle = q; g.strokeStyle = '#3a1f0a'; g.lineWidth = 5; g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.arc(14, -428, 22, 0, 7); g.fill(); g.stroke();
  const lim = (x0, y0, x1, y1, w) => { g.lineWidth = w + 7; g.strokeStyle = '#3a1f0a'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.lineWidth = w; g.strokeStyle = q; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  lim(-26, -216, -58, -132, 26); lim(18, -222, 38, -132, 26);
  lim(4, -384, -4, -250, 46);
  lim(2, -366, -34, -312, 16); lim(-34, -312, -6, -276, 14);
  lim(14, -366, 62, -338, 16); lim(62, -338, 66, -292, 14);
  g.fillStyle = '#c47a35'; g.strokeStyle = '#3a1f0a'; g.lineWidth = 4; g.beginPath(); g.arc(64, -270, 26, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(38, -270); g.lineTo(90, -270); g.moveTo(64, -296); g.lineTo(64, -244); g.stroke(); g.restore(); };
const sparks = (x, y, t, n = 18, col = '255,214,90') => { if (t < 0 || t > 1) return; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = hash(i * 5 + 1) * 6.283, r = (60 + hash(i + 9) * 340) * ease(t); g.fillStyle = `rgba(${col},${1 - t})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + 120 * t * t, 7 * (1 - t) + 2, 0, 7); g.fill(); } g.restore(); };
const buildShots = () => {
  const S = [];
  // 0 HOOK: the real play recreated 1:1 (dribble, crossover, drive, jump stop, rises with the ball overhead, lands, the knee gives out, he goes down and lies on his side, one arm stretched out); the REAL announcer starts as he hits the floor
  const injury = (u, d, hook) => { const tDr = 0.9, tJs = 1.7, tUp = 1.88, tLand = 2.5, tFall = 2.62, tFl = 3.3;
    const px = u < tDr ? 960 + 10 * Math.sin(u * 5) : u < tJs ? lerp(960, 720, ease((u - tDr) / (tJs - tDr))) : 720;
    const hop = u >= tJs && u < tJs + 0.18 ? Math.sin(((u - tJs) / 0.18) * Math.PI) * 0.5 : 0, jmp = u >= tUp && u < tLand ? Math.sin(clamp((u - tUp) / (tLand - tUp)) * Math.PI) : 0, buck = ease(clamp((u - tLand) / 0.14)), fall = ease(clamp((u - tFall) / 0.7));
    const lift = (u >= tUp && u < tLand ? 1 : 0);
    const dx = (u < tDr ? px - 170 + 14 * Math.sin(u * 4) : px - 230) - 430 * ease(clamp((u - tLand) / 0.9)); const nx = u < tLand ? 330 : lerp(330, 90, ease((u - tLand) / 0.9));
    const zoom = u < tFall ? lerp(1.0, 1.1, ease(u / tFall)) : lerp(1.1, 1.45, ease(clamp((u - tFall) / (d - tFall)))); const fxc = u < tFall ? lerp(640, 640, 0) : lerp(640, px - 120, ease(clamp((u - tFall) / 1.0)));
    g.save(); if (u >= tLand && u < tLand + 0.25) shake(9); cam(zoom, fxc, 1100); arena(u); crowdBand(); court(540, GY + 60, 1900); hoopL(9);
    noah(nx, u < tLand ? POSE.guard : P.stand, { k: 1 }); defp(dx, u < tDr ? POSE.slide : u < tLand ? mixP(POSE.slide, POSE.guard, ease((u - tDr) / 0.8)) : P.stand, { jump: u >= tUp && u < tLand ? 50 * jmp : 0 });
    let pose = u < tDr ? mixP(P.dribA, P.dribB, Math.abs(Math.sin(u * 5))) : u < tJs ? mixP(P.drive, P.dribA, 0.2) : u < tUp ? POSE.plant : u < tLand ? mixP(POSE.plant, { ...P.shoot, lean: -0.12 }, ease((u - tUp) / 0.22)) : mixP({ ...P.shoot, lean: -0.12 }, POSE.buckle, buck);
    const dr = (i) => roseW(px + i * 55, pose, { flip: true, k: 1.05, jump: 60 * hop + 170 * jmp, bspeed: 8, holdBall: u >= tJs && u < tLand + 0.12, noBall: u >= tLand + 0.12 });
    if (u < tFall) { if (u > tDr && u < tJs) ghost(dr, 3); else dr(0); }
    else { const pose2 = mixP(mixP(POSE.buckle, POSE_DOWN, ease(clamp((u - tFall) / 0.35))), POSE_LIE, ease(clamp((u - tFall - 0.25) / 0.5))); g.save(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(px - 20 * fall, GY + 8, 90 + 260 * fall, 16, 0, 0, 7); g.fill(); g.restore(); g.save(); g.translate(px + 300 * fall, GY); g.rotate(-fall * 1.45); g.translate(-px, -GY); roseW(px, pose2, { flip: true, k: 1.05, noBall: true, noShadow: true }); g.restore(); }
    if (u >= tLand + 0.12) { const k = u - tLand - 0.12; ball(px - 40 + 420 * ease(clamp(k / 1.2)), Math.min(GY - 36, GY - 700 + 640 * ease(clamp(k / 0.4)) - 90 * Math.abs(Math.sin(k * 7)) * clamp((k - 0.4) * 2) * (1 - clamp(k / 1.2))), 36, T * 8); }
    g.restore(); if (u >= tLand) { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(120,0,20,${0.5 * clamp((u - tLand) / 0.6)})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
    if (hook) { txt('APRIL 28, 2012 · GAME 1', 540, 150, 54, '#ffffff', { stroke: 10, maxW: 980 }); const a = wt(0, /^what/, 0, 0.05), b = wt(0, /^derrick/, 0, 0.5), c = wt(0, /^(never|got)/, 0, 1.3); bigNum('WHAT IF', 540, 300, 150, C.white, u - a + 0.2); bigNum('DERRICK ROSE', 540, 420, 100, RED, u - b, { maxW: 980 }); bigNum('NEVER GOT INJURED?', 540, 520, 84, GOLDL, u - c, { maxW: 980 }); } };
  S.push((u, d) => injury(u, d, true));
  // 1 youngest MVP ever, 22
  S.push((u, d) => { const tY = wt(1, /^mvp/, 0, 1.6) - 0.2, tA = wt(1, /^(22|twenty)/, -1, 4.0); g.save(); cam(1.0, 540, 1100); arena(u); glow(540, 900, 600, '253,185,39', 0.2); rose(540, mixP(P.stand, P.flex, ease((u - 0.4) / 0.6)), { k: 1.0 }); mvpTrophy(190, 1500, 1.35, clamp((u - tY) / 0.3)); g.restore();
    bigNum('BEFORE THAT NIGHT…', 540, 240, 66, C.white, u - 0.2, { maxW: 980 }); bigNum('YOUNGEST MVP EVER', 540, 380, 96, GOLDL, u - tY, { maxW: 980 }); bigNum(String(Math.round(lerp(0, 22, ease((u - tA) / 0.7)))), 540, 560, 190, GOLDL, u - tA); bigNum('YEARS OLD', 540, 650, 56, C.white, u - tA - 0.2); sparks(190, 1150, (u - tY) / 0.8, 16); bigNum('MVP', 190, 700, 90, GOLDL, u - tY - 0.1); });
  // 2 resume cards
  S.push((u, d) => { const t = [wt(2, /^number/, 0, 0.1), wt(2, /^rookie/, 0, 1.2), wt(2, /^(62|sixty)/, 0, 2.4), wt(2, /^top/, 0, 3.4)]; g.save(); cam(1.0, 540, 1100); arena(u); rose(300, mixP(P.dribA, P.dribB, Math.abs(Math.sin(T * 5))), { k: 1.0, bspeed: 7 }); g.restore();
    const cards = [['2008', '#1 PICK'], ['2009', 'ROOKIE OF THE YEAR'], ['2011', '62 WINS'], ['2011–12', '#1 SEED IN THE EAST']]; cards.forEach(([a, b], i) => { const k = back((u - t[i]) / 0.3); if (u < t[i]) return; g.save(); g.translate(0, 230 + i * 170); g.globalAlpha = clamp((u - t[i]) / 0.12); g.translate(lerp(900, 0, clamp(k)), 0); g.fillStyle = 'rgba(8,8,26,0.88)'; rrect(110, 0, 860, 140, 22); g.fill(); g.strokeStyle = i === 3 ? '#7fe7ff' : GOLDL; g.lineWidth = 5; g.stroke(); txt(a, 270, 95, 56, GOLDL, { stroke: 8, maxW: 250 }); txt(b, 650, 95, 46, C.white, { stroke: 8, maxW: 520 }); g.restore(); }); });
  // 3 he went down; LeBron celebrates the 2012 and 2013 titles on the court
  S.push((u, d) => { const tD = wt(3, /^down/, 0, 0.3), tH = wt(3, /^miami/, 0, 1.4), tY = wt(3, /^(next|two)/, 0, 2.4), tL = wt(3, /^lebron/, 0, 3.4); const c1 = u >= tY, c2 = u >= tY + 0.5;
    g.save(); if ((u > tY && u < tY + 0.25) || (u > tY + 0.5 && u < tY + 0.75)) shake(10); cam(1.0, 540, 950); arena(u);
    g.save(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(440, GY + 8, 330, 16, 0, 0, 7); g.fill(); g.translate(440 + 300, GY); g.rotate(-1.45); g.translate(-440, -GY); roseW(440, POSE_LIE, { flip: true, k: 1.05, noBall: true, noShadow: true }); g.restore();
    const bob = (t0) => 20 * Math.abs(Math.sin((u - t0) * 6)) * clamp((u - t0) / 0.15);
    lbj(880, c1 ? mixP(P.stand, P.flex, ease((u - tY) / 0.2)) : P.stand, { k: 1.0, jump: c1 ? bob(tY) : 0 });
    if (c1) trophy(780, lerp(300, 600, ease(clamp((u - tY) / 0.25))) - bob(tY), 1.0, 1); if (c2) trophy(980, lerp(300, 600, ease(clamp((u - tY - 0.5) / 0.25))) - bob(tY + 0.5), 1.0, 1);
    g.restore(); sparks(880, 620, (u - tY) / 1.0, 30, '255,60,80'); sparks(880, 620, (u - tY - 0.5) / 1.0, 30);
    bigNum('HE WENT DOWN.', 540, 200, 96, RED, u - tD, { maxW: 980 }); bigNum('MIAMI HEAT', 540, 330, 130, HEATC, u - tH, { maxW: 980 }); bigNum('2012', 770, 470, 52, C.white, u - tY - 0.1); bigNum('2013', 990, 470, 52, C.white, u - tY - 0.6);
    bigNum("LEBRON'S FIRST 2 RINGS", 540, 1690, 76, GOLDL, u - tL, { maxW: 980 }); flash(u, tH, 0.3, 0.12); });
  // 4 rewind: what if Rose stays healthy
  S.push((u, d) => { const tR = wt(4, /^rewind/, 0, 0.1), tW = wt(4, /^what/, 0, 1.2), tC = wt(4, /^chicago/, 0, 3.4), tM = wt(4, /^miami/, 0, 4.4); g.save(); cam(lerp(1.0, 1.1, ease(u / d)), 540, 1150); arena(u); glow(540, 1000, 600, '253,185,39', 0.3); rose(540, mixP(P.dribA, P.dribB, Math.abs(Math.sin(T * 5))), { k: 1.0, bspeed: 7 }); g.restore(); speedLines(540, 1000, 0.12 * (u > tR && u < tR + 0.9 ? 1 : 0), 40);
    bigNum('⏪ REWIND', 540, 240, 100, C.white, u - tR, { maxW: 980 }); bigNum('WHAT IF', 540, 400, 170, C.white, u - tW); bigNum('ROSE STAYS HEALTHY?', 540, 540, 88, GOLDL, u - tW - 0.5, { maxW: 980 }); bigNum('BULLS  vs  HEAT · 2012', 540, 700, 62, RED, u - tC, { maxW: 980 }); });
  // 5 rings flip: Rose takes 2012 and 2013 from LeBron (4 -> 3 -> 2): Rose celebrates with the trophy, LeBron sad on the side
  S.push((u, d) => { const tC = wt(5, /^chicago/, 0, 0.1), tG1 = wt(5, /^gone/, 0, 2.6), tT = wt(5, /^(20|2013|twenty)/, -1, 3.4), tB = wt(5, /^bulls/, 0, 4.2), tG2 = wt(5, /^gone/, 1, 5.8);
    const c1 = u >= tG1, c2 = u >= tG2; const fly = (t0, t1, x0, x1, y0, y1) => { const k = clamp((u - t0) / (t1 - t0)); return [lerp(x0, x1, ease(k)), lerp(y0, y1, ease(k)) - Math.sin(k * Math.PI) * 170]; };
    g.save(); if ((u > tG1 && u < tG1 + 0.3) || (u > tG2 && u < tG2 + 0.3)) shake(12); cam(1.0, 540, 950); arena(u);
    const bob = (t0) => 22 * Math.abs(Math.sin((u - t0) * 6)) * clamp((u - t0) / 0.15);
    rose(300, !c1 ? P.stand : mixP(P.stand, P.flex, ease((u - tG1) / 0.2)), { k: 1.15, jump: c1 ? bob(tG1) : 0 });
    lbj(820, !c1 ? P.stand : mixP(P.stand, POSE_SAD, ease((u - (c2 ? tG2 : tG1)) / 0.4 + (c2 ? 1 : 0))), { flip: true, k: 1.0 });
    // the trophy flies from LeBron's side to Rose's hands
    const hx = c2 ? 230 : 300, hy = 600;
    if (!c1 && u > tG1 - 0.9) { const p = fly(tG1 - 0.9, tG1, 820, 300, 700, hy); trophy(p[0], p[1], 1.0, 1); }
    else if (!c1) trophy(820, 700, 1.0, 0.0);
    if (c1) trophy(hx, hy - bob(tG1), 1.0, 1);
    if (u > tT && !c2) { const p = fly(tG2 - 0.9, tG2, 820, 370, 700, hy); if (u > tG2 - 0.9) trophy(p[0], p[1], 1.0, 1); }
    if (c2) trophy(370, hy - bob(tG2), 1.0, 1);
    g.restore(); sparks(300, 620, (u - tG1) / 1.0, 30); sparks(300, 620, (u - tG1 - 0.35) / 1.0, 22, '255,80,90'); sparks(300, 620, (u - tG2) / 1.0, 30); sparks(300, 620, (u - tG2 - 0.35) / 1.0, 22, '255,80,90');
    if (u < tT) { bigNum('2012', 540, 200, 140, GOLDL, u - tC); bigNum('CHICAGO WINS.', 540, 330, 86, RED, u - tC - 0.2, { maxW: 980 }); } else { bigNum('2013', 540, 200, 140, GOLDL, u - tT); bigNum('BULLS AGAIN.', 540, 330, 86, RED, u - tB, { maxW: 980 }); }
    if (c1) bigNum(c2 ? '−2 RINGS' : '−1 RING', 820, 720, 64, RED, c2 ? u - tG2 : u - tG1, { maxW: 440 });
    bigNum('LEBRON RINGS', 540, 1670, 60, C.white, u - tC - 0.4, { maxW: 980 }); const n = u < tG1 ? 4 : u < tG2 ? 3 : 2; const pulse = u < tG1 ? 0 : u < tG2 ? clamp(1 - (u - tG1) / 0.5) : clamp(1 - (u - tG2) / 0.5); g.save(); g.translate(540, 1830); g.scale(1 + 0.4 * pulse, 1 + 0.5 * pulse); txt(String(n), 0, 0, 200, pulse > 0 ? RED : GOLDL, { glow: pulse > 0 ? RED : GOLDL }); g.restore(); flash(u, tG1, 0.45, 0.14); flash(u, tG2, 0.45, 0.14); });
  // 6 the new history: Rose celebrates with two rings, LeBron stands with two; counters on top
  S.push((u, d) => { const tL = wt(6, /^lebron/, 0, 0.1), tR = wt(6, /^rose/, 0, 2.8), tG = wt(6, /^(greatest|great)/, 0, 5.6);
    g.save(); if (u > tR && u < tR + 0.2) shake(10); cam(1.0, 540, 950); arena(u); const bob = (t0) => 22 * Math.abs(Math.sin((u - t0) * 6)) * clamp((u - t0) / 0.15);
    rose(270, u < tR ? P.stand : mixP(P.stand, P.flex, ease((u - tR) / 0.2)), { k: 1.15, jump: u >= tR ? bob(tR) : 0 }); lbj(840, mixP(P.stand, POSE_SAD, ease((u - tL) / 0.6)), { flip: true, k: 1.0 });
    trophy(200, 600 - bob(tR + 0.3), 0.95, clamp((u - tR - 0.3) / 0.2)); trophy(340, 600 - bob(tR + 0.9), 0.95, clamp((u - tR - 0.9) / 0.2)); trophy(720, GY - 52, 0.8, 1); trophy(960, GY - 52, 0.8, 1); g.restore();
    sparks(270, 620, (u - tR - 0.3) / 1.0, 24); sparks(270, 620, (u - tR - 0.9) / 1.0, 24);
    const lb = Math.round(lerp(4, 2, ease(clamp((u - tL - 0.5) / 0.6)))); bigNum('LEBRON', 810, 200, 90, GOLDL, u - tL, { maxW: 440 }); bigNum(String(lb), 810, 400, 240, lb === 2 ? GOLDL : C.white, u - tL); bigNum('TITLES', 810, 470, 54, C.white, u - tL - 0.2);
    const rr = u < tR + 0.3 ? 0 : u < tR + 0.9 ? 1 : 2; bigNum('ROSE', 270, 200, 100, RED, u - tR); bigNum(rr + '?', 270, 400, 240, RED, u - tR); bigNum('TITLES', 270, 470, 54, C.white, u - tR - 0.2);
    bigNum('THE GOAT DEBATE', 540, 1680, 80, C.white, u - tG, { maxW: 980 }); bigNum('CHANGES', 540, 1830, 120, GOLDL, u - tG - 0.4, { maxW: 980 }); flash(u, tG + 0.4, 0.3, 0.12); });
  // 7 one knee, one landing: the injury again in slow motion
  S.push((u, d) => { const tK = wt(7, /^knee/, 0, 0.2), tL = wt(7, /^landing/, 0, 1.0), tH = wt(7, /^history/, 0, 2.0); injury(1.9 + u * 0.5, 4.6, false); bigNum('ONE KNEE.', 540, 230, 130, RED, u - tK, { maxW: 980 }); bigNum('ONE LANDING.', 540, 390, 110, C.white, u - tL, { maxW: 980 }); bigNum('HISTORY CHANGED.', 540, 530, 90, GOLDL, u - tH, { maxW: 980 }); });
  // 8 the question
  S.push((u, d) => { const tQ = wt(8, /^how/, 0, 0.1); g.save(); cam(1.0, 540, 1150); arena(u); glow(540, 1000, 600, '255,59,74', 0.2); rose(540, mixP(P.drive, P.dribA, 0.3), { k: 0.95, bspeed: 8 }); g.restore(); bigNum('HOW MANY', 540, 300, 120, C.white, u - tQ, { maxW: 980 }); bigNum('RINGS?', 540, 470, 170, GOLDL, u - tQ - 0.3, { maxW: 980 });
    ['0?', '1?', '2?'].forEach((s, i) => bigNum(s, 220 + i * 320, 650, 100, [C.white, GOLDL, RED][i], u - tQ - 1.2 - i * 0.3)); if (u > d - 0.35) { g.fillStyle = `rgba(4,3,12,${clamp((u - (d - 0.35)) / 0.3)})`; g.fillRect(0, 0, W, H); } });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++; return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i]; };
