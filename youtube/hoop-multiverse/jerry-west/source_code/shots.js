// Jerry West "Finals MVP on the losing team" (v6). One continuous timeline driven by the Clancy take's word times (west_words.json).
// Owner rules: action from frame 1, no gore, no end card. Opening = a game clock counting down (owner, Dec 21): buzzer at the end of line 2.
const BUZZ = 8.48;                       // "...the night it did." ends here
// WORDS is declared by the shared helpers
const wt = (re, from = 0) => { const w = WORDS.find((x) => x.s >= from && re.test(x.w)); return w ? w.s : null; };
const W0 = (re, from = 0, dflt = 0) => wt(re, from) ?? dflt;
const GOLDC = '#ffd23f', PURC = '#8d5bd6', GREEN = '#17a05a';
const E = (x) => 1 - Math.pow(1 - clamp(x), 3);                       // ease-out
const jersey = (x, y, s, look, pose, mood, o = {}) => cur(x, y, s, look, pose, mood, o);
const panel = (x, y, w, h, a = 0.7) => { g.save(); g.globalAlpha = a; g.fillStyle = '#05070f'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 26); g.fill(); g.restore(); };
const clockTxt = (v) => { const s = Math.max(0, v); const sec = Math.floor(s), ten = Math.floor((s - sec) * 10); return `0:${String(sec).padStart(2, '0')}.${ten}`; };
const board = (y, a, b, aS, bS, u, hot) => { g.save(); g.globalAlpha = clamp(u / 0.15); g.fillStyle = 'rgba(6,8,18,0.9)'; g.beginPath(); g.roundRect(120, y - 150, 840, 300, 28); g.fill(); g.strokeStyle = GOLDC; g.lineWidth = 6; g.stroke();
  st1(a, 330, y - 90, 54, '#e9d7ff'); st1(b, 750, y - 90, 54, '#bff0d2'); st1(String(aS), 330, y + 30, 170, hot === 'a' ? GOLDC : '#ffffff'); st1(String(bS), 750, y + 30, 170, hot === 'b' ? GOLDC : '#ffffff'); g.restore(); };
const banner = (x, y, year, u, s = 1) => { if (u <= 0) return; const k = E(u / 0.35), yy = y - (1 - k) * 500; g.save(); g.translate(x, yy); g.scale(s, s); g.fillStyle = CEL; g.beginPath(); g.moveTo(-70, -160); g.lineTo(70, -160); g.lineTo(70, 130); g.lineTo(0, 175); g.lineTo(-70, 130); g.closePath(); g.fill(); g.strokeStyle = '#d8f5e4'; g.lineWidth = 7; g.stroke();
  g.fillStyle = '#ffffff'; g.font = anton(44); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(year), 0, -40); g.font = anton(28); g.fillText('LOST', 0, 40); g.restore(); };
const balloons = (u, o = {}) => { // a net of balloons packed in the ceiling; they sway but never drop
  g.save(); g.fillStyle = '#1a1030'; g.fillRect(-300, -300, W + 600, 440); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-100, 130); g.lineTo(W + 100, 130); g.stroke();
  const cols = [GOLDC, PURC, '#ffffff', '#ff5a8a', '#6ec6ff']; for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = i * 100 + (r % 2) * 50 + Math.sin(T * 1.7 + i + r) * 3, y = 40 + r * 62 + Math.sin(T * 2.1 + i * 1.3) * 3 + (o.shake ? Math.sin(T * 38 + i) * o.shake : 0);
    g.fillStyle = cols[(i + r) % 5]; g.beginPath(); g.ellipse(x, y + 60, 46, 56, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(x - 14, y + 40, 11, 17, -0.5, 0, 7); g.fill(); }
  g.restore(); };
