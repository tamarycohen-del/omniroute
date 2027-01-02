// The captives freeze in the move Doom caught them in (owner, Dec 24). Only moves that post-release articles describe, or that the owner named:
// Spider-Man mid-swing, Strange about to cast, Wanda casting, Sam flying in, Bucky and Shuri charging into the smoke. Hulk, Deadpool, Wolverine: not described, so left as they were.
const CPOSE = {
  spidey: { lean: 0.16, sh: [-0.85, 2.62], el: [-0.7, 0.42], hip: [-0.75, 1.15], kn: [-0.95, -1.75], head: -0.18 },
  strange: { lean: -0.04, sh: [-0.72, 0.86], el: [-1.5, 1.45], hip: [-0.42, 0.46], kn: [-0.12, -0.5], head: 0 },
  sam: { lean: 0.1, sh: [-0.75, 2.5], el: [-0.35, 0.3], hip: [-0.32, 0.12], kn: [-0.55, -0.85], head: -0.35 },
  winter: { lean: 0.2, sh: [-0.95, 0.52], el: [0.95, 2.3], hip: [-0.6, 0.85], kn: [-0.85, -1.05], head: -0.12 },
};
// joints of one arm in figure units: shoulder, elbow, hand
const armAt = (p, i) => { const sd = i ? 1 : -1, sx = Math.sin(p.lean) * 300 + sd * 56 * Math.cos(p.lean), sy = -440 - Math.cos(p.lean) * 300 + 18 + sd * 56 * Math.sin(p.lean), [ex, ey, hx, hy] = limb(sx, sy, p.sh[i], 205, p.el[i], 195, 0); return [[sx, sy], [ex, ey], [hx, hy]]; };
const mandala = (x, y, r) => { glow(x, y, r * 1.9, '255,130,30', 0.6); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(0.3); g.strokeStyle = 'rgba(255,165,55,0.95)'; for (const [k, w] of [[1, 7], [0.8, 3], [0.45, 5]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); } g.lineWidth = 4; for (let q = 0; q < 2; q++) { g.rotate(Math.PI / 4); g.strokeRect(-r * 0.56, -r * 0.56, r * 1.12, r * 1.12); } g.lineWidth = 5; for (let q = 0; q < 16; q++) { const a = q * Math.PI / 8; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84); g.lineTo(Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96); g.stroke(); } g.restore(); };
const caught = (k) => { const p = CPOSE[k], O = { live: true, noShadow: true }; if (!p) return false; g.save();
  if (k === 'sam') { g.translate(0, -560); g.rotate(0.5); g.translate(0, 600); }
  const d = fDrop(p), body = (f) => { g.save(); g.translate(0, d); f(); g.restore(); }, torso = (f) => { g.save(); g.translate(0, d - 440); g.rotate(p.lean); g.translate(0, 440); f(); g.restore(); };
  if (k === 'sam') torso(() => { const c = ['#c8161d', '#e9ebef']; for (const sd of [-1, 1]) for (let q = 0; q < 6; q++) poly(c[q % 2], [sd * 34, -712 + q * 15], [sd * (372 - q * 34), -930 + q * 92], [sd * (348 - q * 36), -850 + q * 94]); });
  if (k === 'strange') cloak(0, d, 1, { c1: HCLOAK.strange[0], c2: HCLOAK.strange[1], flare: 0.5 });
  curF(0, 0, 1, k === 'spidey' ? LOOK.spidey : HL[k], p, 'neu', O);
  if (k === 'spidey') { torso(() => mark(0, 0, 1, 'spidey', 0)); }
  else if (k === 'sam') torso(HM.sam);
  else if (k === 'strange') { torso(() => HM.strange(true)); body(() => { const l = armAt(p, 0)[2], r = armAt(p, 1)[2]; mandala(l[0] - 14, l[1] - 24, 80); mandala(r[0] + 20, r[1] - 24, 80); }); }
  else if (k === 'winter') { torso(() => HM.winter(true)); body(() => { const [a, b, c] = armAt(p, 1); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [w, col] of [[52, '#59606b'], [42, '#b4bcc6']]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.stroke(); } g.lineWidth = 3; g.strokeStyle = '#59606b'; for (const [u, v] of [[a, b], [b, c]]) { const an = Math.atan2(v[1] - u[1], v[0] - u[0]) + Math.PI / 2; for (let q = 1; q < 6; q++) { const x = lerp(u[0], v[0], q / 6), y = lerp(u[1], v[1], q / 6); g.beginPath(); g.moveTo(x - Math.cos(an) * 20, y - Math.sin(an) * 20); g.lineTo(x + Math.cos(an) * 20, y + Math.sin(an) * 20); g.stroke(); } } g.fillStyle = '#c9d0d8'; g.strokeStyle = '#59606b'; g.lineWidth = 4; g.beginPath(); g.ellipse(c[0] + 6, c[1] - 22, 30, 28, 0, 0, 7); g.fill(); g.stroke(); for (let q = -1; q <= 1; q++) { g.beginPath(); g.moveTo(c[0] + 6 + q * 14, c[1] - 46); g.lineTo(c[0] + 6 + q * 14, c[1] - 26); g.stroke(); } starP(a[0] + 16, a[1] + 26, 20, '#d3182f'); }); }
  g.restore(); return true; };
// Spider-Man's frozen web: from the raised hand up out of the picture (drawn live, longer than the captive's own canvas)
const webLine = () => { const p = CPOSE.spidey, h = armAt(p, 1)[2], x = h[0] + 4, y = h[1] + fDrop(p) - 20, X = x + 40, Y = y - 1500; g.save(); g.lineCap = 'round'; const q = g.createLinearGradient(x, y, X, Y); q.addColorStop(0, 'rgba(240,255,248,0.98)'); q.addColorStop(0.6, 'rgba(225,255,240,0.8)'); q.addColorStop(1, 'rgba(225,255,240,0)'); g.strokeStyle = q; for (const [w, o] of [[9, 0], [3.5, 11], [3.5, -11]]) { g.lineWidth = w; g.beginPath(); g.moveTo(x, y); for (let i = 1; i <= 24; i++) { const u = i / 24, s = o * Math.sin(u * 40); g.lineTo(lerp(x, X, u) + s, lerp(y, Y, u)); } g.stroke(); } g.restore(); };
