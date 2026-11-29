// CJ McCollum head, front-on: long narrow face, line-up hairline with short tight curls on top and faded sides,
// slightly arched brows, relaxed almond eyes, long straight nose, thin moustache joined to a dense short chin beard + thin jaw line.
const cjHead = (LK, o) => { g.save(); g.translate(0, -6); g.scale(1.12, 1.12);
  const sk = LK.skin, skD = LK.skinD, hairC = '#120b07', bd = '#170e09';
  const faceP = new Path2D('M -36 -20 C -38 -66 42 -66 42 -20 C 43 10 36 40 22 58 Q 4 72 -14 58 C -30 40 -37 10 -36 -20 Z');
  g.fillStyle = skD; g.beginPath(); g.ellipse(-40, 2, 8, 14, 0.12, 0, 7); g.fill(); g.beginPath(); g.ellipse(46, 2, 8, 14, -0.12, 0, 7); g.fill();
  g.fillStyle = sk; g.fill(faceP);
  g.save(); g.clip(faceP);
  let q = g.createLinearGradient(-40, 0, 46, 0); q.addColorStop(0, 'rgba(0,0,0,0.24)'); q.addColorStop(0.45, 'rgba(255,230,200,0.08)'); q.addColorStop(1, 'rgba(0,0,0,0.2)'); g.fillStyle = q; g.fillRect(-50, -80, 100, 160);
  
  // jaw-line beard (thin) and dense chin beard
  g.strokeStyle = 'rgba(23,14,9,0.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-37, -8); g.lineTo(-37, 10); g.moveTo(43, -8); g.lineTo(43, 10); g.stroke(); g.strokeStyle = 'rgba(23,14,9,0.85)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-37, 8); g.bezierCurveTo(-36, 28, -29, 46, -12, 60); g.moveTo(43, 8); g.bezierCurveTo(42, 28, 35, 46, 20, 60); g.stroke();
  g.fillStyle = bd; g.beginPath(); g.moveTo(-13, 42); g.quadraticCurveTo(4, 48, 21, 42); g.quadraticCurveTo(30, 56, 22, 62); g.quadraticCurveTo(4, 76, -14, 62); g.quadraticCurveTo(-22, 56, -13, 42); g.fill();
  g.restore();
  // hair
  const hp = new Path2D('M -38 -6 L -38 -32 Q -40 -66 -10 -74 Q 4 -79 20 -75 Q 44 -68 44 -32 L 44 -6 L 39 -8 L 38 -30 L 30 -37 Q 3 -42 -24 -37 L -32 -30 L -33 -8 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2e1c11'; g.strokeStyle = '#0a0604'; g.lineWidth = 1.2;
  g.fillStyle = '#241509'; for (let i = 0; i < 160; i++) { const x = -40 + hash(i * 7 + 2) * 86, y = -80 + hash(i * 11 + 5) * 42; g.beginPath(); g.arc(x, y, 2.1, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -40, 0, -6); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(154,100,70,0.65)'); g.fillStyle = q; g.fillRect(-42, -40, 12, 36); g.fillRect(36, -40, 12, 36); g.restore();
  // brows: slight arch
  g.strokeStyle = '#150b06'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-27, -19); g.quadraticCurveTo(-17, -25, -6, -21); g.moveTo(11, -21); g.quadraticCurveTo(23, -25, 33, -19); g.stroke();
  // relaxed almond eyes (outer corners slightly down)
  const eye = (p, ix) => { g.fillStyle = '#f7efe4'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#3a1d0c'; g.beginPath(); g.arc(ix, -7, 4.8, 0, 7); g.fill(); g.fillStyle = '#0c0603'; g.beginPath(); g.arc(ix, -7, 2.2, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(ix - 14, -14, 28, 4); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ix + 1.6, -8.6, 1.2, 0, 7); g.fill(); };
  const L = new Path2D('M -27 -6 Q -17 -14 -6 -8 Q -16 -1 -27 -6 Z'), R = new Path2D('M 10 -8 Q 21 -14 32 -6 Q 21 -1 10 -8 Z');
  eye(L, -16); eye(R, 21);
  g.strokeStyle = '#140a05'; g.lineWidth = 2.8; g.beginPath(); g.moveTo(-28, -5.5); g.quadraticCurveTo(-17, -14.5, -5.5, -8); g.moveTo(9.5, -8); g.quadraticCurveTo(21, -14.5, 33, -5.5); g.stroke();
  g.strokeStyle = 'rgba(70,35,18,0.45)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-25, -12); g.quadraticCurveTo(-16, -18, -8, -13); g.moveTo(12, -13); g.quadraticCurveTo(21, -18, 30, -12); g.stroke();
  // long straight nose
  g.strokeStyle = 'rgba(255,225,195,0.22)'; g.lineWidth = 3; g.beginPath(); g.moveTo(3, -10); g.lineTo(4, 11); g.stroke();
  g.strokeStyle = 'rgba(70,35,18,0.3)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-3, -6); g.quadraticCurveTo(-4, 6, -6, 14); g.moveTo(10, -6); g.quadraticCurveTo(11, 6, 14, 14); g.stroke();
  g.fillStyle = skD; g.beginPath(); g.ellipse(-6, 19, 6, 5, 0, 0, 7); g.ellipse(14, 19, 6, 5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(4, 17, 8.5, 6.5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(-2, 21.5, 2.8, 1.8, 0.2, 0, 7); g.ellipse(10, 21.5, 2.8, 1.8, -0.2, 0, 7); g.fill();
  // thin moustache joined to the chin beard
  g.fillStyle = bd; g.beginPath(); g.moveTo(-11, 28); g.quadraticCurveTo(4, 23, 19, 28); g.lineTo(19, 31.5); g.quadraticCurveTo(4, 27, -11, 31.5); g.closePath(); g.fill();
  g.strokeStyle = bd; g.lineWidth = 3.4; g.beginPath(); g.moveTo(-11, 30); g.lineTo(-12, 43); g.moveTo(19, 30); g.lineTo(20, 43); g.stroke();
  // lips
  g.fillStyle = '#5e3324'; g.beginPath(); g.moveTo(-8, 34); g.quadraticCurveTo(0, 31, 4, 32.5); g.quadraticCurveTo(8, 31, 17, 34); g.quadraticCurveTo(4, 36, -8, 34); g.fill();
  g.fillStyle = '#7a4330'; g.beginPath(); g.ellipse(4.5, 38, 11, 4.4, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,220,200,0.18)'; g.beginPath(); g.ellipse(6, 37, 5, 1.4, 0, 0, 7); g.fill();
  g.restore();
};
