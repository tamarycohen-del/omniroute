// CJ McCollum head, drawn front-on (3/4, nose slightly to +x): slim oval face, line-up + short curls with a fade,
// straight thick brows, hooded almond eyes, straight nose, trimmed jaw-line beard joined to a thin moustache.
const cjHead = (LK, o) => {
  const sk = LK.skin, skD = LK.skinD, hairC = '#120b07';
  const faceP = new Path2D('M -40 -14 C -42 -66 46 -66 46 -14 C 46 22 30 56 4 62 C -22 56 -40 22 -40 -14 Z');
  // ears
  g.fillStyle = skD; g.beginPath(); g.ellipse(-42, 2, 9, 15, 0.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(48, 2, 9, 15, -0.1, 0, 7); g.fill();
  g.fillStyle = sk; g.fill(faceP);
  g.save(); g.clip(faceP);
  let q = g.createLinearGradient(-44, 0, 48, 0); q.addColorStop(0, 'rgba(0,0,0,0.26)'); q.addColorStop(0.5, 'rgba(255,255,255,0.05)'); q.addColorStop(1, 'rgba(0,0,0,0.18)'); g.fillStyle = q; g.fillRect(-50, -70, 100, 140);
  // trimmed beard: sideburns down the jaw to the chin, cheeks clear
  g.fillStyle = '#160d08';
  g.beginPath(); g.moveTo(-41, -6); g.lineTo(-33, -6); g.quadraticCurveTo(-32, 26, -16, 42); g.quadraticCurveTo(4, 52, 24, 42); g.quadraticCurveTo(38, 28, 39, -6); g.lineTo(47, -6); g.lineTo(47, 70); g.lineTo(-41, 70); g.closePath(); g.fill();
  g.restore();
  // hair: line-up across the forehead, squared temples, short curls on top, faded sides
  const hp = new Path2D('M -41 -4 L -41 -30 Q -44 -70 -6 -76 Q 30 -80 44 -58 Q 50 -44 47 -30 L 47 -4 L 41 -6 L 40 -30 L 34 -36 L -28 -36 L -34 -30 L -35 -6 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2c1a10'; for (let i = 0; i < 80; i++) { g.beginPath(); g.arc(-44 + hash(i * 7 + 2) * 94, -82 + hash(i * 11 + 5) * 40, 3, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, -36, 0, -4); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(141,90,59,0.6)'); g.fillStyle = q; g.fillRect(-46, -36, 14, 34); g.fillRect(38, -36, 12, 34); g.restore();
  // brows (straight, thick)
  g.fillStyle = '#140b06'; g.beginPath(); g.moveTo(-28, -22); g.lineTo(-6, -24); g.lineTo(-5, -19); g.lineTo(-27, -17); g.closePath(); g.fill(); g.beginPath(); g.moveTo(14, -24); g.lineTo(36, -22); g.lineTo(36, -17); g.lineTo(15, -19); g.closePath(); g.fill();
  // hooded almond eyes
  const eye = (x) => { g.fillStyle = '#fbf6ee'; g.beginPath(); g.moveTo(x - 11, -8); g.quadraticCurveTo(x, -15, x + 11, -8); g.quadraticCurveTo(x, -2, x - 11, -8); g.fill(); g.fillStyle = '#2a1408'; g.beginPath(); g.arc(x + 1, -8, 4.6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 2.5, -9.5, 1.3, 0, 7); g.fill();
    g.strokeStyle = '#1a0d06'; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 12, -8); g.quadraticCurveTo(x, -16, x + 12, -8); g.stroke(); g.strokeStyle = 'rgba(60,30,15,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 9, -14); g.quadraticCurveTo(x, -19, x + 9, -14); g.stroke(); };
  eye(-16); eye(25);
  // nose: straight bridge, rounded tip, nostrils
  g.strokeStyle = 'rgba(70,38,20,0.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(8, -12); g.quadraticCurveTo(10, 4, 6, 14); g.stroke();
  g.fillStyle = skD; g.beginPath(); g.ellipse(6, 17, 11, 6.5, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(6, 15, 7, 5, 0, 0, 7); g.fill(); g.fillStyle = '#2a140a'; g.beginPath(); g.ellipse(0, 19, 2.6, 1.8, 0, 0, 7); g.ellipse(12, 19, 2.6, 1.8, 0, 0, 7); g.fill();
  // thin moustache joined to the beard at the mouth corners, chin patch
  g.fillStyle = '#160d08'; g.beginPath(); g.moveTo(-10, 28); g.quadraticCurveTo(6, 22, 22, 28); g.lineTo(22, 31); g.quadraticCurveTo(6, 27, -10, 31); g.closePath(); g.fill(); g.fillRect(-11, 28, 3.5, 13); g.fillRect(20, 28, 3.5, 13);
  // lips
  g.fillStyle = '#6a3a28'; g.beginPath(); g.moveTo(-7, 34); g.quadraticCurveTo(6, 30, 19, 34); g.quadraticCurveTo(6, 37, -7, 34); g.fill(); g.fillStyle = '#7d4632'; g.beginPath(); g.moveTo(-6, 35); g.quadraticCurveTo(6, 44, 18, 35); g.quadraticCurveTo(6, 38, -6, 35); g.fill();
  g.fillStyle = '#160d08'; g.beginPath(); g.ellipse(6, 47, 7, 4, 0, 0, 7); g.fill();
};
