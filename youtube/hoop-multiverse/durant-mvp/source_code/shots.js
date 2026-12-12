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
const kdS = (x, y, s, mood = 'neu', o = {}) => { const flip = o.flip ?? true; player(x, y + Math.sin(T * 2.4 + x) * 3 * s, s, o.pose || Object.assign({}, P.stand, { head: 0.03 * Math.sin(T * 1.2 + x), sh: [-0.12 - 0.03 * Math.sin(T * 2.4), 0.12 + 0.03 * Math.sin(T * 2.4)] }), { look: mood === 'cry' ? LOOK.kdc : LOOK.kds, smile: mood === 'hap', sad: mood === 'sad', flip, noBall: true, noShadow: o.noShadow });
  return [x + (flip ? -1 : 1) * 4 * s, y - 858 * s, 150 * s]; };
// his mom Wanda = the same rig with the owner's Wanda head (faces right, toward KD, unless flip)
const wanda = (x, y, s, mood = 'neu', o = {}) => player(x, y, s, o.pose || P.stand, { look: LOOK.wanda, smile: mood === 'hap', sad: mood === 'sad', flip: o.flip ?? false, noBall: true, noShadow: o.noShadow });
// KD at the podium (behind it)
const kdPodium = (u, o = {}) => { const e = kdS(o.x ?? 600, o.y ?? 1560, o.s ?? 1.25, o.mood || 'neu'); podium(o.px ?? 600, o.py ?? 1190, o.ps ?? 1); return e; };
const tears2 = (e, u, s = 1) => { tear(e[0] - e[2] * 0.2, e[1] + e[2] * 0.1, u, s); tear(e[0] + e[2] * 0.2, e[1] + e[2] * 0.1, u - 0.5, s); };