const ballot = (x, y, rot, u, who) => { if (u <= 0) return; const k = E(u / 0.4); g.save(); g.translate(lerp(x + 700, x, k), y); g.rotate(rot * k); g.fillStyle = '#f6f1e6'; g.fillRect(-170, -110, 340, 220); g.strokeStyle = '#c9bfa8'; g.lineWidth = 5; g.strokeRect(-158, -98, 316, 196);
  g.fillStyle = '#2a2a33'; g.font = anton(34); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FINALS MVP', 0, -52); g.font = anton(54); g.fillStyle = '#b3141a'; g.fillText(who, 0, 18); g.strokeStyle = '#b3141a'; g.lineWidth = 8; g.beginPath(); g.arc(-120, 18, 22, 0, 7); g.stroke(); g.restore(); };
const caption = (t) => { const i = WORDS.findIndex((w, k) => t >= w.s - 0.03 && t < (WORDS[k + 1] ? Math.min(WORDS[k + 1].s, w.e + 0.35) : w.e + 0.35)); if (i < 0) return; const w = WORDS[i].w.replace(/[^\w'-]/g, '').toUpperCase(); if (!w) return;
  const KEYW = /^(LOST|MVP|ANYWAY|FIVE|NIGHT|THIRTY-EIGHT|FORTY-TWO|TRIPLE-DOUBLE|NEVER|DROP|LOW|VOTERS|BETTER|SINCE|BALLOONS|LOST\.)$/; const p = 1 + 0.16 * clamp(1 - (t - WORDS[i].s) / 0.1);
  g.save(); g.translate(540, 1370); g.scale(p, p); g.font = anton(96); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillText(w, 5, 7); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = '#000'; g.strokeText(w, 0, 0); g.fillStyle = KEYW.test(w) ? GOLDC : '#ffffff'; g.fillText(w, 0, 0); g.restore(); };

// ---------- scene schedule (seconds) ----------
const SC = { clock: [0, 9.0], intro: [9.0, 14.6], avg: [14.6, 19.7], g7: [19.7, 25.0], score: [25.0, 30.26], balloon: [30.26, 34.1], low: [34.1, 36.65], vote: [36.65, 40.3], trophy: [40.3, 99] };
const sceneAt = (t) => Object.keys(SC).find((k) => t >= SC[k][0] && t < SC[k][1]);

const SHOT = {
  // 0 · OPENING CLOCK: the game clock runs 0:08 -> 0:00 under the hook; buzzer on the last word of line 2
  // 0 · OPENING (no timer, owner Dec 21): hook text + West in constant motion, the frame changes every 1.5 s
  clock: (t) => { const sg = Math.floor(t / 1.5), k = (t % 1.5) / 1.5, fl = sg % 2 === 1; const X = [430, 640, 400, 620, 470, 600][sg % 6]; g.save(); cam(zoomIn(t % 1.5, 1.0, 1.05, 1.5), 540, 1100); celArena(t, { jump: 0.6, flash: 0.6 }); rimAt(fl ? 130 : 950, 980, 0.85);
    const dr = sg % 3 === 0; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,238,205,0.24)'; g.beginPath(); g.ellipse(X, 1740, 368, 128, 0, 0, 7); g.fill(); g.restore(); jersey(X, 1780, 1.08, LOOK.jw, dr ? (Math.floor(t * 7) % 2 ? P.dribA : P.dribB) : shootPose(k), 'neu', { ball: dr, flip: fl }); const bk = clamp((k - 0.35) / 0.6); if (!dr && bk > 0 && bk < 1) { const tx = fl ? 172 : 908; const [bx, by] = arcPt(fl ? X - 40 : X + 20, 880, tx, 990, 380, bk); ball(bx, by, 34, bk * 12); } g.restore();
    { const e = 1, cz = zoomIn(t % 1.5, 1.0, 1.05, 1.5), cx = 540 + (X - 540) * cz, py = 960 + 640 * cz; const mk = window.__mk || (window.__mk = document.createElement('canvas')); if (mk.width !== cv.width) { mk.width = cv.width; mk.height = cv.height; } const m = mk.getContext('2d'); m.setTransform(SC_, 0, 0, SC_, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H); m.fillStyle = 'rgba(0,0,0,' + (0.955 * e) + ')'; m.fillRect(0, 0, W, H);
      m.globalCompositeOperation = 'destination-out'; // cut the beam and the pool out of the darkness, feathered edges
      const cg = m.createLinearGradient(0, 0, 0, py); cg.addColorStop(0, 'rgba(0,0,0,0.55)'); cg.addColorStop(1, 'rgba(0,0,0,0.95)'); m.filter = 'blur(26px)'; m.fillStyle = cg; m.beginPath(); m.moveTo(cx - 105, -40); m.lineTo(cx + 105, -40); m.lineTo(cx + 360, py); m.lineTo(cx - 360, py); m.closePath(); m.fill();
      m.filter = 'blur(18px)'; m.fillStyle = 'rgba(0,0,0,1)'; m.beginPath(); m.ellipse(cx, py, 390, 138, 0, 0, 7); m.fill(); m.filter = 'none'; m.globalCompositeOperation = 'source-over';
      g.drawImage(mk, 0, 0, mk.width, mk.height, 0, 0, W, H);
      g.save(); g.globalCompositeOperation = 'lighter'; const hz = g.createLinearGradient(0, 0, 0, py); hz.addColorStop(0, 'rgba(170,200,235,0.30)'); hz.addColorStop(1, 'rgba(170,200,235,0.07)'); g.globalAlpha = e; g.fillStyle = hz; g.filter = 'blur(14px)'; g.beginPath(); g.moveTo(cx - 95, -40); g.lineTo(cx + 95, -40); g.lineTo(cx + 350, py); g.lineTo(cx - 350, py); g.closePath(); g.fill(); g.filter = 'none';
      for (let i = 0; i < 26; i++) { const ph = hash(i + 40), y = ((ph * 2000 + t * (18 + ph * 22)) % 1900) - 40, hw = 55 + (y / py) * 270, x = cx + (hash(i + 7) * 2 - 1) * hw * 0.9 + Math.sin(t * 0.7 + i) * 8; g.fillStyle = `rgba(235,245,255,${0.35 * hash(i + 3)})`; g.beginPath(); g.arc(x, y, 2 + ph * 2.5, 0, 7); g.fill(); } g.restore(); }
    st1('HE LOST THE FINALS', 540, 190, 104, '#ffffff', { maxW: 960 }); st1('BUT WON FINALS MVP', 540, 320, 104, GOLDC, { maxW: 960 });
    const tn = W0(/^never$/, 4, 5.28); if (t > tn) stamp(540, 505, 'NEVER AGAIN', t - tn, 120, '#ff3b30'); },
  // 1 · line 3: who he is + five lost Finals
  intro: (t) => { const u = t - SC.intro[0], d = SC.intro[1] - SC.intro[0]; g.save(); cam(zoomIn(u, 1.04, 1.0, d), 540, 1100); celArena(u, { jump: 0.1 }); const yrs = [1962, 1963, 1965, 1966, 1968]; const t0 = W0(/^finals$/, 12.6, 13.7);
    yrs.forEach((y, i) => banner(110 + i * 215, 500, y, t - (t0 - 1.3 + i * 0.22), 0.7)); jersey(540, 1790, 1.0, LOOK.jw, Math.floor(t * 2.2) % 2 ? P.dribA : P.dribB, 'neu', { ball: true }); g.restore();
    pop('JERRY WEST', 540, 190, 120, '#ffffff', t - W0(/^jerry$/, 9, 9.04)); pop('1969', 540, 330, 170, GOLDC, t - W0(/^nineteen$/, 9, 10.0)); const f5 = W0(/^five$/, 12, 13.36); if (t > f5) stamp(540, 1170, '5 LOST FINALS', t - f5, 110, '#ff3b30'); },
  // 2 · line 4: the average, then "one night"
  avg: (t) => { const u = t - SC.avg[0], d = SC.avg[1] - SC.avg[0]; g.save(); cam(zoomIn(u, 1.0, 1.06, d), 560, 1150); celArena(u, { jump: 0.3, flash: 0.4 }); rimAt(950, 960, 0.85); const per = 1.6, k = (u % per) / per; jersey(400, 1780, 1.02, LOOK.jw, shootPose(k), 'hap'); const bk = clamp((k - 0.35) / 0.6); if (bk > 0 && bk < 1) { const [bx, by] = arcPt(420, 850, 908, 970, 380, bk); ball(bx, by, 34, bk * 12); } g.restore();
    const ta = W0(/^thirty-eight$/, 14.6, 15.52), n = 37.9 * E((t - (ta - 0.8)) / 0.9); if (t > ta - 0.8) { panel(540, 470, 760, 330, 0.75); pop(n.toFixed(1), 540, 450, 220, GOLDC, t - (ta - 0.8)); st1('POINTS A GAME', 540, 580, 60, '#ffffff'); }
    const to = W0(/^one$/, 18, 18.72); if (t > to) { g.fillStyle = `rgba(0,0,0,${0.55 * E((t - to) / 0.25)})`; g.fillRect(0, 0, W, H); pop('ONE NIGHT', 540, 900, 190, '#ffffff', t - to); } },
  // 3 · line 5: Game 7, bad leg, 42, triple-double
  g7: (t) => { const u = t - SC.g7[0], d = SC.g7[1] - SC.g7[0]; g.save(); const shk = t > W0(/^forty-two$/, 22, 22.32) && t < 22.6 ? 8 : 0; if (shk) shake(shk); cam(zoomIn(u, 1.0, 1.08, d), 540, 1200); celArena(u, { jump: 0.5, flash: 0.8 }); rimAt(960, 950, 0.85);
    const per = 1.4, k = (u % per) / per; const pose = shootPose(k); jersey(420, 1780, 1.05, LOOK.jw, pose, 'sad', { rot: -0.03 }); const bk = clamp((k - 0.35) / 0.6); if (bk > 0 && bk < 1) { const [bx, by] = arcPt(440, 860, 918, 960, 360, bk); ball(bx, by, 34, bk * 12); }
    const tl = W0(/^leg\.?$/, 20, 21.52); if (t > tl - 0.5) { g.save(); g.translate(440, 1500); g.scale(1.1, 1.1); g.fillStyle = '#f7f7f2'; g.fillRect(-30, -70, 60, 90); g.strokeStyle = '#d6d6cf'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-30, -60 + i * 20); g.lineTo(30, -48 + i * 20); g.stroke(); } g.restore(); pop('BAD LEG', 540, 190, 120, '#ff5a4a', t - (tl - 0.5)); }
    g.restore(); pop('GAME 7', 540, 190, 120, '#ffffff', t < 20.8 ? t - 19.72 : 0); const t42 = W0(/^forty-two$/, 22, 22.32); if (t > t42) pop('42 POINTS', 540, 360, 150, GOLDC, t - t42); const tt = W0(/^triple-double\.?$/, 23, 23.84); if (t > tt) stamp(540, 880, 'TRIPLE-DOUBLE', t - tt, 112, '#ff3b30'); },
  // 4 · lines 6: drag them back, Boston holds on, 108-106
  score: (t) => { const u = t - SC.score[0], d = SC.score[1] - SC.score[0]; g.save(); cam(zoomIn(u, 1.0, 1.05, d), 540, 1150); celArena(u, { jump: 0.6, flash: 0.9 }); jersey(380, 1780, 1.05, LOOK.jw, Math.floor(u * 5) % 2 ? P.dribA : P.dribB, 'neu', { ball: true }); jersey(760, 1780, 1.1, LOOK.cel, P.stand, 'hap', { flip: true }); g.restore();
    const tb = W0(/^back\.?$/, 25, 26.16); pop('HE DRAGS THEM BACK', 540, 190, 104, '#ffffff', t - tb + 0.9); const tbo = W0(/^holds$/, 26, 27.36); if (t > tbo) pop('BUT BOSTON HOLDS ON', 540, 330, 100, '#8bf0b8', t - tbo); const ts = W0(/^one-oh-eight$/, 28, 28.36); if (t > ts) board(900, 'LAKERS', 'CELTICS', 106, 108, t - ts, 'b'); },
  // 5 · balloons never drop
  balloon: (t) => { const u = t - SC.balloon[0], d = SC.balloon[1] - SC.balloon[0]; g.save(); cam(lerp(1.0, 1.18, E(u / d)), 540, 700 + 120 * (1 - E(u / d))); celArena(u, { jump: 0.1 }); g.restore(); balloons(t, { shake: t > W0(/^never$/, 32, 32.96) ? 2 : 0 });
    const tn = W0(/^never$/, 32, 32.96); const th = W0(/^balloons$/, 30, 30.56); if (t > th) pop('BALLOONS READY', 540, 400, 104, GOLDC, t - th); if (t > tn) stamp(540, 960, 'NEVER DROP', t - tn, 150, '#ff3b30'); jersey(540, 1780, 1.1, LOOK.jw, P.stand, 'sad'); },
  // 6 · low point of his career
  low: (t) => { const u = t - SC.low[0], d = SC.low[1] - SC.low[0]; g.save(); cam(zoomIn(u, 1.0, 1.1, d), 540, 1250); navyBg('#0a0a14', '#02030a'); glow(540, 900, 650, '255,220,160', 0.22); jersey(540, 1800, 1.25, LOOK.jw, P.stand, 'sad'); g.restore();
    const tl = W0(/^low$/, 34, 35.12); pop('LOW POINT', 540, 300, 160, '#ffffff', t - SC.low[0]); if (t > tl) pop('OF HIS CAREER', 540, 470, 110, '#ff8a7a', t - tl); },
  // 7 · the voters
  vote: (t) => { const u = t - SC.vote[0], d = SC.vote[1] - SC.vote[0]; g.save(); cam(zoomIn(u, 1.0, 1.04, d), 540, 1100); navyBg('#0e1630', '#04060e'); glow(540, 900, 700, '141,91,214', 0.18); g.restore();
    const tv = W0(/^voters$/, 36, 36.84), tb = W0(/^better\.?$/, 39, 39.72); pop('THE VOTERS', 540, 210, 130, '#ffffff', t - tv + 0.2);
    [[260, 560, -0.12], [820, 600, 0.1], [300, 880, 0.08], [800, 940, -0.07], [540, 1180, 0.03]].forEach(([x, y, r], i) => ballot(x, y, r, t - (36.9 + i * 0.35), 'WEST')); if (t > tb) pop('NOBODY BETTER', 540, 400, 118, GOLDC, t - tb); },
  // 8 · the trophy
  trophy: (t) => { const u = t - SC.trophy[0]; g.save(); cam(zoomIn(u, 1.0, 1.06, 5), 540, 1150); celArena(u, { jump: 1.0, flash: 1.0 }); const k = E(u / 0.9); jersey(lerp(300, 420, k), 1780, 1.1, LOOK.jw, P.stand, u > 0.9 ? 'hap' : 'neu'); trophy(lerp(1300, 760, k), 1560, 1.5, 'MVP'); g.restore(); confetti(u > 0.9 ? u - 0.9 : 0, u > 0.9 ? 70 : 0);
    const tm = W0(/^mvp$/, 40.5, 41.24); if (t > 41.2) { g.fillStyle = `rgba(255,255,255,${0.5 * (1 - clamp((t - 41.2) / 0.2))})`; g.fillRect(0, 0, W, H); } pop('FINALS MVP', 540, 200, 140, GOLDC, t - 40.4); pop('LOST. STILL WON IT.', 540, 350, 92, '#ffffff', t - tm);
    const tx = W0(/^since\.?$/, 44, 44.68); const tn = W0(/^never$/, 43, 43.84); if (t > tn - 0.3) stamp(540, 1000, 'ONLY TIME EVER', t - (tn - 0.3), 112, '#ff3b30'); if (t > 44.0) { st1('SEND THIS TO A FRIEND', 540, 1150, 66, '#ffffff', { a: clamp((t - 44.0) / 0.3) }); st1('WHO LOST A GAME 7', 540, 1235, 66, GOLDC, { a: clamp((t - 44.15) / 0.3) }); } },
};

