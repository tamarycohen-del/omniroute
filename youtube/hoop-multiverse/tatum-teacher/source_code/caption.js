// silent video: the text IS the story, so show short phrases (up to 3 words, break at punctuation), key words in gold
const KEYRE = /^(SECOND-BEST|HISTORY|QUIT|BASEBALL|REASON|THREE|MVPS|1993|WALKED|AWAY|BAT|STRUGGLED|\.202|LAUGHED|KING|STRANGE|DAD|DREAMED|FAX|BACK|1995|MORE)$/;
let CHUNKS = null;
const mkChunks = () => { CHUNKS = []; let cur = []; const lineOf = (w) => LINES.findIndex((l) => w.s >= l.s - 0.01 && w.s <= l.e + 0.01);
  WORDS.forEach((w, k) => { if (cur.length && lineOf(cur[0]) !== lineOf(w)) { CHUNKS.push(cur); cur = []; } cur.push(w); if (w.br || cur.length >= 3) { CHUNKS.push(cur); cur = []; } }); if (cur.length) CHUNKS.push(cur); };
const caption = (t) => { if (!CHUNKS) mkChunks(); const i = CHUNKS.findIndex((c, k) => t >= c[0].s - 0.03 && t < (CHUNKS[k + 1] ? Math.min(CHUNKS[k + 1][0].s, c[c.length - 1].e + 0.6) : c[c.length - 1].e + 0.6)); if (i < 0) return;
  const ws = CHUNKS[i].map((w) => w.w.toUpperCase()); const pop = 1 + 0.12 * clamp(1 - (t - CHUNKS[i][0].s) / 0.12); let size = 92; g.font = font(size); const sp = size * 0.3; let tw = ws.reduce((a, w) => a + g.measureText(w).width, 0) + sp * (ws.length - 1); if (tw > 960) { size = Math.floor(size * 960 / tw); g.font = font(size); tw = ws.reduce((a, w) => a + g.measureText(w).width, 0) + size * 0.3 * (ws.length - 1); }
  g.save(); g.translate(540, 1600); g.scale(pop, pop); let x = -tw / 2; for (const w of ws) { const ww = g.measureText(w).width; txt(w, x + ww / 2, 0, size, KEYRE.test(w) ? C.gold : C.white, { stroke: 16 }); g.font = font(size); x += ww + size * 0.3; } g.restore(); };
