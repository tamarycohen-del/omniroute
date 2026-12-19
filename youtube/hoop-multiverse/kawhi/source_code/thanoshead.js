// ---------- Thanos: head (head frame, facing +x), armour (torso frame), gauntlet stones (hand frame) ----------
const thanosHead = (LK, o) => {
  const sk = LK.skin, sd = LK.skinD; g.translate(-2, -14); g.scale(1.28, 1.28);
  // ear
  g.fillStyle = sk; g.beginPath(); g.ellipse(-38, 6, 12, 18, 0, 0, 7); g.fill(); g.fillStyle = sd; g.beginPath(); g.ellipse(-38, 6, 5, 9, 0, 0, 7); g.fill();
  // big bald head with a square, wide jaw
  g.fillStyle = sk; g.beginPath(); g.moveTo(-44, 22); g.quadraticCurveTo(-56, -48, -14, -74); g.quadraticCurveTo(30, -88, 52, -42); g.quadraticCurveTo(60, -10, 56, 24); g.quadraticCurveTo(56, 58, 46, 70); g.lineTo(-6, 76); g.quadraticCurveTo(-34, 66, -44, 22); g.closePath(); g.fill();
  const fq = g.createLinearGradient(-56, 0, 58, 0); fq.addColorStop(0, 'rgba(0,0,0,0.32)'); fq.addColorStop(0.6, 'rgba(255,255,255,0.05)'); fq.addColorStop(1, 'rgba(255,170,255,0.18)'); g.fillStyle = fq; g.fill();
  g.save(); g.clip();
  // chin ridges (the famous vertical grooves)
  g.strokeStyle = sd; g.lineWidth = 4.5; g.lineCap = 'round';
  for (const xx of [6, 18, 30, 42]) { g.beginPath(); g.moveTo(xx, 46); g.quadraticCurveTo(xx + 1, 60, xx - 1, 74); g.stroke(); }
  // forehead creases
  g.lineWidth = 3; g.strokeStyle = 'rgba(40,20,60,0.45)';
  for (const yy of [-52, -42]) { g.beginPath(); g.moveTo(4, yy); g.quadraticCurveTo(26, yy - 5, 48, yy + 1); g.stroke(); }
  // cheek shadow + cheekbone light
  g.fillStyle = 'rgba(30,10,50,0.22)'; g.beginPath(); g.ellipse(36, 22, 14, 18, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,200,255,0.14)'; g.beginPath(); g.ellipse(34, 2, 14, 7, -0.2, 0, 7); g.fill();
  g.restore();
  // heavy brow ridge
  const ang = o.angry ? 0.18 : 0;
  g.fillStyle = sd; g.beginPath(); g.moveTo(-14, -24); g.quadraticCurveTo(20, -36 + ang * 30, 54, -24 + ang * 40); g.lineTo(54, -14 + ang * 40); g.quadraticCurveTo(20, -22, -14, -14); g.closePath(); g.fill();
  // eyes (small, deep-set); shock = wide
  const eh = o.shock ? 7 : 4.6;
  g.fillStyle = '#f3eefc'; g.beginPath(); g.ellipse(32, -8, 9, eh, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(2, -8, 6.5, eh * 0.85, 0, 0, 7); g.fill();
  g.fillStyle = '#2a3a8c'; g.beginPath(); g.arc(35, -8, 3.6, 0, 7); g.arc(4, -8, 3, 0, 7); g.fill();
  // nose
  g.strokeStyle = sd; g.lineWidth = 4; g.beginPath(); g.moveTo(42, -4); g.quadraticCurveTo(56, 14, 46, 20); g.stroke();
  // mouth: smirk / laugh (open) / grimace
  g.fillStyle = '#3a1838';
  if (o.smile) { g.beginPath(); g.moveTo(14, 34); g.quadraticCurveTo(32, 32, 50, 30); g.quadraticCurveTo(36, 54, 18, 42); g.closePath(); g.fill(); g.fillStyle = '#f4f0f2'; g.fillRect(22, 33, 24, 5); }
  else if (o.shock) { g.beginPath(); g.ellipse(34, 38, 9, 11, 0, 0, 7); g.fill(); }
  else { g.strokeStyle = '#3a1838'; g.lineWidth = 4; g.beginPath(); g.moveTo(16, 36); g.quadraticCurveTo(32, 33, 50, 36); g.stroke(); }
  // lower lip shade
  g.fillStyle = 'rgba(40,15,55,0.35)'; g.beginPath(); g.ellipse(32, 45, 12, 3, 0, 0, 7); g.fill();
};
const thanosArmor = (LK) => {
  const GD = '#d9a521', GL = '#f5d36a', GDD = '#9c6f10';
  // chest plate: gold yoke over the dark blue suit
  g.fillStyle = GD; g.beginPath(); g.moveTo(-58, -300); g.quadraticCurveTo(0, -318, 58, -300); g.lineTo(60, -230); g.quadraticCurveTo(0, -200, -60, -230); g.closePath(); g.fill();
  g.strokeStyle = GDD; g.lineWidth = 5; g.stroke();
  g.fillStyle = 'rgba(255,240,180,0.35)'; g.beginPath(); g.ellipse(18, -270, 26, 10, -0.15, 0, 7); g.fill();
  // abdominal plates
  g.fillStyle = GDD; for (const [y, w] of [[-170, 46], [-120, 44], [-70, 42]]) { g.fillRect(-w, y, w * 2, 6); }
  // gold belt
  g.fillStyle = GD; g.fillRect(-58, -26, 116, 26); g.fillStyle = GL; g.fillRect(-14, -24, 28, 22); g.strokeStyle = GDD; g.lineWidth = 4; g.strokeRect(-14, -24, 28, 22);
  // shoulder pads
  for (const sx of [-1, 1]) { g.fillStyle = GD; g.beginPath(); g.ellipse(sx * 58, -292, 34, 22, sx * 0.35, 0, 7); g.fill(); g.strokeStyle = GDD; g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(255,240,180,0.35)'; g.beginPath(); g.ellipse(sx * 58 + 6, -298, 14, 6, 0, 0, 7); g.fill(); }
};
const STONES = [['#a64dff', 'POWER'], ['#3a8bff', 'SPACE'], ['#ff3355', 'REALITY'], ['#ff8a1c', 'SOUL'], ['#2fe07a', 'TIME'], ['#ffd23a', 'MIND']];
const gauntletStones = (o) => {
  // hand-local frame: palm ellipse at (22,0) r 30x21 → enlarge as an armoured gold fist
  g.fillStyle = '#d9a521'; g.beginPath(); g.ellipse(24, 0, 36, 26, 0, 0, 7); g.fill(); g.strokeStyle = '#9c6f10'; g.lineWidth = 4; g.stroke();
  g.strokeStyle = '#9c6f10'; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(40, -15 + k * 10); g.lineTo(58, -15 + k * 10); g.stroke(); }
  const lit = o.stones === undefined ? 1 : o.stones, act = o.stone;
  const pos = [[44, -15], [46, -5], [46, 5], [44, 15], [10, -22], [20, 0]];
  pos.forEach(([x, y], i) => { const r = i === 5 ? 9 : 5.5, col = STONES[i][0];
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const gg = g.createRadialGradient(x, y, 0, x, y, r * (act === i ? 6 : 2.6)); gg.addColorStop(0, col); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = (act === i ? 0.9 : 0.45) * lit; g.fillStyle = gg; g.beginPath(); g.arc(x, y, r * (act === i ? 6 : 2.6), 0, 7); g.fill(); g.restore(); }
    g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, 7); g.fill(); });
};
