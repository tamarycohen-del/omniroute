// CJ McCollum head in the channel's flat cartoon style. Every landmark is measured from his headshot
// (face width -> 92 units, eye line -> y -8): tall curly top with a rounded hairline, big forehead, prominent ears,
// thin arched brows, smiling almond eyes, broad nose, wide open smile, thin moustache, soul patch and a chin goatee.
const funHead = (LK, o) => {
  const F = LK.fun || {};
  const sk = LK.skin, skD = LK.skinD, skL = '#c48660', hairC = '#100a06', bd = '#1a100a';
  g.save(); g.translate(0, -4);
  // ears
  for (const [x, r] of [[-46, 0.12], [54, -0.12]]) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, 10, 6.5, 17.5, r, 0, 7); g.fill(); g.fillStyle = 'rgba(80,45,25,0.45)'; g.beginPath(); g.ellipse(x + (x < 0 ? 1.5 : -1.5), 10, 3, 10, r, 0, 7); g.fill(); }
  // face
  const face = new Path2D('M -40.6 -47 C -43 -20 -42.5 0 -41.6 0.5 C -41.5 14 -41.5 22 -40.6 29 C -38 44 -34 55 -26.4 63 C -18 71 -6 76 4 76 C 14 76 26 71 34.4 63 C 42 55 47.5 44 49.6 29 C 50.5 22 50.5 14 50.6 0.5 C 51.5 -20 51 -38 48.6 -47 C 44 -62 24 -68 4 -68 C -16 -68 -36 -62 -40.6 -47 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(-44, 0, 52, 0); q.addColorStop(0, 'rgba(0,0,0,0.22)'); q.addColorStop(0.35, 'rgba(0,0,0,0)'); q.addColorStop(0.7, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,0.2)'); g.fillStyle = q; g.fillRect(-50, -80, 104, 170);
  g.fillStyle = 'rgba(214,160,120,0.16)'; g.beginPath(); g.ellipse(4, -42, 22, 10, 0, 0, 7); g.fill();                       // forehead shine
  q = g.createLinearGradient(0, 40, 0, 78); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.22)'); g.fillStyle = q; g.fillRect(-50, 40, 104, 40);  // jaw stubble
  g.restore();
  const HS = F.hair || 'cj';
  if (HS === 'cj') {
  // hair: rounded hairline, sideburns to the temples, tall curly top with puffs
  const hp = new Path2D(); hp.moveTo(-45.4, -14.6); hp.bezierCurveTo(-48, -30, -50, -50, -49, -62); hp.bezierCurveTo(-48.5, -74, -45, -82, -40, -86);
  for (let i = 0; i < 9; i++) { const x0 = -40 + i * 9.4, x1 = x0 + 9.4; const top = -97 - 3 * hash(i * 5 + 3) - 3 * Math.sin((i / 8) * Math.PI); hp.bezierCurveTo(x0 - 1.5, top, x1 + 1.5, top, x1, -89 - 2 * hash(i * 9 + 1)); }
  hp.bezierCurveTo(49, -84, 52.5, -74, 52.5, -62); hp.bezierCurveTo(52, -48, 51.5, -30, 50.6, -14.6); hp.lineTo(47.5, -14); hp.bezierCurveTo(48.5, -28, 48, -40, 46, -48); hp.bezierCurveTo(40, -58, 26, -64, 4, -64); hp.bezierCurveTo(-18, -64, -32, -58, -38, -48); hp.bezierCurveTo(-40.5, -40, -41.5, -28, -42.5, -14); hp.closePath();
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp);
  g.fillStyle = '#24160c'; for (let i = 0; i < 160; i++) { const x = -50 + hash(i * 7 + 2) * 104, y = -104 + hash(i * 11 + 5) * 58; g.beginPath(); g.arc(x, y, 1.5 + hash(i) * 1.1, 0, 7); g.fill(); } g.restore();
  } else if (HS !== 'none') {
    const hp2 = new Path2D('M -46 -14 C -49 -34 -50 -52 -45 -62 C -38 -78 -10 -90 6 -90 C 30 -90 50 -78 52 -60 C 53 -48 52 -30 50.6 -14 L 47.5 -14 C 48.5 -28 47 -40 44 -48 C 36 -58 22 -62 4 -62 C -16 -62 -30 -58 -38 -48 C -43 -40 -44 -28 -43 -14 Z');
    g.fillStyle = hairC; g.fill(hp2); g.save(); g.clip(hp2); g.fillStyle = '#24160c'; for (let i = 0; i < 120; i++) { const x = -50 + hash(i * 7 + 2) * 104, y = -92 + hash(i * 11 + 5) * 40; g.beginPath(); g.arc(x, y, 1.4 + hash(i) * 1.0, 0, 7); g.fill(); } g.restore();
    if (HS === 'band') { g.fillStyle = '#fbfbfb'; g.beginPath(); g.moveTo(-47.5, -46); g.quadraticCurveTo(4, -70, 52.5, -46); g.lineTo(52.5, -33); g.quadraticCurveTo(4, -57, -47.5, -33); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 1.5; g.stroke(); }
  } else { g.fillStyle = 'rgba(255,225,190,0.22)'; g.beginPath(); g.ellipse(2, -52, 22, 9, -0.1, 0, 7); g.fill(); }
  // brows: thin, arched
  const brow = (a, b, c, w) => { g.fillStyle = bd; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1] - w, c[0], c[1]); g.quadraticCurveTo(b[0], b[1] + w * 0.4, a[0], a[1] + 0.8); g.fill(); };
  const bw = F.brow || 4.4; brow([-32.1, -19.4], [-16.9, -25.5], [-3.6, -20.4], bw); brow([14.5, -20.4], [26.8, -25.5], [42, -19.4], bw);
  // smiling almond eyes
  const eye = (cx) => { const p = new Path2D(`M ${cx - 10} -7.5 Q ${cx} -13.5 ${cx + 10} -7.5 Q ${cx} -4.5 ${cx - 10} -7.5 Z`); g.fillStyle = '#f6eee2'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#2b1408'; g.beginPath(); g.arc(cx, -8.5, 3.8, 0, 7); g.fill(); g.fillStyle = '#080402'; g.beginPath(); g.arc(cx, -8.5, 1.8, 0, 7); g.fill(); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 1.3, -9.8, 0.9, 0, 7); g.fill();
    g.strokeStyle = '#140a05'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 10.5, -7.3); g.quadraticCurveTo(cx, -14, cx + 10.5, -7.3); g.stroke(); g.strokeStyle = 'rgba(80,42,22,0.5)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(cx - 8, -3.5); g.quadraticCurveTo(cx, -1, cx + 8, -3.5); g.stroke(); };
  eye(-15); eye(25.9);
  // broad nose
  g.strokeStyle = 'rgba(80,42,22,0.28)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-1, -12); g.quadraticCurveTo(-3, 0, -6, 9); g.moveTo(11, -12); g.quadraticCurveTo(13, 0, 16, 9); g.stroke();
  g.fillStyle = 'rgba(90,52,30,0.55)'; g.beginPath(); g.ellipse(-7, 14.5, 6, 4.6, 0.15, 0, 7); g.ellipse(17, 14.5, 6, 4.6, -0.15, 0, 7); g.fill();
  g.fillStyle = skL; g.beginPath(); g.ellipse(5, 12.5, 8.5, 6, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(5, 13.5, 7.5, 5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(-1.5, 16.5, 3, 1.7, 0.25, 0, 7); g.ellipse(12, 16.5, 3, 1.7, -0.25, 0, 7); g.fill();
  if (F.beard === 'full') { g.fillStyle = bd; g.beginPath(); g.moveTo(-41.5, 2); g.bezierCurveTo(-42, 30, -38, 52, -26, 64); g.bezierCurveTo(-14, 76, 22, 80, 36, 66); g.bezierCurveTo(46, 54, 50, 30, 50.6, 2); g.lineTo(46, 4); g.bezierCurveTo(44, 16, 40, 22, 32, 24); g.quadraticCurveTo(5, 19, -22, 24); g.bezierCurveTo(-36, 22, -40, 14, -45, 4); g.closePath(); g.fill(); }
  // smile lines
  g.strokeStyle = 'rgba(80,42,22,0.32)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-12, 17); g.quadraticCurveTo(-21, 23, -21, 31); g.moveTo(22, 17); g.quadraticCurveTo(31, 23, 31, 31); g.stroke();
  // thin moustache
  g.strokeStyle = 'rgba(26,16,10,0.9)'; g.lineWidth = F.stache || 2.8; g.beginPath(); g.moveTo(-19, 27.5); g.quadraticCurveTo(-8, 22.5, 5, 23.5); g.quadraticCurveTo(18, 22.5, 28, 27.5); g.stroke();
  // wide open smile: teeth on top, lower lip
  const m = new Path2D('M -18.8 29 Q 5 27 28.7 29 Q 26 41 5 44 Q -16 41 -18.8 29 Z'); g.fillStyle = '#3a1410'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#fbf8f2'; g.fillRect(-20, 27, 50, 8.5); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 0.8; for (let i = -3; i <= 4; i++) { g.beginPath(); g.moveTo(5 + i * 5, 29); g.lineTo(5 + i * 5, 35.5); g.stroke(); } g.restore();
  g.strokeStyle = '#6e3a2a'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-18.8, 29); g.quadraticCurveTo(5, 27, 28.7, 29); g.stroke();
  g.fillStyle = '#9a5a46'; g.beginPath(); g.moveTo(-15, 37); g.quadraticCurveTo(5, 49, 25, 37); g.quadraticCurveTo(5, 45, -15, 37); g.fill();
  // soul patch + chin goatee
  if (F.beard === 'goatee') {
  g.fillStyle = 'rgba(26,16,10,0.7)'; g.beginPath(); g.ellipse(6, 50, 5, 1.8, 0, 0, 7); g.fill();
  g.fillStyle = bd; g.beginPath(); g.moveTo(-14, 59); g.quadraticCurveTo(6, 63, 26, 59); g.quadraticCurveTo(29, 70, 16, 76); g.quadraticCurveTo(5, 79, -5, 76); g.quadraticCurveTo(-17, 70, -14, 59); g.fill();
  }
  g.restore();
};
