// Derrick Rose head in the channel's flat cartoon style. Landmarks measured from his photo (face width -> 92 units, eye line -> y -8):
// short buzz cut with a rounded hairline, high forehead, thick straight brows that drop toward the middle (serious look),
// intense almond eyes, long straight nose, thin moustache curving down to the corners, closed mouth, thin chin goatee, long lower face.
const roseHead = (LK, o) => {
  const sk = LK.skin, skD = LK.skinD, skL = '#b57c58', hairC = '#120b07', bd = '#1a100a';
  g.save(); g.translate(0, -6);
  for (const [x, r] of [[-46, 0.12], [54, -0.12]]) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, 2, 6, 16, r, 0, 7); g.fill(); g.fillStyle = 'rgba(80,45,25,0.45)'; g.beginPath(); g.ellipse(x + (x < 0 ? 1.5 : -1.5), 2, 2.8, 9, r, 0, 7); g.fill(); }
  const face = new Path2D('M -41 -40 C -43 -16 -43 4 -41 20 C -38 40 -31 56 -20 66 C -12 72 -3 75 4.6 75 C 12 75 21 72 29 66 C 40 56 47 40 49 20 C 51 4 51 -16 49 -40 C 44 -62 24 -70 4 -70 C -16 -70 -36 -62 -41 -40 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(-44, 0, 52, 0); q.addColorStop(0, 'rgba(0,0,0,0.22)'); q.addColorStop(0.35, 'rgba(0,0,0,0)'); q.addColorStop(0.7, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,0.22)'); g.fillStyle = q; g.fillRect(-50, -80, 104, 170);
  g.fillStyle = 'rgba(200,150,110,0.16)'; g.beginPath(); g.ellipse(4, -34, 22, 10, 0, 0, 7); g.fill();
  q = g.createLinearGradient(0, 40, 0, 78); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.25)'); g.fillStyle = q; g.fillRect(-50, 40, 104, 40);
  g.restore();
  // buzz cut: thin cap with a rounded hairline, low fade at the sides
  const hp = new Path2D('M -43 -12 C -46 -40 -42 -68 -20 -80 C -6 -86 14 -86 28 -80 C 48 -70 53 -40 51 -12 L 47 -14 C 48.5 -28 47 -36 44 -42 C 34 -50 20 -52 4 -51 C -12 -52 -28 -50 -38 -42 C -40.5 -36 -42 -28 -41 -14 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2b1b10'; for (let i = 0; i < 150; i++) { g.beginPath(); g.arc(-48 + hash(i * 7 + 2) * 104, -90 + hash(i * 11 + 5) * 80, 1.1 + hash(i) * 0.9, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -40, 0, -12); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(154,100,67,0.7)'); g.fillStyle = q; g.fillRect(-46, -40, 10, 30); g.fillRect(42, -40, 10, 30); g.restore();
  // thick straight brows, inner ends lower (serious)
  const brow = (pts) => { g.fillStyle = bd; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.closePath(); g.fill(); };
  brow([[-31, -21.5], [-14, -22.5], [1.5, -16.5], [1, -13], [-14, -17.5], [-31, -17.5]]); brow([[12, -16.5], [24, -22], [40.5, -20], [40.5, -16], [24, -17.5], [12.5, -13]]);
  // intense almond eyes, slightly hooded
  const eye = (cx) => { const p = new Path2D(`M ${cx - 10} -7.5 Q ${cx - 1} -12.5 ${cx + 10} -8 Q ${cx} -3.5 ${cx - 10} -7.5 Z`); g.fillStyle = '#f3ebdf'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#25110a'; g.beginPath(); g.arc(cx, -8, 4, 0, 7); g.fill(); g.fillStyle = '#070302'; g.beginPath(); g.arc(cx, -8, 1.9, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(cx - 12, -14, 24, 4.5); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 1.3, -9.3, 0.9, 0, 7); g.fill();
    g.strokeStyle = '#140a05'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 10.5, -7.3); g.quadraticCurveTo(cx - 1, -13.2, cx + 10.5, -8); g.stroke(); g.strokeStyle = 'rgba(70,36,18,0.4)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cx - 8, -14); g.quadraticCurveTo(cx, -16.5, cx + 8, -14); g.stroke(); };
  eye(-15.7); eye(24);
  // long straight nose
  g.strokeStyle = 'rgba(70,36,18,0.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(1, -10); g.quadraticCurveTo(-1, 6, -4, 20); g.moveTo(12, -10); g.quadraticCurveTo(14, 6, 18, 20); g.stroke();
  g.strokeStyle = 'rgba(230,190,150,0.25)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(7, -8); g.lineTo(7.5, 16); g.stroke();
  g.fillStyle = 'rgba(90,52,30,0.5)'; g.beginPath(); g.ellipse(-4, 23, 5.5, 4.2, 0.15, 0, 7); g.ellipse(19, 23, 5.5, 4.2, -0.15, 0, 7); g.fill(); g.fillStyle = skL; g.beginPath(); g.ellipse(7.5, 21.5, 7.5, 5.5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(7.5, 22.5, 6.5, 4.5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(2.5, 25.5, 2.6, 1.5, 0.25, 0, 7); g.ellipse(13, 25.5, 2.6, 1.5, -0.25, 0, 7); g.fill();
  // thin moustache curving down at the corners
  g.strokeStyle = 'rgba(26,16,10,0.9)'; g.lineWidth = 2.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-14, 37); g.quadraticCurveTo(-8, 31, 8, 31.5); g.quadraticCurveTo(24, 31, 29, 37); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(-14, 37); g.lineTo(-13, 44); g.moveTo(29, 37); g.lineTo(28, 44); g.stroke();
  // closed mouth (neutral)
  g.fillStyle = '#7a4634'; g.beginPath(); g.moveTo(-8, 39); g.quadraticCurveTo(8, 35.5, 24, 39); g.quadraticCurveTo(8, 41, -8, 39); g.fill(); g.fillStyle = '#8d5644'; g.beginPath(); g.moveTo(-6, 40); g.quadraticCurveTo(8, 47, 22, 40); g.quadraticCurveTo(8, 42, -6, 40); g.fill(); g.strokeStyle = '#4a2418'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-8, 39.5); g.quadraticCurveTo(8, 38, 24, 39.5); g.stroke();
  // thin chin goatee
  g.fillStyle = 'rgba(26,16,10,0.6)'; g.beginPath(); g.ellipse(8, 51, 5, 2, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(26,16,10,0.85)'; g.beginPath(); g.moveTo(-8, 58); g.quadraticCurveTo(8, 61, 22, 58); g.quadraticCurveTo(22, 68, 13, 73.5); g.quadraticCurveTo(5, 75.5, -1, 73); g.quadraticCurveTo(-9, 68, -8, 58); g.fill();
  g.restore();
};