// ---- MOM2: her own body (not the athlete rig): female proportions, skin arms, short sleeves, breathing, sway ----
const MOMC = { skin: '#8a5235', skinD: '#6a3d26', tee: '#f4f4f6', teeD: '#d6d6de', trim: '#1c2433', pants: '#1a1d26', pantsD: '#101219', shoe: '#0d0d0f' };
const MOMH = { down: [[26, 268], [26, 268]], chest: [[-96, 74], [-104, 58]], cheer: [[60, -250], [54, -246]], open: [[150, 190], [150, 190]], clasp: [[-84, 190], [-84, 190]], wave: [[26, 268], [110, -220]], face: [[26, 268], [-64, -40]] };
const momIK = (sx, sy, hx, hy, sd, L1 = 140, L2 = 134) => { let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy); const m = L1 + L2 - 2; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const a = Math.atan2(dy, dx), c = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), b = a + sd * c; return [sx + Math.cos(b) * L1, sy + Math.sin(b) * L1, sx + dx, sy + dy]; };
const momP = (name) => MOMH[name] || MOMH.down;
const mom = (x, y, s, mood = 'neu', o = {}) => {
  const C = MOMC, t = T + (o.ph || 0), br = Math.sin(t * 2.4), flip = o.flip ?? false;
  const A = o.arms || momP(o.pose || 'down'), B = o.arms2 ? o.arms2 : A, ak = o.armK ?? 0, arm = A.map((h, i) => [lerp(h[0], B[i][0], ak), lerp(h[1], B[i][1], ak)]);
  g.save(); g.translate(x, y); g.scale(s * (flip ? -1 : 1), s);
  if (!o.noShadow) { g.fillStyle = 'rgba(0,0,0,0.32)'; g.beginPath(); g.ellipse(0, 4, 120, 16, 0, 0, 7); g.fill(); }
  g.rotate(Math.sin(t * 1.3) * 0.012 + (o.lean || 0));
  // legs (pants) + shoes
  for (const sd of [-1, 1]) { const hx = sd * 40, fx = sd * 40; g.fillStyle = sd < 0 ? C.pantsD : C.pants; g.beginPath(); g.moveTo(hx - 44, -410); g.lineTo(hx + 42, -410); g.quadraticCurveTo(fx + 30, -200, fx + 21, -28); g.lineTo(fx - 21, -28); g.quadraticCurveTo(fx - 34, -200, hx - 44, -410); g.closePath(); g.fill(); g.fillStyle = C.shoe; g.beginPath(); g.ellipse(fx + sd * 10, -16, 40, 17, 0, 0, 7); g.fill(); }
  const ty = -br * 3; g.translate(0, ty);
  const SH = [[-92, -642], [92, -642]];
  const drawArm = (i) => { const sd = i ? 1 : -1, [sx, sy] = SH[i], h = arm[i], [ex, ey, hx, hy] = momIK(sx, sy, sx + sd * h[0], sy + h[1], sd * (h[1] < 0 ? 1 : -1)); const col = C.skin;
    bone(sx, sy, ex, ey, 40, col); bone(ex, ey, hx, hy, 33, col); g.fillStyle = col; g.beginPath(); g.ellipse(hx, hy, 21, 24, 0, 0, 7); g.fill();
    const mx = lerp(sx, ex, 0.5), my = lerp(sy, ey, 0.5); bone(sx, sy, mx, my, 50, C.tee); bone(lerp(sx, ex, 0.42), lerp(sy, ey, 0.42), mx, my, 52, C.trim); bone(sx, sy, lerp(sx, ex, 0.4), lerp(sy, ey, 0.4), 50, C.tee); };
  // torso: white tee (shoulders → waist → hips)
  const torso = () => { g.fillStyle = C.tee; g.beginPath(); g.moveTo(-96, -630); g.quadraticCurveTo(-100, -665, -60, -672); g.lineTo(60, -672); g.quadraticCurveTo(100, -665, 96, -630); g.quadraticCurveTo(88, -540, 74, -490); g.quadraticCurveTo(92, -430, 96, -385); g.lineTo(-96, -385); g.quadraticCurveTo(-92, -430, -74, -490); g.quadraticCurveTo(-88, -540, -96, -630); g.closePath(); g.fill();
    g.save(); g.clip(); g.fillStyle = C.teeD; g.fillRect(-110, -690, 34, 320); g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(-110, -400, 220, 16); g.restore(); };
  const ra = arm[1][0] < 4, la = arm[0][0] < 4; // arms folded in front of the chest
  if (!la) drawArm(0); if (!ra) drawArm(1); torso();
  // neck + head sprite (sprite carries jaw, neck and necklace); collar on top hides the cut
  const ex = mood === 'hap' || mood === 'smile' ? '_SM' : mood === 'sad' || mood === 'cry' ? '_SD' : '', F = window['WAN' + ex] || window.WAN, M = window['WAN' + ex + '_M'] || window.WAN_M;
  const k = 190 / M.chin, cy = -704 + Math.sin(t * 1.3 + 0.6) * 1.5; g.fillStyle = C.skinD; g.fillRect(-30, -700, 60, 60);
  g.save(); g.beginPath(); g.moveTo(-200, -1100); g.lineTo(200, -1100); g.lineTo(200, -671); g.lineTo(64, -671); g.quadraticCurveTo(0, -626, -64, -671); g.lineTo(-200, -671); g.closePath(); g.clip(); g.translate(4, cy); g.rotate((o.tilt || 0) + Math.sin(t * 1.1) * 0.02); g.drawImage(F, -M.cx * k, -M.chin * k, M.w * k, M.h * k); g.restore();
  g.fillStyle = C.tee; g.beginPath(); g.moveTo(-62, -672); g.quadraticCurveTo(0, -630, 62, -672); g.lineTo(80, -665); g.quadraticCurveTo(0, -612, -80, -665); g.closePath(); g.fill();
  g.strokeStyle = C.trim; g.lineWidth = 9; g.beginPath(); g.moveTo(-64, -671); g.quadraticCurveTo(0, -626, 64, -671); g.stroke();
  if (la) drawArm(0); if (ra) drawArm(1);
  g.restore();
  const eyeY = y + s * (ty + cy - (M.chin - M.eye) * k); return [x + (flip ? -1 : 1) * 4 * s, eyeY, 150 * s];
};
// ---- KID KD: his own kid-sized body (navy #32 tank over a cream tee, navy shorts), stand / run cycle ----
const KIDC = { skin: '#9a5832', skinD: '#74411f', tank: '#1c2433', tankD: '#141a26', cream: '#efe6d2', creamD: '#d8ceb8', sock: '#141414', shoe: '#1c2433' };
const kidB = (x, y, s, mood = 'neu', o = {}) => {
  const C = KIDC, t = T + (o.ph || 0), flip = o.flip ?? false, run = o.run || 0, p = t * (o.speed || 11);
  const bob = run ? Math.abs(Math.sin(p)) * 14 * run : Math.sin(t * 2.4) * 2;
  g.save(); g.translate(x, y); g.scale(s * (flip ? -1 : 1), s);
  if (!o.noShadow) { g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(0, 4, 95, 13, 0, 0, 7); g.fill(); }
  g.translate(0, -bob); g.rotate(0.13 * run + Math.sin(t * 1.3) * 0.01 * (1 - run));
  const HIP = -360, legA = (i) => { const sw = run ? Math.sin(p + i * Math.PI) : 0; const a = run ? 0.62 * sw : (i ? 0.04 : -0.04), b = run ? -(0.25 + 1.1 * Math.max(0, -Math.cos(p + i * Math.PI))) : 0; return [a, b]; };
  const drawLeg = (i, dark) => { const sd = i ? 1 : -1, [a, b] = legA(i), hx = run ? 0 : sd * 26, kx = hx + Math.sin(a) * 185, ky = HIP + Math.cos(a) * 185, fx = kx + Math.sin(a + b) * 175, fy = ky + Math.cos(a + b) * 175, col = dark ? C.skinD : C.skin;
    bone(hx, HIP, kx, ky, 40, col); bone(kx, ky, fx, fy, 34, col); bone(lerp(kx, fx, 0.72), lerp(ky, fy, 0.72), fx, fy, 37, C.sock);
    g.save(); g.translate(fx, fy); g.rotate(run ? (a + b) * 0.5 : 0); g.fillStyle = C.shoe; g.beginPath(); g.ellipse(14, 8, 38, 17, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-20, 18, 66, 5); g.restore(); };
  const SHY = -600, armA = (i) => { if (run) { const sw = Math.sin(p + (i ? 0 : Math.PI)); return [0.7 * sw, 1.45]; } if (o.pose === 'hug') return [i ? 1.2 : -1.2, i ? 0.5 : -0.5]; if (o.pose === 'wave' && i) return [2.6, 0.5]; return [i ? 0.1 : -0.1, i ? -0.12 : 0.12]; };
  const drawArm = (i, dark) => { const sd = i ? 1 : -1, sx = run ? 0 : sd * 66, [a, b] = armA(i), ex = sx + Math.sin(a) * 125, ey = SHY + Math.cos(a) * 125, hx = ex + Math.sin(a + b) * 118, hy = ey + Math.cos(a + b) * 118, col = dark ? C.skinD : C.skin;
    bone(sx, SHY, ex, ey, 32, col); bone(ex, ey, hx, hy, 27, col); g.fillStyle = col; g.beginPath(); g.ellipse(hx, hy, 17, 19, 0, 0, 7); g.fill();
    bone(sx, SHY, lerp(sx, ex, 0.42), lerp(SHY, ey, 0.42), 44, dark ? C.creamD : C.cream); };
  drawLeg(0, run > 0); if (run) { drawArm(0, true); drawLeg(1, false); }
  // shorts
  g.fillStyle = C.tank; g.beginPath(); g.moveTo(-70, -380); g.lineTo(70, -380); g.lineTo(run ? 62 : 74, -238); g.lineTo(run ? -62 : -74, -238); g.closePath(); g.fill(); g.strokeStyle = C.cream; g.lineWidth = 6; g.stroke();
  if (!run) drawLeg(1, false);
  // tee + tank torso
  g.fillStyle = C.cream; g.beginPath(); g.moveTo(-74, -592); g.quadraticCurveTo(-74, -620, -44, -624); g.lineTo(44, -624); g.quadraticCurveTo(74, -620, 74, -592); g.lineTo(68, -360); g.lineTo(-68, -360); g.closePath(); g.fill();
  g.fillStyle = C.tank; g.beginPath(); g.moveTo(-52, -616); g.lineTo(-22, -616); g.lineTo(0, -572); g.lineTo(22, -616); g.lineTo(52, -616); g.quadraticCurveTo(50, -560, 66, -530); g.lineTo(64, -360); g.lineTo(-64, -360); g.lineTo(-66, -530); g.quadraticCurveTo(-50, -560, -52, -616); g.closePath(); g.fill(); g.strokeStyle = C.cream; g.lineWidth = 7; g.stroke();
  g.fillStyle = C.tankD; g.fillRect(-64, -530, 22, 170);
  g.fillStyle = C.cream; g.font = '80px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('32', 2, -470);
  // head (sprite has jaw + neck), clipped above the collar
  const ex = mood === 'hap' ? '_SM' : mood === 'sad' ? '_SD' : '', F = window['KDK' + ex] || window.KDK, M = window['KDK' + ex + '_M'] || window.KDK_M, k = 178 / M.chin, cy = -646;
  g.save(); g.beginPath(); g.moveTo(-200, -1000); g.lineTo(200, -1000); g.lineTo(200, -620); g.lineTo(44, -620); g.lineTo(22, -616); g.lineTo(0, -576); g.lineTo(-22, -616); g.lineTo(-44, -620); g.lineTo(-200, -620); g.closePath(); g.clip();
  g.translate(2, cy); g.rotate((run ? -0.1 * run : 0) + Math.sin(t * 1.1) * 0.02); g.drawImage(F, -M.cx * k, -M.chin * k, M.w * k, M.h * k); g.restore();
  if (run) { drawArm(1, false); } else { drawArm(0, false); drawArm(1, false); }
  g.restore();
};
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
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.25, d), 420, 1100); stage(u, 1); crowd(1500, 12, 1, 1); glow(250, 1300, 420, '255,210,150', 0.35); mom(250, 1880, 1.0, u > 3.8 ? 'sad' : 'hap', { arms: MOMH.down, arms2: MOMH.chest, armK: ease(clamp((u - 3.5) / 0.7)), tilt: -0.04 * ease(clamp((u - 3.5) / 0.7)) }); const e = kdS(745, 1640, 1.05, u > 3.8 ? 'cry' : 'sad'); if (u > 4.0) tears2(e, u - 4.0, 0.7); g.restore(); pop('HIS MOM, WANDA', 540, 330, 100, '#ffd23f', u - 1.6); },
  // 7 first apartment: no bed, no furniture, hugging
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.1, d), 540, 1100); g.fillStyle = '#c9b89a'; g.fillRect(-200, -200, W + 400, 1500); g.fillStyle = '#8a6a48'; g.fillRect(-200, 1300, W + 400, 900); g.fillStyle = '#5b4632'; g.fillRect(-200, 1290, W + 400, 20);
    g.fillStyle = '#20314f'; g.fillRect(640, 380, 300, 400); g.strokeStyle = '#efe6d2'; g.lineWidth = 18; g.strokeRect(640, 380, 300, 400); g.beginPath(); g.moveTo(790, 380); g.lineTo(790, 780); g.moveTo(640, 580); g.lineTo(940, 580); g.stroke(); glow(790, 580, 360, '255,240,200', 0.18);
    const hug = clamp((u - 4.5) / 1.0), hk = ease(hug), mv = hug > 0 && hug < 1 ? 1 : 0; mom(540, 1650, 0.88, 'hap', { arms: MOMH.down, arms2: MOMH.open, armK: ease(clamp((u - 4.2) / 0.5)) }); kidB(lerp(180, 360, hk), 1650, 0.62, 'hap', { run: mv, speed: 13 }); kd(lerp(880, 720, hk), 1650 - (mv ? Math.abs(Math.sin(T * 13)) * 10 : 0), 0.6, mv ? mixP(P.drive, P.dribA, 0.5 + 0.5 * Math.sin(T * 13)) : P.stand, { look: LOOK.bro, flip: true, noBall: true, noShadow: true, smile: true }); g.restore();
    pop('NO BED.', 540, 300, 120, '#ffffff', u - 1.4); pop('NO FURNITURE.', 540, 450, 110, '#ffffff', u - 2.3); if (u > 6.8) pop('"WE MADE IT"', 540, 1820, 96, '#ffd23f', u - 6.8); },
  // 8 summer nights: hill run + mom cheering
  (u, d) => { if (u < d * 0.55) { g.save(); cam(1, 540, 960); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#060a1c'); q.addColorStop(1, '#1b2340'); g.fillStyle = q; g.fillRect(0, 0, W, H); for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * hash(i)})`; g.fillRect(hash(i + 3) * W, hash(i + 5) * 900, 3, 3); } g.fillStyle = '#e8e6d8'; g.beginPath(); g.arc(860, 300, 70, 0, 7); g.fill();
      g.fillStyle = '#0d1a14'; g.beginPath(); g.moveTo(-50, 1920); g.lineTo(-50, 1500); g.quadraticCurveTo(500, 1300, 1130, 900); g.lineTo(1130, 1920); g.closePath(); g.fill(); const k = clamp(u / (d * 0.55)); const x = lerp(200, 820, k), y = hillY(x) + 40; kidB(x, y - 10, 0.7, k > 0.8 ? 'hap' : 'neu', { run: 1, speed: 12, noShadow: true }); g.restore(); pop('SUMMER NIGHTS', 540, 300, 100, '#ffffff', u - 0.2); pop('RUN THE HILL', 540, 430, 100, '#ffd23f', u - 0.8); }
    else { const v = u - d * 0.55; g.fillStyle = '#0a1220'; g.fillRect(0, 0, W, H); g.fillStyle = '#9b6234'; g.fillRect(0, 1250, W, 700); crowd(1100, 12, 1, 1); mom(540, 1900 - Math.abs(Math.sin(T * 7)) * 22, 1.15, 'hap', { arms: MOMH.cheer, arms2: MOMH.open, armK: 0.35 + 0.35 * Math.sin(T * 14), noShadow: true }); pop('EVERY GAME', 540, 330, 120, '#ffd23f', v); } },
  // 9 one plate, she goes to bed hungry
  (u, d) => { g.save(); cam(zoomIn(u, 1, 1.15, d), 540, 1000); g.fillStyle = '#2a1d14'; g.fillRect(0, 0, W, H); glow(540, 600, 700, '255,200,130', 0.35); g.fillStyle = '#6b4a2e'; g.fillRect(-100, 1150, W + 200, 900); kid(330, 1180, 0.9); kid(750, 1180, 1.0);
    const push = clamp((u - 1.0) / 1.0); g.fillStyle = '#efefe8'; g.beginPath(); g.ellipse(540 + lerp(0, -40, push), 1260, 150, 46, 0, 0, 7); g.fill(); g.fillStyle = '#c98f45'; g.beginPath(); g.ellipse(540 + lerp(0, -40, push), 1250, 80, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#1b1424'; g.lineCap = 'round'; g.strokeStyle = '#1b1424'; g.lineWidth = 70; g.beginPath(); g.moveTo(560, 1960); g.lineTo(540 + lerp(80, -10, push), lerp(1600, 1340, push)); g.stroke(); g.beginPath(); g.ellipse(540 + lerp(80, -10, push), lerp(1585, 1325, push), 46, 34, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,210,150,0.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(596, 1960); g.lineTo(576 + lerp(80, -10, push), lerp(1610, 1350, push)); g.stroke(); g.restore();
    pop('ONE PLATE', 540, 330, 120, '#ffffff', u - 0.3); if (u > 1.8) pop('SHE WENT TO BED HUNGRY', 540, 1700, 84, '#ffd23f', u - 1.8); },
  // 10 four words: silence, close-up
  (u, d) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.save(); cam(lerp(1.6, 2.1, clamp(u / d)), 600, 600); stage(u, 1); const e = kdPodium(u, { mood: 'sad' }); tears2(e, u, 0.6); g.restore(); if (u > 1.2) { g.save(); g.globalAlpha = clamp((u - 1.2) / 0.4); for (let i = 0; i < 4; i++) { g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(390 + i * 100, 1700, 22, 0, 7); g.fill(); } g.restore(); } },
  // 11 YOU'RE THE REAL MVP: mom stands, crowd stands
  (u, d) => { g.save(); cam(zoomIn(u, 1.05, 1, 1.5), 540, 1000); stage(u, 1); crowd(1500 - 40 * clamp(u / 0.8), 12, 1, 1); glow(330, 1300, 520, '255,210,150', 0.4 + 0.2 * Math.sin(T * 3)); mom(320, 1880, 1.0, 'sad', { arms: MOMH.down, arms2: MOMH.chest, armK: ease(clamp(u / 0.8)), tilt: -0.05 }); const e = kdS(745, 1640, 1.05, 'cry'); tears2(e, u, 0.7); g.restore();
    pop("YOU'RE THE", 540, 330, 120, '#ffffff', u); pop('REAL MVP', 540, 500, 190, '#ffd23f', u - 0.35); if (u > LINES[11].e - LINES[11].s + 0.45) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, 1640, W, 220); st1('SEND THIS TO THE PERSON', 540, 1710, 62, '#ffffff'); st1('WHO SACRIFICED FOR YOU ❤', 540, 1800, 62, '#ffd23f'); } },
];
// 1-word captions (Duncan DNA), lines with big on-screen text skip captions
const NOCAP = new Set([2, 5, 11]);
const KEY = /^(EVERYONE|BROKE|WORLD|CRY|MVP|DURANT|MOM|WANDA|HUNGRY|BED|FURNITURE|HILL|FOOD|FOUR|REAL|BREAKS|CRIED|ONE|TWENTY-THREE)$/;
const caption = (t) => { const i = WORDS.findIndex((w, k) => t >= w.s - 0.03 && t < (WORDS[k + 1] ? Math.min(WORDS[k + 1].s, w.e + 0.35) : w.e + 0.35)); if (i < 0) return; const w = WORDS[i].w.toUpperCase(); const p = 1 + 0.16 * clamp(1 - (t - WORDS[i].s) / 0.1); g.save(); g.translate(540, 1460); g.scale(p, p); st1(w, 0, 0, 120, KEY.test(w) ? '#ffd23f' : '#ffffff'); g.restore(); };
const lineAt = (t) => { let i = 0; while (i + 1 < LINES.length && t >= LINES[i + 1].s - 0.15) i++; return i; };
window.renderFrame = (f) => { const t = f / 30; T = t; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); const i = lineAt(t); const s0 = i === 0 ? 0 : LINES[i].s - 0.15; const d = (LINES[i + 1] ? LINES[i + 1].s - 0.15 : window.TOTAL) - s0;
  g.save(); { const uu = t - s0, pk = i > 0 ? 1 + 0.07 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; g.translate(W / 2 + Math.sin(t * 0.8) * 5, H / 2 + Math.cos(t * 0.65) * 5); g.scale(pk * 1.012, pk * 1.012); g.translate(-W / 2, -H / 2); } S[i](t - s0, d); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 500; k++) { g.fillStyle = hash(k + f * 3.1) > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'; g.fillRect(hash(k * 1.3 + f) * W, hash(k * 2.7 + f * 3) * H, 2, 2); }
  if (!NOCAP.has(i)) caption(t);
  const u = t - s0; if (u < 0.08 && i > 0) { g.fillStyle = `rgba(255,255,255,${0.12 * (1 - u / 0.08)})`; g.fillRect(0, 0, W, H); }
  return true; };
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
const SPRK = { KDS: 's_neu', KDS_SM: 's_hap', KDS_SD: 's_sad', KDC: 'cry_g', KDJ: 'j_neu', KDJ_SM: 'j_hap', KDJ_SD: 'j_sad', KDK: 'k_neu', KDK_SM: 'k_hap', KDK_SD: 'k_sad', WAN: 'w_neu', WAN_SM: 'w_hap', WAN_SD: 'w_sad' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./words.json').then((r) => r.json()), fetch('./lines.json').then((r) => r.json()), spritesP]).then(([_f, w, ln]) => { WORDS = w; LINES = ln; window.TOTAL = ln[ln.length - 1].e + 2.4; window.ready = true; });