window.renderFrame = (f) => { const t = f / 30; T = t; g.setTransform(SC_, 0, 0, SC_, 0, 0); g.imageSmoothingQuality = 'high'; g.clearRect(0, 0, W, H); const sc = sceneAt(t) || 'trophy'; const s0 = SC[sc][0];
  g.save(); { const uu = t - s0; const pk = sc !== 'clock' ? 1 + 0.06 * Math.pow(clamp(1 - uu / 0.3), 2) : 1; const sg = Math.floor(t / 1.7), zz = t < 0.01 ? 1 : [1.0, 1.1, 1.03, 1.12, 1.06][sg % 5], ox = [0, -30, 24, -16, 30][sg % 5]; g.translate(W / 2 + ox + Math.sin(t * 0.8) * 6, 300 + Math.cos(t * 0.65) * 6); g.scale(pk * 1.012 * zz, pk * 1.012 * zz); g.translate(-W / 2, -300); }
  SHOT[sc](t); g.restore(); g.setTransform(SC_, 0, 0, SC_, 0, 0);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (t > 1.0) caption(t); return true; };
const SC_ = cv.width / W;
const imgL = (u) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = u; });
const SPRK = { JW: 'jw_neu', JW_SM: 'jw_hap', JW_SD: 'jw_sad', BR: 'br_hap', BR_SM: 'br_hap', BR_SD: 'br_sad', JH: 'jh_hap', JH_SM: 'jh_hap', JH_SD: 'jh_sad' };
const spritesP = fetch('./sprites.json').then((r) => r.json()).then((m) => Promise.all(Object.entries(SPRK).map(([k, n]) => imgL('./' + n + '.png').then((im) => { if (im && m[n]) { window[k] = im; window[k + '_M'] = m[n]; } }))));
Promise.all([new FontFace('Anton', 'url(./Anton-Regular.ttf)').load().then((f) => document.fonts.add(f)), fetch('./west_words.json').then((r) => r.json()), spritesP]).then(([_f, w]) => { WORDS = w.map(([t, s, e]) => ({ w: t.toLowerCase().replace(/[^a-z0-9'-]/g, ''), s, e })); window.TOTAL = 46.3; window.ready = true; });
