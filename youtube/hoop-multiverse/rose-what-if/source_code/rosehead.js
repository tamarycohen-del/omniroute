// Derrick Rose head in the channel's flat cartoon style. Every landmark measured from his front-on headshot
// (face width -> 92 units, eye line -> y -8): buzz cut with a rounded hairline and short sideburns, oval face with a long lower third,
// medium arched brows, narrow eyes, compact nose, thin moustache, chin beard. LK.smile (or o.smile) = open smile; otherwise closed mouth.
const roseHead = (LK, o) => {
  const sk = LK.skin, skL = '#c08a62', skS = 'rgba(70,36,18,', hairC = '#120b07', bd = '#1a100a', smile = o.smile ?? LK.smile;
  g.save(); g.translate(0, -10); g.scale(0.94, 0.94);
  for (const [x, y, r] of [[-47.5, 18.6, 0.12], [55, 22.3, -0.12]]) { g.fillStyle = sk; g.beginPath(); g.ellipse(x, y, 6, 16, r, 0, 7); g.fill(); g.fillStyle = skS + '0.45)'; g.beginPath(); g.ellipse(x + (x < 0 ? 1.6 : -1.6), y, 2.6, 9, r, 0, 7); g.fill(); }
  const face = new Path2D('M -42 -30 C -44 -10 -43 0 -42 12.4 C -42 20 -42 26 -42 29.8 C -39 42 -36 50 -33.3 57.1 C -28 66 -22 71 -15.9 74.5 C -9 78.5 -3 80.7 2.8 80.7 C 9 80.7 15 78.5 21.4 74.5 C 28 71 35 65 40 57.1 C 44 50 48 40 50 29.8 C 51 20 51 12 50 0 C 50 -12 49 -24 47 -32 C 42 -56 22 -64 2 -64 C -18 -64 -36 -56 -42 -30 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(-44, 0, 52, 0); q.addColorStop(0, skS + '0.26)'); q.addColorStop(0.3, 'rgba(0,0,0,0)'); q.addColorStop(0.72, 'rgba(0,0,0,0)'); q.addColorStop(1, skS + '0.26)'); g.fillStyle = q; g.fillRect(-52, -80, 108, 170);
  g.fillStyle = skL; g.globalAlpha = 0.35; g.beginPath(); g.ellipse(3, -40, 20, 9, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  q = g.createLinearGradient(0, 44, 0, 82); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.3)'); g.fillStyle = q; g.fillRect(-50, 44, 104, 40);   // jaw stubble
  // chin beard
  g.fillStyle = 'rgba(22,13,8,0.88)'; g.beginPath(); g.moveTo(-26, 56); g.quadraticCurveTo(-18, 64, -8, 59); g.quadraticCurveTo(3, 55, 14, 59); g.quadraticCurveTo(24, 64, 31, 56); g.lineTo(44, 54); g.lineTo(44, 90); g.lineTo(-40, 90); g.lineTo(-40, 54); g.closePath(); g.fill();
  g.restore();
  // buzz cut: rounded hairline, short sideburns
  const hp = new Path2D('M -45.7 2 C -46 -12 -46 -26 -44.5 -32.4 C -42 -44 -38 -50 -33.3 -54.7 C -24 -64 -12 -71 1.5 -71 C 14 -71 26 -66 33.8 -59.7 C 42 -52 48 -44 51.2 -34.8 C 53 -26 54 -14 53.7 -2 L 49 -4 C 49 -14 48.5 -24 46.5 -30 Q 42 -36 38 -38 C 30 -52 16 -57.2 1.5 -57.2 C -13 -57.2 -24 -52 -31 -38 Q -36 -34 -38.5 -30 C -40.5 -22 -41 -12 -41 -2 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2a1a10'; for (let i = 0; i < 170; i++) { g.beginPath(); g.arc(-48 + hash(i * 7 + 2) * 104, -76 + hash(i * 11 + 5) * 80, 1 + hash(i) * 0.8, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -34, 0, 2); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(160,110,74,0.6)'); g.fillStyle = q; g.fillRect(-48, -34, 9, 38); g.fillRect(46, -34, 9, 38); g.restore();
  // arched brows
  g.fillStyle = bd; g.beginPath(); g.moveTo(-32, -20.5); g.quadraticCurveTo(-20, -28.5, -6, -22.4); g.lineTo(-6.5, -19); g.quadraticCurveTo(-20, -24.5, -31.5, -17.5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(12.7, -22.4); g.quadraticCurveTo(27, -28.5, 41.3, -20.5); g.lineTo(40.8, -17.5); g.quadraticCurveTo(27, -24.5, 13.2, -19); g.closePath(); g.fill();
  // narrow eyes (cheeks pushed up when smiling)
  const eye = (cx, hw) => { const lo = smile ? -5.5 : -4; const p = new Path2D(`M ${cx - hw} -7.5 Q ${cx} -12.5 ${cx + hw} -7.5 Q ${cx} ${lo} ${cx - hw} -7.5 Z`); g.fillStyle = '#efe5d6'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#22100a'; g.beginPath(); g.arc(cx, -8.5, 3.6, 0, 7); g.fill(); g.fillStyle = '#060302'; g.beginPath(); g.arc(cx, -8.5, 1.7, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(cx - 11, -13.5, 22, 4); g.restore();
    g.strokeStyle = '#120804'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - hw - 0.5, -7.3); g.quadraticCurveTo(cx, -13, cx + hw + 0.5, -7.3); g.stroke(); g.strokeStyle = skS + '0.45)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(cx - hw + 2, -2.5); g.quadraticCurveTo(cx, -0.5, cx + hw - 2, -2.5); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + 1.2, -9.6, 0.8, 0, 7); g.fill(); };
  eye(-17.1, 8.7); eye(26.4, 9.3);
  // compact nose
  g.strokeStyle = skS + '0.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-2, -10); g.quadraticCurveTo(-4, 2, -7, 11); g.moveTo(9, -10); g.quadraticCurveTo(11, 2, 13, 11); g.stroke();
  g.fillStyle = skS + '0.5)'; g.beginPath(); g.ellipse(-7.5, 14.5, 5.5, 4.5, 0.2, 0, 7); g.ellipse(13.5, 14.5, 5.5, 4.5, -0.2, 0, 7); g.fill();
  g.fillStyle = skL; g.beginPath(); g.ellipse(3, 12.5, 7.5, 5.5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(3, 13.5, 6.5, 4.5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(-2, 17, 2.8, 1.6, 0.3, 0, 7); g.ellipse(8.5, 17, 2.8, 1.6, -0.3, 0, 7); g.fill();
  // smile folds
  g.strokeStyle = skS + '0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-12, 16); g.quadraticCurveTo(-21, 24, -22, 33); g.moveTo(18, 16); g.quadraticCurveTo(28, 24, 29, 33); g.stroke();
  // thin moustache
  g.strokeStyle = 'rgba(26,16,10,0.85)'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-19.6, 30); g.quadraticCurveTo(-10, 23, 4, 24.8); g.quadraticCurveTo(19, 23, 28.9, 30); g.stroke();
  if (smile) { const m = new Path2D('M -20.9 33.5 Q 3.5 29.5 27.6 33.5 Q 24 45 3.5 47 Q -17 45 -20.9 33.5 Z'); g.fillStyle = '#3a1410'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#fbf8f2'; g.fillRect(-22, 31, 52, 9.5); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 0.8; for (let i = -3; i <= 4; i++) { g.beginPath(); g.moveTo(3.5 + i * 5, 32); g.lineTo(3.5 + i * 5, 39.5); g.stroke(); } g.restore();
    g.strokeStyle = '#6e3a2a'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-20.9, 33.5); g.quadraticCurveTo(3.5, 29.5, 27.6, 33.5); g.stroke(); g.fillStyle = '#9a5a46'; g.beginPath(); g.moveTo(-15, 42); g.quadraticCurveTo(3.5, 52, 22, 42); g.quadraticCurveTo(3.5, 48, -15, 42); g.fill(); }
  else { g.fillStyle = '#7a4232'; g.beginPath(); g.moveTo(-12, 35); g.quadraticCurveTo(3.5, 31, 19, 35); g.quadraticCurveTo(3.5, 36.5, -12, 35); g.fill(); g.fillStyle = '#93563f'; g.beginPath(); g.moveTo(-10, 36); g.quadraticCurveTo(3.5, 44, 17, 36); g.quadraticCurveTo(3.5, 37.5, -10, 36); g.fill(); g.strokeStyle = '#3e1d12'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-12, 35.3); g.quadraticCurveTo(3.5, 34, 19, 35.3); g.stroke(); }
  g.fillStyle = 'rgba(26,16,10,0.55)'; g.beginPath(); g.ellipse(3.5, smile ? 51 : 47, 4.5, 1.8, 0, 0, 7); g.fill();
  g.restore();
};
